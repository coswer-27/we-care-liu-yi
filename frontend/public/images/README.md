# 圖片素材

把照片放進這個資料夾，檔名照下表命名即可，程式會自動使用。
**沒有放的圖會自動改用 `illustrations.js` 的向量插畫**，不會破圖，可以一張一張慢慢補。

## 命名對照

### 首頁主視覺（最優先）
| 檔名 | 尺寸 | 主題 |
| --- | --- | --- |
| `hero-1.jpg` | ≥1600×700 橫式 | 小琉球海岸全景／花瓶岩／白燈塔／海龜 |
| `hero-2.jpg` `hero-3.jpg` `hero-4.jpg` | 同上 | 可選，會做成輪播 |

> 中左側會壓上白色大標題，該區域盡量留天空或海面。

### 六張功能卡（800×450，16:9）
| 檔名 | 主題 |
| --- | --- |
| `card-carbon.jpg` | 環島公路、自行車、步道 |
| `card-turtle.jpg` | 綠蠵龜 |
| `card-plastic.jpg` | 琉行杯、環保杯、環保餐盒 |
| `card-route.jpg` | 海岸公路、騎車旅行 |
| `card-shop.jpg` | 在地農產、市集、店家 |
| `card-news.jpg` | 潮間帶、生態導覽 |

### 文章分類縮圖（640×360，16:9，同分類共用）
`news-海龜保育.jpg`、`news-生態保育.jpg`、`news-海洋守護.jpg`、`news-淨灘行動.jpg`、
`news-低碳運具.jpg`、`news-永續旅遊.jpg`、`news-責任旅遊.jpg`、`news-環境教育.jpg`、
`news-島嶼風貌.jpg`

### 景點照片 — 不做
團隊評估 23 個點位拍不到，景點一律使用 `illustrations.js` 的向量插畫，
不再探測 `place-*.jpg`。日後若真的取得照片，改 `app.js` 的 `placeCard()` 即可。

### 永續行動分頁橫幅（1200×400）— 4 張
`action-farm.jpg`（在地小農店家）、`action-bowl.jpg`（咕咕碗租借點）、
`action-cup.jpg`（琉行杯租借點）、`action-ev.jpg`（電動車出租站）

### 海龜養成計畫橫幅（1200×400）— 1 張
`turtle-hero.jpg`

## 規格
- 格式 JPG 或 WebP
- 每張壓到 300KB 以內，banner 可到 500KB

## 授權
目前站上的 banner、功能卡與文章縮圖都是 **AI 生成示意圖**，頁尾已統一標註，無須逐張填寫。

若之後換成第三方照片，**每張都要記錄出處與授權條款**，填進 `credits.json` 並告知，
頁尾會改成逐張列出來源。不要使用來源不明或部落格上的照片。

建議來源：交通部觀光署觀光圖庫、大鵬灣國家風景區管理處、屏東縣政府開放資料、
Wikimedia Commons（需標註作者）、Unsplash／Pexels／Pixabay。
