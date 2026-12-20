# 毎日数学チャレンジ

中学1・2年生向けの数学アプリです。日本時間の日付を種にして、毎日10問を自動生成します。

## 内容

- 中1：正負の数、文字式、一次方程式、比例・反比例、平面図形、割合
- 中2：式の計算、連立方程式、一次関数、確率、図形の性質
- 1問ごとに答え合わせと解説を表示
- 最後に正解数と完了メッセージを表示
- 学習者コードと完了結果をブラウザ内に保存

## GitHub Pagesで公開する

1. このフォルダのファイルをGitHubリポジトリへ登録する
2. GitHubのリポジトリで **Settings → Pages** を開く
3. **Build and deployment** の Source を **Deploy from a branch** にする
4. Branch を `main`、フォルダを `/ (root)` にして保存する
5. 表示されたURLを学習者に共有する

## 完了記録を外部へ送る

`index.html` の `RECORD_ENDPOINT` に、完了記録を受け取るPOST先URLを設定すると、完了時に次のJSONを送ります。

```json
{
  "type": "math_daily_completed",
  "date": "2026-12-20",
  "learnerCode": "student1",
  "score": 8,
  "total": 10,
  "completedAt": "2026-12-20T12:00:00.000Z"
}
```

記録先の候補は Google Apps Script、Firebase Functions、Supabase Edge Function などです。公開ページに秘密のキーを書かないでください。記録先側で、学習者コードと日付を確認して保存する設計にします。

## 注意

- GitHub Pagesだけでは、誰がいつアクセスしたかは分かりません。
- 「やらなかった日だけ知る」には、完了記録を外部へ保存し、決めた時刻にその日の記録があるか確認する仕組みが別に必要です。
- 名前などの個人情報はアプリに入れないでください。
