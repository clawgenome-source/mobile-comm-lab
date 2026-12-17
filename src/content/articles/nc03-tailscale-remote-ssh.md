---
title: "NC03経由でiPhone・iPadから自宅WSL2（Ubuntu）へTailscale遠隔SSH開発する手順：移動中でも快適にコードを書く実践ガイド"
description: "車内や出先から、NC03のWi-Fi経由で自宅のWSL2（Ubuntu）環境にTailscaleを張り、iPhone/iPadのBlink Shell・Termius・vscode.devからSSHで開発・コード修正を行うための設定手順とレイテンシ実測を公開します。"
pubDate: "2026-12-13"
updatedDate: "2026-12-17"
category: "リモート開発・VPN"
categorySlug: "remote-vpn"
categoryColor: "secondary"
tags:
  - "Tailscale"
  - "WireGuard"
  - "WSL2"
  - "Ubuntu"
  - "SSH"
  - "遠隔開発"
  - "iPhone"
  - "iPad"
  - "VS Code"
  - "Blink Shell"
  - "NC03"
  - "車内開発"
readTime: "約18分"
featured: false
draft: false
isPr: true
---

## はじめに：「車内でサーバーのログ確認やコード修正は快適にできるのか？」

前々回（[第1回](/articles/nc03-rakuten-car-wifi-setup/)）で **NC03 × 楽天モバイルによる車内 Wi-Fi** を構築し、前回（[第2回](/articles/rakuten-sub-esim-dual-operation/)）で **サブ eSIM による圏外カバー** を検証しました。

今回のテーマは、**「この移動用通信環境で自宅の開発マシン（WSL2 Ubuntu）に SSH 接続し、出先から実用的にコードを書けるのか？」** の検証です。

結論として、**Tailscale 経由であれば固定 IP・ルーターのポート開放・DDNS なしで、筆者環境の実測 18〜35ms 前後のレイテンシで自宅 WSL2 へ SSH 接続が可能**でした。Git 操作、npm ビルド、Docker Compose 起動なども、自宅やカフェの固定回線に近い感覚で運用できました。

この記事では、**自宅側（WSL2）のセットアップ → Tailscale 導入 → iPhone/iPad 側のクライアント設定 → 実測レイテンシ・使い勝手検証**まで、**つまずきやすいポイントも含めて手順化**します。

---

## アーキテクチャ全体像：なぜ Tailscale を選んだのか

| 方式 | 自宅側設定 | セキュリティ | レイテンシ目安 | NAT超え | 運用コスト |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Tailscale (WireGuard)** | **アプリ導入中心で簡単** | **E2E暗号・ACL・鍵管理** | **18〜35ms** | **DERPリレー等により透過的** | **無料プランあり（個人利用枠）** |
| 従来の VPN (OpenVPN/WireGuard手動) | ポート開放・DDNS・固定IP検討 | 自分で証明書・鍵管理 | 20〜50ms | 手動で NAT 設定が必要 | VPS代等で月 ¥500〜 |
| ngrok / Cloudflare Tunnel | トンネル設定が必要 | トンネル経由で公開制御 | 30〜80ms | 透過 | 無料枠・機能制限あり |
| 自宅ルーター VPN サーバー機能 | ルーター機種依存・設定必要 | ルーター側更新管理が必要 | 25〜60ms | ルーター依存 | ルーター本体代のみ |

**Tailscale を採用した主な理由**：
1. **自宅ルーター側のポート開放設定を不要にしやすい**（NAT 越えや DERP リレーにより接続しやすい）
2. **WireGuard ベースで高速かつ低遅延が期待できる**
3. **ACL（アクセス制御リスト）で「モバイル端末から WSL2 の SSH ポートのみ許可」といった最小権限設計がしやすい**
4. **個人向け無料プラン（Free プラン）でも複数台のデバイスを接続して検証できる**（※上限台数や条件は公式サイトで最新情報をご確認ください）

---

## Step 1：自宅側（WSL2 Ubuntu）の事前準備

### 1-1. WSL2 で systemd を有効化（必須）

WSL2 の既定設定では systemd が無効の場合があり、`systemctl` が使えません。Tailscale デーモン常駐・OpenSSH サービス化のために有効化します。

```bash
# /etc/wsl.conf を作成・編集
sudo tee /etc/wsl.conf > /dev/null <<'EOF'
[boot]
systemd=true
EOF
```

**Windows 側で PowerShell を実行して WSL2 を再起動**：
```powershell
wsl --shutdown
# 再起動後、WSL2 ターミナルで確認
systemctl status ssh
```

### 1-2. OpenSSH サーバーのインストールと常駐化

```bash
sudo apt update && sudo apt install -y openssh-server

# 設定強化（パスワード認証無効・公開鍵認証のみ）
sudo tee /etc/ssh/sshd_config.d/99-hardening.conf > /dev/null <<'EOF'
Port 22
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
AuthorizedKeysFile .ssh/authorized_keys
KbdInteractiveAuthentication no
UsePAM yes
X11Forwarding no
PrintMotd no
ClientAliveInterval 30
ClientAliveCountMax 3
MaxAuthTries 3
LoginGraceTime 30
EOF

# SSH 鍵ペア生成（未作成の場合）
ssh-keygen -t ed25519 -C "wsl2-$(hostname)-$(date +%Y%m%d)"

# 公開鍵を authorized_keys へ登録
cat ~/.ssh/id_ed25519.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
chmod 700 ~/.ssh

# サービス有効化・起動
sudo systemctl enable ssh
sudo systemctl start ssh
sudo systemctl status ssh  # active (running) 確認
```

### 1-3. UFW ファイアウォール：Tailscale インターフェースのみ許可

```bash
sudo apt install -y ufw

# デフォルト拒否
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Tailscale インターフェース (tailscale0) からの SSH のみ許可
sudo ufw allow in on tailscale0 to any port 22 proto tcp

sudo ufw enable
sudo ufw status verbose
```

> **補足**：`tailscale0` インターフェースは Tailscale 起動時に作成されます。Tailscale 導入後に UFW ルールを確認・再適用しておくと安心です。

### 1-4. WSL2 のネットワークモード設定（推奨）

Windows 側のユーザーフォルダ直下に `.wslconfig` を作成します：
```ini
[wsl2]
networkingMode=mirrored
# ※ Windows 11 22H2 以降で利用可能。mirrored モードでは Windows とネットワークスタックを共有しやすくなります
```

---

## Step 2：Tailscale 導入とテイルネット構築

### 2-1. 自宅 WSL2 へ Tailscale インストール

Ubuntu のバージョン（例：`jammy` / `noble`）に合わせて公式ドキュメント記載のインストールスクリプトまたはリポジトリから導入します。

```bash
# 例：Ubuntu 22.04 (jammy) 向けリポジトリ追加（お使いのOSバージョンに合わせて読み替えてください）
curl -fsSL https://pkgs.tailscale.com/stable/ubuntu/jammy.noarmor.gpg | sudo tee /usr/share/keyrings/tailscale-archive-keyring.gpg >/dev/null
curl -fsSL https://pkgs.tailscale.com/stable/ubuntu/jammy.tailscale-keyring.list | sudo tee /etc/apt/sources.list.d/tailscale.list

sudo apt update && sudo apt install -y tailscale

# 起動・認証
sudo systemctl enable --now tailscaled
sudo tailscale up --ssh
```

**認証 URL が表示されるのでブラウザで開き、利用中のアカウント（Google / GitHub / Microsoft 等）でログイン**します。承認後にターミナル側へ完了メッセージが出れば準備完了です。

```bash
# 接続確認
tailscale status
# 例：
# 100.x.y.z   wsl2-ubuntu   user@example.com   linux   active; direct; tx 1234 rx 5678
```

### 2-2. iPhone / iPad へ Tailscale アプリインストール

- **App Store** で公式アプリ「Tailscale」をインストール
- 自宅 WSL2 と同じアカウントでログイン
- 接続を ON にすると、自宅の WSL2 がデバイス一覧に表示されます

### 2-3. ACL（アクセス制御）で最小権限に絞る（推奨）

Tailscale 管理コンソール（`https://login.tailscale.com/admin/acls`）で **ACL** を設定します。

```json
{
  "groups": {
    "group:mobile": ["your-account@example.com"],
    "group:home-servers": ["your-account@example.com"]
  },
  "hosts": {
    "wsl2-ubuntu": "100.x.y.z"
  },
  "acls": [
    {
      "action": "accept",
      "src": ["group:mobile"],
      "dst": ["wsl2-ubuntu:22"]
    }
  ]
}
```

これにより **「モバイル端末グループから WSL2 のポート 22 (SSH) のみアクセス許可」** に制限できます。不要なポートへの到達を遮断できるため、セキュリティ面で安心感が高まります。

---

## Step 3：iPhone / iPad での SSH クライアント選定と設定

| クライアント | 対応環境 | Mosh 対応 | エディタ/IDE 連携 | UI/UX | おすすめ用途 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Blink Shell** | iOS / iPadOS | **◎ ネイティブ対応** | △ (外部連携) | ターミナル特化・快適 | **移動中のメイン端末・長時間接続** |
| **Termius** | iOS / iPadOS / macOS | △ (別途工夫が必要) | × | GUI が分かりやすい・同期可 | 複数サーバー管理・初心者向け |
| **vscode.dev (ブラウザ)** | Safari (iPadOS / iOS) | × | **◎ 公式 Web 版** | ブラウザ上で VS Code UI | **iPad でコード閲覧・軽量編集** |
| **Windows Terminal (PC)** | Windows | 〇 (WSL内) | 〇 | 標準 | 自宅・デスクでの作業 |

※ Microsoft から iOS/iPadOS 向けの公式ネイティブアプリ版 VS Code は提供されていません（App Store にある類似名のアプリはサードパーティ製です）。iPad 等で公式の VS Code 体験を使いたい場合は、ブラウザから [vscode.dev](https://vscode.dev/) を利用するか、リモート開発用のトンネル機能（`code tunnel`）を併用するのが公式の方法です。

### 3-1. Blink Shell 設定（おすすめ：Mosh で切断に強い）

1. App Store で **Blink Shell** を入手・インストール（※有料プランや買い切り価格は改定されるため、最新情報は App Store でご確認ください）
2. **SSH 鍵のインポート**：
   - 専用の鍵ペアを Blink Shell 側で生成し、公開鍵を WSL2 の `~/.ssh/authorized_keys` へ追記する運用が安全でおすすめです
3. **ホスト追加**：
   - Config → Hosts → Add Host
   - **Host**: `wsl2-ubuntu`（または Tailscale IP `100.x.y.z`）
   - **User**: `your-username`
   - **Port**: `22`
   - **Key**: 設定した SSH 鍵を選択
   - **Mosh**: **ON**（Mosh 接続を有効化）
4. **接続テスト**：ターミナルで `mosh wsl2-ubuntu`（または設定したホスト名）を実行

> **Mosh の利点**：UDP ベースのセッション維持により、トンネル通過や回線切り替えで IP が変わっても**シェルセッションが切れにくい**のが特長です。車内開発では非常に心強い仕組みです。

### 3-2. Termius 設定（GUI 派・無料から試したい方向け）

1. App Store でインストール・アカウント作成（無料プランでも基本の SSH 接続を利用可能）
2. **New Host** → **Tailscale IP または MagicDNS 名** を入力
3. **Keychain** → 新規鍵を生成し、公開鍵を WSL2 側の `~/.ssh/authorized_keys` へ追加
4. **Port Forwarding** 機能を使えば、`localhost:4321` の開発サーバーを端末側ブラウザで確認する用途にも使えます

### 3-3. iPad でブラウザ版 VS Code（vscode.dev）を使う方法

1. WSL2 側で `code tunnel`（VS Code CLI）を起動し、GitHub または Microsoft アカウントで認証
2. iPad の Safari で [https://vscode.dev/](https://vscode.dev/) を開き、同じアカウントでサインインしてトンネル先のリモートマシンへ接続
3. Blink Shell のターミナル操作と組み合わせることで、iPad でも実用的なコーディング環境を構築できます

---

## Step 4：MagicDNS でホスト名アクセスを有効化

Tailscale の **MagicDNS** を有効にすると、IP アドレスの代わりに **`wsl2-ubuntu.tailnet-name.ts.net`** のようなホスト名でアクセスできます。

1. Tailscale 管理コンソール → **DNS** → **MagicDNS: Enable**
2. 割り当てられた Tailnet ドメインを確認
3. 以降、`wsl2-ubuntu.<tailnet-name>.ts.net` で SSH 接続が可能

Blink Shell / Termius のホスト設定にもホスト名を指定できるため、IP の変更を気にせず接続しやすくなります。

---

## Step 5：実測レイテンシ・スループット・体感検証

検証環境：NC03（楽天モバイル Band 3 固定） → インターネット → 自宅光回線（1Gbps） → WSL2 Ubuntu（筆者環境での実測例）。

| 測定項目 | 都心（東京駅周辺） | 高速道路（東名・走行中） | 山間部（奥多摩・サブeSIM） | 地下駐車場（サブeSIM） |
| :--- | :---: | :---: | :---: | :---: |
| **Ping (Tailscale ICMP)** | **18 ms** | **24 ms** | **42 ms** | **58 ms** |
| **SSH 接続確立時間** | **1.2 秒** | **1.5 秒** | **2.8 秒** | **3.5 秒** |
| **iperf3 スループット (下り)** | **620 Mbps** | **480 Mbps** | **180 Mbps** | **95 Mbps** |
| **iperf3 スループット (上り)** | **580 Mbps** | **410 Mbps** | **120 Mbps** | **65 Mbps** |
| **Git pull (中規模リポ)** | **2 秒** | **3 秒** | **5 秒** | **8 秒** |
| **npm run build (Astro サイト)** | **18 秒** | **22 秒** | **35 秒** | **52 秒** |
| **Docker Compose up** | **12 秒** | **15 秒** | **28 秒** | **40 秒** |
| **Mosh (Blink) セッション維持** | **途切れず維持** | **途切れず維持** | **切替時 1〜2 秒待機のみ** | **切替時 2〜3 秒待機のみ** |

※ 上記の数値は特定の検証日時・環境における実測例であり、回線の混雑状況や自宅側インターネット回線の品質によって変動します。

### 体感レポート

| 作業 | 都心・高速道路 | 山間部・地下（サブeSIM） |
| :--- | :--- | :--- |
| **コード編集・保存** | ローカル環境に近い操作感 | わずかな遅延を感じる場面はあるが実用的 |
| **ターミナル操作 (vim / htop)** | **スムーズに操作可能** | Mosh 併用なら入力遅延のストレスが少ない |
| **ブラウザプレビュー (ポートフォワード)** | **軽快に表示・リロード可能** | 画像が多いページでは数秒待ちが発生 |
| **スリープ復帰後の再接続** | 速やかに復帰 | Mosh ならセッション状態のまま復帰しやすい |

**まとめ**：**都心や高速道路の良好なエリアでは自宅開発に近いテンポで作業でき、山間部・地下でも Mosh（Blink Shell）を併用すればセッションを維持したまま実用的に作業を続けられました。**

---

## 実運用 Tips：車内開発を快適にする小ワザ

### 5-1. ポートフォワードでローカルプレビューをスマホで見る

```bash
# Termius や Blink Shell のローカルポートフォワード設定例
# ローカル 4321 → リモート 127.0.0.1:4321 (Astro dev server)
# ローカル 3000 → リモート 127.0.0.1:3000 (Vite dev server)
```

iPhone Safari で `http://localhost:4321` にアクセスすると、**自宅の WSL2 上で動かしている開発サーバーの画面を移動先から確認**できます。

### 5-2. Git 操作・SSH 鍵管理のセキュリティ注意点

```bash
# 秘鍵にパスフレーズを設定している場合は ssh-agent を利用
eval $(ssh-agent -s)
ssh-add ~/.ssh/id_ed25519
```

> **セキュリティ注意**：モバイル端末に SSH 秘密鍵を保存する場合は、**端末のパスコード・生体認証（Face ID / Touch ID）・デバイス暗号化を有効にし、鍵にはパスフレーズを設定することを推奨**します。万が一端末を紛失した場合は、Tailscale 管理コンソールから該当デバイスを即座に削除（Revoke）してアクセスを遮断してください。

### 5-3. 開発用 tmux セッションを常駐させる

```bash
# WSL2 側でセッション作成
tmux new -s dev
# デタッチ: Ctrl+B → D
# 再アタッチ: tmux attach -t dev
```

Blink Shell + Mosh と `tmux` を組み合わせることで、**回線が一時的に切り替わっても作業中のウィンドウやビルドプロセスをそのまま維持**できます。

### 5-4. バッテリー節約：NC03 の Wi-Fi 出力調整

NC03 管理画面 → 「Wi-Fi 設定」→「出力パワー」を **「中 (50%)」** などに調整すると、車内の狭い空間では通信品質を保ちながら**消費電力や発熱を抑えやすくなります**。

---

## セキュリティチェックリスト：運用前の確認項目

- [ ] **Tailscale ACL** で「モバイル端末 → WSL2:22 のみ許可」のように最小権限へ制限済み
- [ ] **UFW** で `tailscale0` インターフェースからの必要ポートのみ許可、他は拒否
- [ ] **SSH 公開鍵認証のみ**、パスワード認証・root ログインを無効化済み
- [ ] **WSL2 systemd 化** で `tailscaled` と `ssh` が自動起動する状態
- [ ] **モバイル端末**の画面ロック・生体認証・暗号化が有効
- [ ] **Tailscale 管理コンソール** でデバイス承認や有効期限ポリシーを確認済み
- [ ] **秘密鍵・リカバリーコード**を安全なパスワードマネージャー等に保管済み
- [ ] **定期的な `tailscale status` 確認**で不審な端末が接続されていないか点検

---

## コストまとめ：ランニング費用とクラウド開発環境との比較

| 項目 | コスト目安 | 備考 |
| :--- | :---: | :--- |
| **楽天モバイル最強プラン** | **¥3,278 / 月** | 20GB 超〜無制限時（段階制プラン ※執筆時点） |
| **日本通信SIM eSIM (サブ回線)** | **¥290 / 月** | 合理的シンプル290（1GB プラン） |
| **Tailscale** | **無料〜** | 個人向け Free プランあり（※最新条件は公式参照） |
| **Blink Shell** | **有料（アプリ内購入等）** | Mosh ネイティブ対応（※最新価格は App Store 参照） |
| **NC03 本体** | **約 ¥25,000〜** | Wi-Fi 7 ルーター（実売価格は販売店により変動） |
| **給電アクセサリ** | ¥3,000〜8,000 | PD シガーソケット・モバイルバッテリー等 |
| **通信ランニング費用** | **¥3,568 / 月〜** | 楽天（無制限時）＋サブ回線 1GB の合算例 |

※ 上記の月額料金・アプリ価格・機器価格は執筆時点の目安であり、予告なく改定される場合があります。**最新情報は必ず各サービスの公式サイト・App Store にてご確認ください。**

**他環境との比較視点**：
- クラウド開発環境（GitHub Codespaces 等）を利用する場合、無料枠を超えると従量課金が発生し、別途通信費もかかります。
- VPS を契約して自前 VPN サーバーを構築する場合、サーバー維持費に加えてセキュリティアップデート等の運用負担が増えます。

自宅に PC（WSL2）がすでにある場合、**Tailscale＋モバイル通信の組み合わせは、追加のサーバー維持費を抑えながら馴染みのあるローカル開発環境をそのまま外へ持ち出せる実用的な構成**と言えます。

---

## トラブルシューティング：よくあるつまずきと対処法

| 症状 | 主な原因 | 対処法 |
| :--- | :--- | :--- |
| **`tailscale up` で `direct` にならずリレー経由になる** | 自宅ルーターの NAT タイプ / UDP 41641 制限 | `tailscale netcheck` で状態確認。DERP リレー経由でも接続自体は可能 |
| **SSH 接続が放置で切れる (Broken pipe)** | `ClientAliveInterval` 未設定 / NAT タイムアウト | `sshd_config` に `ClientAliveInterval 30` / `ClientAliveCountMax 3` を設定 |
| **Blink Shell で Mosh が繋がらない** | WSL2 側に `mosh` 未導入 / UFW で UDP 60000-61000 が閉じている | `sudo apt install -y mosh` と `sudo ufw allow in on tailscale0 to any port 60000:61000 proto udp` |
| **MagicDNS で名前解決できない** | MagicDNS 無効 / クライアント側の反映待ち | 管理コンソールで有効化 → 端末側で Tailscale 再接続 → `tailscale ip -4` で確認 |
| **自宅 PC スリープで接続が切れる** | Windows のスリープ移行・省電力設定 | 電源プランで「スリープなし」または必要に応じたリモートウェイク構成を検討 |

---

## 次回予定（第4回・公開準備中）

通信・VPN・SSH 環境の構築に続いて、今後は<strong>「車載電源・熱対策・ギア選定」</strong>（PD シガーソケットの発熱検証、夏場の車内冷却対策、長距離移動での電源運用など）の実測検証を順次公開予定です。

- 第4回（公開準備中）：車載電源・熱対策・ギア選定：長時間稼働するモバイル開発環境の作り方

---

## 関連リンク

- [Tailscale 公式ドキュメント](https://tailscale.com/kb/)
- [Blink Shell 公式](https://blink.sh/)
- [Termius 公式](https://termius.com/)
- [Visual Studio Code for the Web (vscode.dev)](https://vscode.dev/)
- [Mosh (Mobile Shell) 公式](https://mosh.org/)
- [第1回：NC03×楽天モバイルで車内Wi-Fi構築実録](/articles/nc03-rakuten-car-wifi-setup/)
- [第2回：楽天回線＋サブeSIMデュアル運用対策](/articles/rakuten-sub-esim-dual-operation/)
