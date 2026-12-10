# 2027 Stay 戰鬥陀螺雙城爭霸賽 報名網站

台北、桃園資格賽的靜態報名頁（繁體中文）。首頁選賽區，城市頁先選一天再填表；入場收費與陀螺規則各自一頁。按「送出報名」後，資料以 POST 寫入既有的 Google 表單，和原本的回應試算表是同一份。這個網站沒有後端，也不另存報名資料。

原始表單：<https://docs.google.com/forms/d/e/1FAIpQLSdLSgOxdckjo5LT6SYVe5_s3rta-5D1y_MVfq0QslFiqB52nA/viewform>

## 本地預覽

在倉庫根目錄執行：

```bash
python3 -m http.server 8080
```

然後打開 <http://localhost:8080> 。手機寬度可直接用瀏覽器的裝置模式查看。

核對費用、場次原文與 `entry` 編號（不會送出測試報名）：

```bash
node scripts/verify-form-mapping.js
```

## 開啟 GitHub Pages

工作流程在 `.github/workflows/pages.yml`。它會在推上 `main` 時，把倉庫根目錄部署成靜態網站。GitHub 不會只因為倉庫裡有這個檔案就自動打開 Pages，需要在設定裡選一次來源：

1. 打開這個倉庫的 **Settings → Pages**（設定 → 頁面）。
2. 在 **Build and deployment** 的 **Source** 選擇 **GitHub Actions**。
3. 把包含此工作流程的變更合併到 `main`。
4. 到 **Actions** 確認 “Deploy static content to Pages” 成功。

完成後的網址：

- 首頁 <https://youhappy0707.github.io/stay-beyblade-2027/>
- 台北賽區 <https://youhappy0707.github.io/stay-beyblade-2027/taipei/>
- 桃園賽區 <https://youhappy0707.github.io/stay-beyblade-2027/taoyuan/>
- 入場收費 <https://youhappy0707.github.io/stay-beyblade-2027/fees/>
- 陀螺規則 <https://youhappy0707.github.io/stay-beyblade-2027/rules/>

如果這個倉庫不能用 GitHub Actions 部署，改成從分支發布也可以，因為 `index.html` 就在根目錄，而且已放上 `.nojekyll`：

1. **Settings → Pages**
2. **Source** 選 **Deploy from a branch**
3. **Branch** 選 `main`，資料夾選 `/ (root)`，儲存。

## 表單欄位對應

選項文字與下列 `entry` 編號來自表單頁的 `FB_PUBLIC_LOAD_DATA_`。場次與確認事項是複選，退費與 LINE 兩題在原表單是單選，網站勾選後送出同一個選項文字。

| 題目 | entry | 原表單必填 |
| --- | --- | --- |
| 我要報名的場次（原表單 16 場複選；城市頁一次送出其中一場） | `entry.1751303409` | 是 |
| 同行人數（大人+小孩，有嬰兒時再加一段） | `entry.1117640680` | 是 |
| 參賽人數 | `entry.1366922517` | 否 |
| 參賽者姓名或綽號 | `entry.1357118426` | 否 |
| 5.聯絡人大名 | `entry.1109389202` | 是 |
| 5.聯絡電話 | `entry.1954806199` | 是 |
| 6.【活動確認事項】（5 個選項） | `entry.877086558` | 否（本頁送出前要求全勾） |
| 8. 無法退費／自行找救火 | `entry.1659494226` | 是，選項 `好的,我知道了,謝謝` |
| 9. 官方 line@stay2022 | `entry.924523986` | 是，選項 `我會主動聯絡,謝謝` |
| 想要詢問什麼都歡迎提問喲~ | `entry.443565211` | 否 |

同行人數送出範例：`2+1`、`2+1+1`、`1+2+1`。沒有嬰兒時不附第三段。

單場試算：`499×參賽人數 + 359×（大人+小孩−參賽人數）+ 150×嬰兒`。頁面標示「預估費用，以現場為準」。城市頁一次報名一場。

## 沒有做成輸入欄的項目

- **活動資訊**是表單裡的圖片題（題型 image，沒有 `entry`），不能也不必送出。海報上的日期、費用、地址與服務，頁面已依表單說明與題目文字寫出。
- 表單沒有第 7 題，題號從 6 直接到 8，頁面維持這個題號。
