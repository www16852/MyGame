/* ============================================================
   遊戲情報資料檔  ——  data/games.js

   這是整個網站唯一的「資料來源」。所有頁面都讀這份檔。
   更新網站 = 更新這份檔（AI 會依 UPDATE_PROMPT.md 自動維護）。

   ── 資料格式說明 ──────────────────────────────────────────

   window.GAMES_DATA = {
     lastUpdated: "YYYY-MM-DD",   // 這份資料最後更新的日期

     games: [                      // 每款遊戲一個物件
       {
         id:        "唯一英文代號，例如 silksong（小寫、不含空白）",
         name:      "顯示用遊戲名稱（中文）",
         nameEn:    "英文名稱（可留空字串）",
         genre:     "類型，例如 動作 / RPG / 開放世界",
         platforms: ["PC", "PS5", "Switch", ...],
         developer: "開發商（可留空）",
         summary:   "2~4 句遊戲簡介",
         tags:      ["關鍵字", "標籤"],          // 用於導覽分類，可留空陣列
         status:    "等待中 / 已上市 / 跳票 等簡短狀態",
         links:     { steam: "網址或空字串", official: "網址或空字串" },

         playerCount: "支援的遊玩人數／模式，例如 單人 / 1~4 人合作 / 大型多人線上(MMO)；查不到留空字串",

         // Steam 台幣價格與特價（詳見 UPDATE_PROMPT.md 第 3.6 步）
         price: {
           current:  "目前售價，例如 NT$ 699；未定價/未上市留空字串",
           original: "原價（僅特價時填，例如 NT$ 878；否則空字串）",
           discount: "折扣，例如 -20%（沒特價留空字串）",
           note:     "無價格時的說明，例如 尚未定價（Coming Soon）/ 免費（可留空）",
           asOf:     "YYYY-MM-DD 價格查詢日期",
           low:      "Steam 台灣區歷史低價，例如 NT$ 253；查不到留空字串（來源 ITAD，見 3.6 步）",
           lowCut:   "歷史低價當時的折扣，例如 -33%；史低＝原價（未曾特價）則留空",
           lowDate:  "歷史低價出現日期 YYYY-MM-DD"
         },

         events: [   // 這款遊戲的所有時程事件
           {
             type: "release | early_access | demo | beta | announcement",
             //  release       = 正式上市
             //  early_access  = 搶先體驗 / 搶先測試
             //  demo          = 試玩版 Demo
             //  beta          = 封測 / 公測 / Beta
             //  announcement  = 一般情報 / 重大公告
             date: "顯示用日期字串，例如 2026年7月15日 / 2026 Q3 / 未定(TBA)",
             sort: "YYYY-MM-DD 排序用日期；不確定就用該期間第一天；TBA 用 9999-12-31",
             note: "這個事件的補充說明（可留空字串）"
           }
         ]
       }
     ],

     news: [   // 「最新情報」頁的條列消息（最新的放前面也沒關係，程式會自動排序）
       {
         date:   "2026-06-08",   // YYYY-MM-DD
         gameId: "對應的遊戲 id，可留空字串",
         title:  "情報標題",
         body:   "情報內容（1~3 句）"
       }
     ],

     interests: ["關注的遊戲類型字串", ...],   // 「新品推薦」頁用；對齊 games.txt 的「類型:」設定

     discover: [   // 關注類型中「已上市／搶先體驗、且評價不錯」的新作（詳見 UPDATE_PROMPT.md 第 3.7 步）
       {
         id, name, nameEn,
         interest: "命中的關注類型（需與 interests 內字串一致）",
         genre, developer, platforms: [...], playerCount,
         released: "顯示用上市/搶先體驗日期",
         sort: "YYYY-MM-DD",   // 上市日期
         added: "YYYY-MM-DD",  // 加入新品推薦清單的日期（頁面依此排序，新加入的在最上面）
         rating: "評價文字，例如「壓倒性好評 92%（64,000+ 則）」",
         reason: "2~3 句推薦理由／評價亮點",
         price: { current, original, discount, note, asOf },  // 同 games[] 的 price（第 3.6 步）
         links: { steam: "", official: "" }
       }
     ]
   };
   ============================================================ */

window.GAMES_DATA = {
  lastUpdated: "2027-01-02",

  games: [
    {
      id: "neverwither",
      name: "不朽之樹",
      nameEn: "Never Wither",
      genre: "多人線上生存製作 ARPG",
      platforms: ["PC"],
      developer: "Geo Seed Games（發行：Luckycalf）",
      summary: "以「收集生物」為核心的多人線上生存動作 RPG。在 Eda 大陸捕捉並化身為幻想生物、建造神殿與聚落，與其他玩家合作淨化世界，亦支援公會與私人伺服器。",
      tags: ["生存", "收集", "建造", "多人連線"],
      status: "等待中",
      links: {
        steam: "https://store.steampowered.com/app/3809080/",
        official: ""
      },
      playerCount: "單人 / 線上合作 / PvP / 大型多人線上 (MMO)",
      price: { current: "", original: "", discount: "", note: "尚未定價（Coming Soon）", asOf: "2027-01-02" },
      events: [
        { type: "beta", date: "2026年5月30日 ~ 6月2日", sort: "2026-05-30", note: "首次限時限量技術測試（小規模）已結束，開放首個區域「翠影谷地」，含 19 種可收集生物與 4 名頭目，約 3~5 小時內容；本次僅支援單人模式，多人功能仍在開發中" },
        { type: "announcement", date: "2026年7月6日", sort: "2026-07-06", note: "開啟社群「生物命名活動」，邀請玩家為兩種即將亮相的新生物投票命名（徵集期 7/6~7/19，社群投票期 7/23~7/29）；入選玩家名字將永久記錄於遊戲圖鑑" },
        { type: "announcement", date: "2026年7月9日", sort: "2026-07-09", note: "開發日誌 #4 公開第二區域「狂風高地（Windhowl Plateau）」：峭壁與荒原交錯的惡劣地帶，介紹三種全新戰鬥型生物——鋼臂養蜂人（Steel-arm Beekeepers）、迴旋鼬（Boomerang Weasels）與岩石騎士（Rock Knights）" },
        { type: "announcement", date: "2026年7月23日~7月29日（投票期）", sort: "2026-07-23", note: "生物命名活動「Name Me」進入社群投票階段（7/23~7/29）：玩家票選鑽地礦工型（挖掘突襲特性）與羽翼劍客型（結合飛行與劍術）兩種新生物的最終名稱，結果預計 7/30~8/1 公布；入選命名玩家的名字將永久載入遊戲圖鑑" },
        { type: "announcement", date: "2026年7月30日", sort: "2026-07-30", note: "參加 ChinaJoy 2026 Steam 展示（7/31~8/3）：開發商於 7/30 在 Steam 社群發布公告邀請玩家加入願望清單，遊戲 Steam 頁同步標記為 ChinaJoy 2026 展出作品；正式上市與次輪測試日期仍未公布" },
        { type: "announcement", date: "2026年8月1日（公示期截止）", sort: "2026-08-01", note: "「Name Me」生物命名活動公示期（7/30~8/1）正式結束：鑽地礦工型生物最終命名為「岩脊地龍（Stone Ridge Earth Dragon）」、羽翼劍客型生物最終命名為「青翎劍梟（Green Feather Sword Owl）」；入選命名玩家的名字將永久載入遊戲圖鑑" },
        { type: "beta", date: "2026年8月（週末試玩，開放申請中）", sort: "2026-08-03", note: "配合亮相 ChinaJoy 2026 Steam 展示，開發商透過 Steam 發布公告「現可申請測試！亮相2026東方遊戲文化週」，宣布開放新一輪週末試玩（Weekend Playtest）報名；距首輪技術測試（5/30~6/2）約兩個月，開發商表示仍在積極開發新內容並準備下一個試玩版本；具體測試時程待官方後續公告" },
        { type: "announcement", date: "2026年9月上旬", sort: "2026-09-05", note: "發布全新遊玩預告片（New Gameplay Trailer），進一步展示第二區域「狂風高地（Windhowl Plateau）」的更多場景與玩法：Grand Arena 競技場、火山坑地帶、雪山礦坑，以及神殿建造系統大幅擴充（多主題裝飾與新設施、可規劃房間配置並設置防禦以抵禦入侵者）；再次確認 Steam Next Fest 10月展 Demo（10/20 台灣時間）將首次支援多人連線合作" },
        { type: "announcement", date: "2026年9月22日", sort: "2026-09-22", note: "加入「2026 多人遊戲節（2026 Multiplayer Games Fest）」Steam 展示：開發商 Geo Seed Games 正式揭露多人連線規劃——上市後支援 P2P 連線（適合小型私人冒險，可自訂規則）與正式伺服器（Dedicated Servers，可容納更多玩家、支援公會 Clan 與領地 Territory 系統）兩種模式；即將開放的 10 月 Demo（10/20 起）將首次支援 P2P 多人遊玩，玩家可邀請好友一同探索 Edda、合作或對抗；正式上市日期仍為 TBA" },
        { type: "demo", date: "2026年10月14日（Steam Next Fest 10月展，提前開放）", sort: "2026-10-14", note: "Demo（Steam App ID: 3825370）已於 2026 年 10 月 14 日正式對外開放（較原定台灣時間 10/20 提前約一週），首次支援多人連線合作（Online Multiplayer Co-op）；可遊玩首個區域「翠綠谷（Verdant Valley）」；Demo 版本 0.6.19 已推出更新（含崩潰問題修復）；截至 2026 年 10 月 22 日 Steam 評論 88 則，好評率 87%（Very Positive，持續累積中）；Steam Next Fest October 2026（10/19~10/26 PDT；台灣時間 10/20 凌晨~10/27 凌晨）已於 10/26 PDT 正式閉幕，Demo 於 Next Fest 結束後仍持續免費開放中（Demo 自 10/14 起即已對外開放，非僅限 Next Fest 期間）；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年10月21日", sort: "2026-10-21", note: "Steam 願望清單（Wishlists）突破 10 萬筆里程碑（官方 X 帳號 @PlayNeverWither 確認）；距首次技術測試（5/30～6/2）約 5 個月；Demo 持續免費開放中；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年11月3日（截止）", sort: "2026-11-03", note: "Steam Demo（App ID: 3825370）已於台灣時間 2026 年 11 月 3 日上午 10:00（UTC+8）正式截止關閉，不再對外開放（自 10 月 14 日起免費開放，合計約 20 天）；遊戲 Steam 願望清單已突破 10 萬筆；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年11月17日", sort: "2026-11-17", note: "啟動「Name Me」生物命名活動第二輪：開放玩家為兩種全新夥伴生物命名——生物 A 為由森林種子形成的自然精靈、頭頂半個橡果殼，受威脅時可與周圍樹木融合化為參天巨樹；生物 B 為另一種新夥伴（命名徵集進行中，表格開放提交）；入選者的命名將永久載入遊戲圖鑑" },
        { type: "announcement", date: "2026年11月26日", sort: "2026-11-26", note: "確認參加 INDIE Live Expo（2026年12月1日 UTC 09:00 播出）與 BGM Expo：同步宣布 Demo 將重新對外免費開放一週，時間為 UTC 2026年12月1日 03:00 至 12月8日 03:00（約台灣時間 12/1 11:00 至 12/8 11:00）；Demo 內容與 Steam Next Fest 版本相同（翠綠谷 Verdant Valley，19 種生物，4 名 Boss），支援多人連線合作；正式上市日期仍為 TBA" },
        { type: "demo", date: "2026年12月1日~12月8日（INDIE Live Expo 配合期間）", sort: "2026-12-01", note: "Demo 重新對外免費開放一週：UTC 2026年12月1日 03:00 至 12月8日 03:00（台灣時間 12/1 11:00 至 12/8 11:00）；Demo 內容與 Steam Next Fest 版本相同（翠綠谷 Verdant Valley，19 種生物，4 名 Boss），支援多人連線合作；配合 INDIE Live Expo（12/1 UTC 09:00）與 BGM Expo 展出；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年12月7日（投票截止日）", sort: "2026-12-07", note: "「Name Me Round 2」生物命名活動社群投票期（UTC 12/1~12/8，台灣時間 12/1 09:00~12/8 09:00）今日截止：玩家為兩種全新夥伴生物（生物 A：由森林種子形成的自然精靈、頭頂半個橡果殼，受威脅時化為參天巨樹；生物 B 為另一夥伴，細節待揭曉）投票命名；入選者的命名將永久載入遊戲圖鑑；投票結果預計 12/9~12/12 期間公布；第二輪 Demo 重開期（UTC 12/1~12/8）同步於 UTC 12/8 03:00 截止；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年12月9日", sort: "2026-12-09", note: "「Name Me Round 2」官方 Steam 公告（12/9）正式公布最終命名結果：Creature A（由森林種子形成的自然精靈、頭頂半個橡果殼，受威脅時化為參天巨樹）命名為「橡靈（Oakling，西語：Roblín）」由玩家 Deiris 提名；Creature B（雪域中調製香料與粉末的白狐祭司型伙伴）命名為「Frostveil（葡萄牙語：Nevéu）」由玩家 Enkindler 提名；3 天公示期（12/9~12/11）結束後兩項命名正式載入遊戲圖鑑，兩位命名玩家名字永久記錄於對應圖鑑條目；至此「Name Me Round 2」全部命名流程完結；遊戲 Demo 關閉；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年12月10日", sort: "2026-12-10", note: "「Name Me Round 2」生物命名活動投票結果預計今日（12/9~12/12）公布，截至 12/10 官方尚未正式公告最終命名結果；第二輪 Demo 重開期已於 UTC 12/8 03:00 正式截止，遊戲 Demo 目前關閉；正式上市日期仍為 TBA" },
        { type: "announcement", date: "2026年12月12日", sort: "2026-12-12", note: "「Name Me Round 2」生物命名活動公示期（12/9~12/11）結束：依社群消息，Creature A（由森林種子形成的自然精靈、頭頂半個橡果殼，受威脅時化為參天巨樹）的最終命名為「橡靈（Oakling，西語：Roblín）」，由玩家 Deiris 提名；Creature B 的命名結果截至 12/17 官方仍未正式公告；入選命名玩家的名字將永久載入遊戲圖鑑；遊戲 Demo 目前關閉；正式上市日期仍為 TBA" },
        { type: "release", date: "未定 (TBA)", sort: "9999-12-31", note: "正式上市日期仍未定，目前為 Coming Soon" }
      ]
    },
    {
      id: "guildrun",
      name: "Guildrun",
      nameEn: "Guildrun",
      genre: "Roguelike 自動戰鬥 (Autobattler)",
      platforms: ["PC", "Mac"],
      developer: "Leyline",
      summary: "PvE 自動戰鬥 roguelike。組建各具特色的英雄隊伍、深入致命裂隙，透過特性、道具與遺物在一次次遊玩中不斷進化 build，粉碎成群的怪物浪潮；可突破職業限制、發掘無數組合與協同效果。主創團隊具《爐石戰記》與《The Bazaar》資歷。",
      tags: ["Roguelike", "自動戰鬥", "策略", "單人"],
      status: "等待中",
      links: {
        steam: "https://store.steampowered.com/app/3669200/",
        official: ""
      },
      playerCount: "單人（含全球排行榜無盡模式）",
      price: { current: "", original: "", discount: "", note: "尚未定價；試玩版免費開放中（Coming Soon）", asOf: "2027-01-02" },
      events: [
        { type: "demo", date: "2026年7月16日起開放", sort: "2026-07-16", note: "Steam 免費試玩版上架；初上架特別好評 92%，截至 9 月 1 日評論數約 1,965 則、好評率 89%（特別好評）；峰值同時上線約 12,000 人，10 天內吸引逾 30 萬試玩玩家（GameDiscover.co 統計），兩週累積逾 20 萬玩家完成約 200 萬次通關；含 8 種難度、每週更新與社群活動；此前經歷 3,000+ 人封閉 Alpha 測試" },
        { type: "announcement", date: "2026年7月23日", sort: "2026-07-23", note: "試玩版首次平衡更新 Patch 0.5.1.718：針對社群回饋大幅擴充可行策略並加入 QoL 優化；截至上線一週試玩人數突破 20 萬；傳奇探索遺物（Legendary Quest Relics）商店費用由 30 降至 25" },
        { type: "announcement", date: "2026年7月28日（約）", sort: "2026-07-28", note: "試玩版第二次平衡更新 Patch 0.5.2：Boss 代幣每場由 1 個增至 2 個（加快遺物獲取節奏）、新增事件圖片與視覺更新、多項英雄專精調整（Aria、Sal、Irini、Kai、Gustav 等）及物品縮放與急救回退 Bug 修復；同步重置排行榜（全球分數清零）" },
        { type: "announcement", date: "2026年7月底", sort: "2026-07-31", note: "Demo 好評率升至 95%（特別好評，1,200+ 則）；開發商官方確認完整版將加入雙人合作（Two-Player Co-op）模式，目前試玩版仍為單人；Demo 進度預計可移轉至正式版（官方 FAQ 確認）" },
        { type: "announcement", date: "2026年8月4日", sort: "2026-08-04", note: "美國遊戲媒體 Kotaku 發布特集報導「Guildrun's Free Demo Is Good Enough To Take On Slay The Spire」，高度評價試玩版品質堪比成熟商業作品，並直接與《殺戮尖塔》相比較；截至同日 Steam 試玩版評論達 1,445 則，好評率 95%（特別好評）；GameDiscover.co 統計 10 天內吸引逾 30 萬試玩玩家" },
        { type: "announcement", date: "2026年8月4日", sort: "2026-08-04", note: "Demo Patch 0.5.3 推送：英雄平衡大幅調整——Hoyoung、Fiona 魔力消耗下調，Karsu 魔力與攻擊力上調，Sal 攻速下調；技能調整包含 Killshot 傷害係數 2.5→3.0、Petrification 每層毒素傷害翻倍（1→2）；遺物重平衡（Shard Resonator 護盾 1000→600、多件典藏遺物 legacy stack 增量提升）；Rogue's Cowl 完整改版（新增全新機制）、Squire 套裝血量與攻擊力增強；為持續 Demo 週更節奏的第三次正式 patch" },
        { type: "announcement", date: "2026年8月11日", sort: "2026-08-11", note: "Demo Patch 0.5.4 推送：英雄數值調整（Rowan 最大魔力升至 115、Skorn 最大血量升至 950、Kai 防禦升至 41）；多項技能重平衡（護盾倍率、傷害輸出與狀態效果調整）；道具大幅強化（Toxic Ring 暴擊 7→15、Freezing Ring 魔力 12→25 等戒指類全面提升）；遺物更新（Shield Investment Filigree 移除觸發間隔限制）；為第四次週更節奏的 Demo 平衡 Patch" },
        { type: "announcement", date: "2026年8月18日", sort: "2026-08-18", note: "Demo Patch 0.5.5 推送（第五次週更平衡 Patch）：延續每週更新節奏，進行英雄數值、技能、道具與遺物等平衡調整；Steam 試玩版好評率持續維持特別好評水準（詳細更新內容見 Steam 官方公告）" },
        { type: "announcement", date: "2026年8月25日", sort: "2026-08-25", note: "Demo Patch 0.5.6 推送（第六次週更平衡 Patch，本次規模略小，部分團隊成員已開始休假）：新增「戰鬥結果面板（Battle Results Panel）」功能，非立即獲得的遺物/道具將顯示名稱與觸發事件來源；商店重擲（Reroll）時不再重複完全相同的陣容；含多項 Bug 修復；Steam 試玩版持續維持特別好評水準" },
        { type: "announcement", date: "2026年9月1日", sort: "2026-09-01", note: "Demo Patch 0.5.7 推送：新增戰鬥結束後於 Red Rift 畫面顯示歷史最高連勝數（Highest Win Streak）與累計總勝場數；修正 Shard Maximizer 計算邏輯、傷害免疫角色互動異常與多項效能問題；開發團隊同步表示正「緩步進入一個新階段」，Demo 內容將維持現狀，開發重心轉移至完整版本（1.0）；Demo 後續將以 Bug 修復與平衡維護為主，並規劃正式版上市前的封閉 Beta 測試機會" },
        { type: "announcement", date: "2026年9月初", sort: "2026-09-05", note: "Demo Patch 0.5.8 推送：修復社群回報問題，包含 Acceleration Prism 機制計算錯誤、對已死亡單位施加狀態效果的 Bug、視覺特效異常，以及任務進度上限問題；開發重心已明確轉向完整版（1.0）開發，Demo 進入維護模式" },
        { type: "announcement", date: "2026年9月16日（約）", sort: "2026-09-16", note: "Demo Patch 0.5.9 推送（第九次 Demo 平衡 Patch）：以數值微調為主，對道具、遺物、職業修改器（Class Modifiers）與表現不佳的英雄專精進行強化，旨在增加各遊戲模式中玩家的可行策略選擇；開發團隊確認已開始縮減每次 Patch 規模，開發重心集中於完整版（1.0）上市準備；Demo 持續維護模式" },
        { type: "announcement", date: "2026年9月23日", sort: "2026-09-23", note: "Demo Patch 0.5.10 推送（第十次 Demo Patch）：以 Bug 修復為主——修正 Warrior's Greataxe、Tank's Tower Shield、Vanguard's Bracelet、Assassin's Hood、Duelist's Foil、Mage's Wand、Mystic's Orb 等多件裝備僅在戰鬥開始時更新屬性加成的問題；修正 Trial 事件結果畫面不顯示獎勵的問題；修正 1v1 Trial 遺物與道具選擇標題不一致問題；開發團隊同步揭露本週進行了首次雙人合作（2-player co-op）模式內部試玩（studio-internal playtest），視覺回饋效果（命中反饋、衝刺與停頓回饋）持續優化，完整版開發持續推進中" },
        { type: "announcement", date: "2026年9月29日", sort: "2026-09-29", note: "Demo Patch 0.5.11 推送：效能大幅改善——「效果彈射物（effect projectiles）」的渲染效能顯著提升，對部分後期無盡組合的玩家影響最明顯；Bug 修復：修正遺物重複出現問題、修正裂縫封印（Rift Seal）更新的顯示異常；新增計時類狀態效果（Stealth、Stun、Damage Immunity 等）在血條上顯示剩餘時間；平衡微調：刺客（Assassin）Rush 技能現於戰鬥開始時獲得 5 秒潛行；完整版開發同步推進中——新陰影系統、森林生態區與新生態區美術優化、新英雄持續開發；Demo 繼續維護模式，正式版目標 2027 年" },
        { type: "announcement", date: "2026年10月6日", sort: "2026-10-06", note: "Demo Patch 0.5.12 推送：以社群回報的 Bug 修復與效能改善為主；完整版開發方面，開發商宣告「已朝開放 Beta 分支再踏出一步」，本週重點進行全新英雄的概念設計（Concept Work）與製作（Production），並表示將在近期公布更多 Beta 測試相關消息；Demo 繼續以維護模式運行" },
        { type: "announcement", date: "2026年10月13日", sort: "2026-10-13", note: "Demo Patch 0.5.13 推送：針對狀態效果組合（status-effect builds）進行效能改善；修正 Dominion Mandate 現已正確計算遺物所施加的減益效果；修正 UI 導航問題（玩家可跳過 Meta 進度面板導致獎勵未發放）；修正 Logan 的 Execution 技能說明文字異常；修正 Ming 的 The Tempered 最大 HP 數值顯示錯誤；開發商同步表示 Beta 分支開放準備持續推進，近期將帶來更多相關消息；Demo 繼續以維護模式運行" },
        { type: "announcement", date: "2026年10月20日", sort: "2026-10-20", note: "Demo Patch 0.5.14 推送（Demo 最後一次常規更新）：排行榜由手動重置改為每週自動輪替（Weekly Leaderboard 自動重置）；含多項 Bug 修復。開發商正式宣告本次為 Demo 常規更新的終點，開發重心全面轉向完整版（1.0）開發；Demo 進入純維護模式；正式版上市前規劃封閉 Beta 測試，Beta 相關細節將優先在官方 Discord 公布" },
        { type: "announcement", date: "2026年11月19日", sort: "2026-11-19", note: "開發者於 Steam 社群發布「Demo 心得與 1.0 規劃」貼文：分享試玩版帶來的反饋與學習心得，透露 1.0 完整版將在現有核心迴圈基礎上大幅擴充——新增 Act 3 完整章節、更多英雄選擇、全新 Build 路線，以及強化的隨機事件系統；正式版仍目標 2027 年；上市前規劃封閉 Beta 測試，Beta 細節將優先在官方 Discord 公布；Demo 維持純維護模式" },
        { type: "announcement", date: "2026年11月20日", sort: "2026-11-20", note: "發布第二期 Guild Board 通訊（Guild Board #2）：Steam Auto Battler RPG Fest（至11月23日）期間 Guildrun 參加展示；揭露完整版新敵人設計（先前 Newsletter 謎底揭曉）；主設計師 Aleco 分享 Demo 三大教訓及對 1.0 的影響——Demo 累積超過 50 萬名玩家跳入 Rift；合作版本（Co-op）每週四進行 studio 內部試玩（Co-op Thursday）節奏持續；正式版仍目標 2027 年、Demo 維持純維護模式" },
        { type: "announcement", date: "2026年11月25日", sort: "2026-11-25", note: "開發商 Leyline 於官方 X 帳號確認正式版（1.0）目標 2027 年上半年推出（「Guildrun 1.0 arrives next year」）；同時宣布封閉 Beta 測試計畫「coming soon™」，邀請玩家加入官方 Discord 以搶先獲得 Beta 相關消息；Demo 維持純維護模式" },
        { type: "release", date: "2027 年上半年（官方確認，尚未定檔）", sort: "2027-04-01", note: "開發商 Leyline 確認正式版（1.0）目標 2027 年上半年推出（2026/11/25 官方 X 帳號確認）；完整版含雙人合作、Act 3 完整章節、更多英雄與 Build 路線、強化的隨機事件系統；自 9 月起重心已轉向完整版開發，Demo 於 10/20 Patch 0.5.14 後正式進入純維護模式；正式版上市前規劃封閉 Beta 測試（「coming soon™」，細節將優先於官方 Discord 公布）" }
      ]
    }
  ],

  news: [
    {
      date: "2027-01-02",
      gameId: "",
      title: "新品推薦換入《Rotwood》（多人RogueLike，Klei 90%）與《Romestead》（多人生存 88%），移出《Rogue Blight》《Stormforge》；追蹤遊戲《不朽之樹》《Guildrun》元旦後無新公告；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "「新品推薦」雙類型更新：①多人RogueLike 換入《Rotwood》（Klei Entertainment，PC/Switch 2，2026年3月3日1.0正式版，2D格鬥動作 Roguelite，最多4人線上/本地合作，特別好評 90%（2,293 英語則）；Steam 冬季特賣 -34%（NT$ 277，原價 NT$ 421，至 2027/1/4）），移出《Rogue Blight》（讓位給評論數更充足的同類）；②多人生存換入《Romestead》（Romestead Games，PC，2026年5月25日搶先體驗，羅馬末日動作冒險生存，最多8人合作，難度動態調整，特別好評 88%（1,530 英語則）；Steam 冬季特賣 -25%（NT$ 201，原價 NT$ 268，至 2027/1/4）），移出《Stormforge》（318則評論較少，讓位給評論更充足的同類）。追蹤遊戲《不朽之樹》（Never Wither）元旦後無新公告，正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式，無新公告。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Rotwood -34%（NT$ 277）、Romestead -25%（NT$ 201）、Go Next! -40%（NT$ 166）、Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Windrose -10%（NT$ 439）均持續中；Blood of Rome、TROLLHEIM: GNOMES、Subnautica 2 目前無折扣。"
    },
    {
      date: "2027-01-01",
      gameId: "",
      title: "元旦新品推薦換入《Rogue Blight》（多人RogueLike 90%），移出《ASTERIS》；追蹤遊戲《不朽之樹》《Guildrun》元旦無新公告；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "「新品推薦」多人RogueLike 更新：移出《ASTERIS》（136 則評論樣本較少，讓位給評論樣本更充足的同類新作），換入《Rogue Blight》（CodeRadGames，2026 年 9 月 3 日正式版，2D 魂系動作 Roguelite，最多 3 人線上合作，特別好評 90%（416 則）；Steam 冬季特賣 -25%（NT$ 206，原價 NT$ 275，至 2027/1/4））。追蹤遊戲《不朽之樹》（Never Wither）元旦無新公告，正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式，無新公告。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Go Next! -40%（NT$ 166）、Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）、Windrose -10%（NT$ 439）、Rogue Blight -25%（NT$ 206）均持續中；Blood of Rome、TROLLHEIM: GNOMES、Subnautica 2 目前無折扣。《Windblown》1.0 正式版（2027 年 3 月 4 日）倒數 62 天，Steam 冬季特賣 -30%（NT$ 307，原價 NT$ 439）把握最後機會。"
    },
    {
      date: "2026-12-31",
      gameId: "",
      title: "2026 年最後一天：各追蹤遊戲及新品推薦無新公告；Steam 冬季特賣各折扣持續至 2027/1/4；《Windblown》1.0 倒數 63 天（2027/3/4）",
      body: "2026 年最後一天（12/31）各追蹤與新品推薦遊戲均無新公告——《不朽之樹》（Never Wither）正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Go Next! -40%（NT$ 166）、Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）、Windrose -10%（NT$ 439）均持續中；Blood of Rome、TROLLHEIM: GNOMES、Subnautica 2 目前無折扣。《Windblown》1.0 正式版（2027 年 3 月 4 日）倒數 63 天，Steam 冬季特賣 -30%（NT$ 307，原價 NT$ 439）把握最後機會。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-30",
      gameId: "",
      title: "新品推薦新增《Windrose》（風啟之旅）加入多人生存推薦；追蹤遊戲《不朽之樹》《Guildrun》均無新公告；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "【新品推薦更新】：新增《Windrose》（風啟之旅，Windrose Crew／Pocketpair，2026 年 4 月 14 日搶先體驗上線），海盜 PvE 生存冒險 — 建造、製作、海陸雙線探索；最多 8 人線上合作，亦支援完整單人；上線迄今 Steam 整體特別好評 87%（50,000+ 則），Kotaku/Polygon/DualShockers 等多家媒體好評；上線一個月突破 150 萬份銷量；現 Steam 冬季特賣 -10%（NT$ 439，原價 NT$ 488，至 2027/1/4）。追蹤遊戲《不朽之樹》（Never Wither）正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式，均無新公告。Steam 冬季特賣各折扣（Go Next! -40% NT$ 166、Windblown -30% NT$ 307、Chained Beasts -35% NT$ 245、ASTERIS -30% NT$ 243、Sephiria -25% NT$ 257、Valheim -20% NT$ 518、Enshrouded -20% NT$ 623、Stormforge -20% NT$ 278、Windrose -10% NT$ 439）持續至 2027 年 1 月 4 日。"
    },
    {
      date: "2026-12-29",
      gameId: "chainedbeasts",
      title: "《Chained Beasts》「Machinatrix's Workshop」12/15 正式上線確認；追蹤遊戲及其他新品推薦無新公告；Steam 冬季特賣持續至 2027/1/4",
      body: "確認《Chained Beasts》兩波重大內容更新均已正式上線：「Blood & Ink Update」（11/26）帶來刺青（Tattoo）元遊戲進展系統——24 個刺青、14 個新技能、7 個新競技場佈局；「Machinatrix's Workshop」（12/15）新增備選第三幕、全新大 Boss、2 名新小 Boss、5 種新敵人、3 件新武器、7 個新陷阱及 20 個新詛咒難度，1.2.0 Hotfix（12/16）修復多人模式外科手術 UI 顯示問題；好友對戰 PvP 目標 2027 年 Q1。追蹤遊戲《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。Steam 冬季特賣各折扣（Go Next! -40% NT$ 166、Windblown -30% NT$ 307、Chained Beasts -35% NT$ 245、ASTERIS -30% NT$ 243、Sephiria -25% NT$ 257、Valheim -20% NT$ 518、Enshrouded -20% NT$ 623、Stormforge -20% NT$ 278）持續至 2027 年 1 月 4 日。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-28",
      gameId: "",
      title: "追蹤遊戲及新品推薦無新公告；《Chained Beasts》v1.1 截至今日仍未正式上線；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "各追蹤與新品推薦遊戲今日（12/28）均無新公告——《不朽之樹》（Never Wither）正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/28）仍未正式上線；Steam 整體評論持續累積（特別好評 86%）。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Go Next! -40%（NT$ 166）、Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）均持續中。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-27",
      gameId: "",
      title: "新品推薦換入《Go Next!》（多人RogueLike），移出《Forsworn》；Steam 冬季特賣折扣持續至 2027/1/4；《Chained Beasts》v1.1 截至今日仍未上線；追蹤遊戲無新公告",
      body: "「新品推薦」多人RogueLike 更新：換入《Go Next!》（Mixidev，2026/11/9 正式版，動作 Roguelite Bullet Heaven，玩家以跑酷技巧穿越怪物浪潮、武器自動射擊，1~4 人線上合作，特別好評 89%，545 則；Steam 冬季特賣 -40% NT$ 166，原價 NT$ 278，至 2027/1/4）；移出《Forsworn》（讓位給 2026 年 11 月同類新作）。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）均持續中。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）截至今日（12/27）仍未正式上線，Steam 整體評論已增至 1,772 則（特別好評 86%，近 30 天 88%）。《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。"
    },
    {
      date: "2026-12-26",
      gameId: "",
      title: "Boxing Day 各追蹤遊戲及新品推薦無新公告；《Chained Beasts》v1.1 截至今日仍未正式上線；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "Boxing Day（12/26）各追蹤與新品推薦遊戲均無新公告——《不朽之樹》（Never Wither）正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/26）仍未正式上線；好友對戰 PvP 目標 2027 年 Q1。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Forsworn -30%（NT$ 224）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）均持續中。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-25",
      gameId: "",
      title: "聖誕節各遊戲無新公告；《Chained Beasts》v1.1 截至今日仍未正式上線；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "聖誕節（12/25）各追蹤與新品推薦遊戲均無新公告——《不朽之樹》（Never Wither）正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/25，聖誕節）仍尚未正式上線；好友對戰 PvP 目標 2027 年 Q1。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Forsworn -30%（NT$ 224）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）均持續中。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-24",
      gameId: "",
      title: "追蹤遊戲《不朽之樹》《Guildrun》聖誕前夕無新公告；《Chained Beasts》v1.1 截至今日仍未上線；Steam 冬季特賣各折扣持續至 2027/1/4",
      body: "追蹤遊戲《不朽之樹》（Never Wither）與《Guildrun》聖誕前夕（12/24）均無新公告——《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年，Demo 維持純維護模式。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）截至今日（12/24）仍未正式上線（計畫 2026 年 12 月推出）；Steam 整體評論已增至 1,755 則（特別好評 86%，近 30 天 92%（485 則））；Steam 冬季特賣 -35% 折扣（NT$ 245，原價 NT$ 377）持續至 2027/1/4。Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Windblown -30%（NT$ 307）、ASTERIS -30%（NT$ 243）、Forsworn -30%（NT$ 224）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）均持續中；Blood of Rome 與 TROLLHEIM: GNOMES 折扣已於先前截止，現回復原價。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-23",
      gameId: "",
      title: "《Blood of Rome》首發 -10% 折扣截止，回原價 NT$ 198；Steam 冬季特賣各折扣持續至 2027/1/4；追蹤遊戲無新公告",
      body: "《Blood of Rome》Steam 台灣區首發 -10% 折扣（NT$ 178，原價 NT$ 198）今日（12/23）正式截止，遊戲回復原價 NT$ 198（無折扣）；遊戲整體評論持續累積（特別好評 92%）。Steam 冬季特賣（至 2027/1/4）各折扣持續：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Forsworn -30%（NT$ 224）、Stormforge -20%（NT$ 278）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Sephiria -25%（NT$ 257）均持續至 2027/1/4。追蹤遊戲《不朽之樹》《Guildrun》均無新公告（《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年）。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-22",
      gameId: "",
      title: "《TROLLHEIM: GNOMES》首發 -20% 折扣截止（12/22），回原價 NT$ 438；《Blood of Rome》-10% 折扣意外延續；Steam 冬季特賣各折扣仍持續至 2027/1/4；追蹤遊戲無新公告",
      body: "《TROLLHEIM: GNOMES》Steam 台灣區首發 -20% 折扣（NT$ 350，原價 NT$ 438）今日（12/22）正式截止，遊戲已回復原價 NT$ 438（無折扣）；遊戲整體評論持續累積（特別好評 87%）。《Blood of Rome》Steam 台灣區 -10% 首發折扣（NT$ 178，原價 NT$ 198）今日（12/22）仍意外延續中（Steam API 確認），原公告截止日為 12/22，但折扣仍有效。Steam 冬季特賣（至 2027/1/4）各折扣持續：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Forsworn -30%（NT$ 224）、Stormforge -20%（NT$ 278）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Sephiria -25%（NT$ 257）均持續至 2027/1/4。追蹤遊戲《不朽之樹》《Guildrun》均無新公告（《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年）。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-21",
      gameId: "",
      title: "Steam 冬季特賣持續（至 2027/1/4）；《TROLLHEIM: GNOMES》首發折扣仍在進行（NT$ 350 / -20%）；《Chained Beasts》v1.1 截至今日仍未正式上線；追蹤遊戲無新公告",
      body: "Steam 冬季特賣各折扣持續至 2027 年 1 月 4 日：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、ASTERIS -30%（NT$ 243）、Forsworn -30%（NT$ 224）、Stormforge -20%（NT$ 278）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Sephiria -25%（NT$ 257）均持續中。《TROLLHEIM: GNOMES》首發折扣（-20%，NT$ 350）截至今日（12/21）仍在進行中（原公告截止日為 12/21，Steam API 確認折扣延續）；Steam 整體評論已增至 684 則（特別好評 87%）。《Blood of Rome》-10% 首發折扣（NT$ 178）預計明日（12/22）到期，有意購入的玩家請把握最後機會；Steam 整體評論已增至 625 則（特別好評 92%）。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）截至今日（12/21）仍未正式上線，計畫 2026 年 12 月推出仍待確認；Steam 整體評論已增至 1,741 則（特別好評 86%，近 30 天 93%）。《不朽之樹》《Guildrun》均無新公告（《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年）。本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-20",
      gameId: "",
      title: "新品推薦新增《Blood of Rome》（多人RogueLike，特別好評 92%），換出《Far Far West》；《TROLLHEIM: GNOMES》-20% 首發折扣明日（12/21）到期；追蹤遊戲無新公告",
      body: "「新品推薦」多人RogueLike 更新：移出《Far Far West》（EA 自 2026 年 4 月起，整體壓倒性好評 96%，讓位給更新發布的同類新作），換入《Blood of Rome》（Pixelatus，2026 年 12 月 8 日正式上市，古羅馬生存浪潮合作 Roguelite，支援線上合作，Steam 特別好評 92%（601 則）；現 -10% 首發折扣 NT$ 178（原價 NT$ 198），截止 2026 年 12 月 22 日）。《TROLLHEIM: GNOMES》Steam 台灣區 -20% 首發折扣（NT$ 350，原價 NT$ 438）明日（2026 年 12 月 21 日）正式到期，有意購入的玩家請把握最後機會；遊戲 Steam 評論自上線以來已累積至約 540 則（好評率維持特別好評 86%）。追蹤遊戲《不朽之樹》《Guildrun》均無新公告（《不朽之樹》正式上市日期仍為 TBA；《Guildrun》完整版目標 2027 年上半年）；Steam 冬季特賣各折扣（Chained Beasts -35%、Windblown -30%、Sephiria -25%、Valheim -20%、Enshrouded -20%、Stormforge -20%、Forsworn -30%、ASTERIS -30%）持續至 2027 年 1 月 4 日。"
    },
    {
      date: "2026-12-19",
      gameId: "neverwither",
      title: "《不朽之樹》Name Me Round 2 官方結果確認：Creature B 命名「Frostveil（Nevéu）」；新品推薦新增《ASTERIS》（多人RogueLike），換出《GRAVHOUNDS》；Steam 冬季特賣持續至 2027/1/4",
      body: "【《不朽之樹》Name Me Round 2 官方結果確認（12/19 查證）】：官方 Steam 公告（12/9）正式公布兩項最終命名——Creature A 命名為「橡靈（Oakling，西語：Roblín）」由玩家 Deiris 提名；Creature B（雪域中調製香料與粉末的白狐祭司型伙伴）命名為「Frostveil（葡萄牙語：Nevéu）」由玩家 Enkindler 提名；3 天公示期（12/9~12/11）已結束，兩項命名正式載入遊戲圖鑑；遊戲 Demo 關閉，正式上市日期仍為 TBA。【新品推薦更新】：新增《ASTERIS》（ARCENCIEL，2026/11/5 正式版，1~4 人線上合作動作 Roguelite RPG，特別好評 91%，136 則，冬季特賣 -30% NT$ 243 至 2027/1/4）；依類型輪替移出《GRAVHOUNDS》（新品 ASTERIS 同為多人 Roguelite 且上市後評價相近或更高）。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年上半年），無新公告。《Chained Beasts》v1.1 仍計畫 2026 年 12 月推出，截至今日（12/19）仍尚未正式上線；好友對戰 PvP 目標 2027 Q1。Steam 冬季特賣各折扣（至 2027/1/4）：Windblown -30%（NT$ 307）、Chained Beasts -35%（NT$ 245）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）、Forsworn -30%（NT$ 224）、Far Far West -20%（NT$ 286）均持續中；TROLLHEIM: GNOMES -20%（NT$ 350，至 12/21）。"
    },
    {
      date: "2026-12-18",
      gameId: "",
      title: "Steam 冬季特賣（12/17~1/4/2027）開跑：Chained Beasts -35%（NT$ 245）、GRAVHOUNDS -25%（NT$ 261）、Sephiria -25%（NT$ 257）、Valheim -20%（NT$ 518）、Enshrouded -20%（NT$ 623）、Stormforge -20%（NT$ 278）、Forsworn -30%（NT$ 224）等多款推薦遊戲大幅折扣；《Chained Beasts》v1.1 截至今日仍未正式上線；《不朽之樹》Creature B 命名結果仍未公告",
      body: "Steam 冬季特賣 2026 已於台灣時間 12 月 18 日起全面開展（至 2027 年 1 月 4 日），新品推薦中多款遊戲同步加入折扣：《Chained Beasts》-35%（NT$ 245，原價 NT$ 377，至 1/4）；《GRAVHOUNDS》-25%（NT$ 261，原價 NT$ 349，至 1/4）；《Sephiria》-25%（NT$ 257，原價 NT$ 343，至 1/4）；《Valheim》-20%（NT$ 518，原價 NT$ 648，至 1/4）；《迷霧封境 Enshrouded》-20%（NT$ 623，原價 NT$ 779，至 1/4）；《Stormforge》-20%（NT$ 278，原價 NT$ 348，至 1/4）；《Forsworn》-30%（NT$ 224，原價 NT$ 320，至 1/4）；《Windblown》繼續 -30%（NT$ 307，原價 NT$ 439，至 1/4）；《Far Far West》繼續 -20%（NT$ 286，原價 NT$ 358）；《TROLLHEIM: GNOMES》首發 -20%（NT$ 350，原價 NT$ 438，至 12/21）不受 Winter Sale 另外調整。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）截至今日（12/18）仍未正式上線，仍計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認）；好友對戰 PvP 模式目標 2027 年 Q1。《不朽之樹》「Name Me Round 2」Creature B 命名結果截至今日（12/18）仍未由官方公告（@PlayNeverWither）；遊戲 Demo 關閉，正式上市日期仍為 TBA。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年上半年），無新公告。"
    },
    {
      date: "2026-12-17",
      gameId: "subnautica2",
      title: "《深海迷航 2》12/10 Hotfix 2 修復存檔與操控問題；《Windblown》-30%（NT$ 307）折扣今日（12/17）為官方截止日；《Chained Beasts》v1.1 截至今日仍未正式上線；《不朽之樹》Creature B 命名結果截至今日仍未公告",
      body: "《深海迷航 2》（Subnautica 2）於 2026 年 12 月 10 日推送 Hotfix 2：修復 Tar Graphene 材料圖示顯示白色方塊問題；修復折疊底盤（Folded Chassis）接連後部署無法使用的 Bug；修復建造工具 Q 鍵切換至拆除模式（含 AZERTY 鍵盤問題）；修復部分玩家因存檔檔案過大而無法讀取存檔的問題；部分修復多人遊戲加入失敗問題（底盤 ping 重複或存檔未使用資料殘留）。《Windblown》Steam 台灣區 -30% 折扣（NT$ 307，原價 NT$ 439）今日（12/17）為官方公告截止日，建議欲購入的玩家今日確認；遊戲 1.0 預定 2027 年 3 月 4 日上市。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/17）仍尚未正式上線；好友對戰 PvP 模式目標 2027 年 Q1。《不朽之樹》（Never Wither）「Name Me Round 2」Creature B 命名結果截至今日（12/17）仍未官方公告（@PlayNeverWither）；遊戲 Demo 目前關閉，正式上市日期仍為 TBA。《Guildrun》完整版仍目標 2027 年上半年，Demo 維持純維護模式，無新公告。各遊戲 Steam 台灣區定價：Far Far West -20%（NT$ 286）、TROLLHEIM: GNOMES -20%（NT$ 350，至 12/21）仍進行中；本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-16",
      gameId: "windblown",
      title: "《Windblown》-30%（NT$ 307）折扣明日（12/17）截止；《不朽之樹》Creature B 命名結果仍未公告；《Chained Beasts》v1.1 仍計畫 12 月上線（截至今日仍未正式上線）",
      body: "《Windblown》Steam 台灣區 -30% 折扣（NT$ 307，原價 NT$ 439）明日（12 月 17 日）截止，欲購入的玩家請把握最後機會；遊戲 1.0 上市日期確定 2027 年 3 月 4 日（The Game Awards 12/11 公布）。《不朽之樹》（Never Wither）「Name Me Round 2」Creature B 命名結果截至今日（12/16）仍未官方公告（@PlayNeverWither）；遊戲 Demo 關閉，正式上市日期仍為 TBA。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/16）仍尚未正式上線。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年上半年），無新公告。各遊戲 Steam 台灣區定價：Windblown -30%（NT$ 307，至 12/17）、TROLLHEIM: GNOMES -20%（NT$ 350，至 12/21）、Far Far West -20%（NT$ 286）仍進行中；本次搜尋未查到符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦（《Blind Descent》12/2 EA 上線後目前仍無 Steam 評論）。"
    },
    {
      date: "2026-12-15",
      gameId: "",
      title: "《Windblown》-30%（NT$ 307）折扣截止日 12/17 即將到來；《Chained Beasts》v1.1 截至 12/15 仍未上線；各遊戲定價無新變化",
      body: "《Windblown》Steam 台灣區 -30% 折扣（NT$ 307，原價 NT$ 439）截止日 2026 年 12 月 17 日即將到來，建議欲購入的玩家把握時機；遊戲 1.0 上市日期確定 2027 年 3 月 4 日（The Game Awards 12/11 公布）。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）截至今日（12/15）仍尚未正式上線，預計 2026 年 12 月推出（無具體日期）；好友對戰 PvP 模式仍目標 2027 年 Q1。《不朽之樹》「Name Me Round 2」Creature B 命名結果截至今日（12/15）仍未官方公告；遊戲 Demo 關閉，正式上市日期仍為 TBA。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年上半年），無新公告。各遊戲 Steam 台灣區定價無其他新折扣（TROLLHEIM: GNOMES -20% NT$ 350 至 12/21、Far Far West -20% NT$ 286 仍進行中）；本次查無符合特別好評門檻的全新多人 Roguelike 或生存遊戲可加入新品推薦。"
    },
    {
      date: "2026-12-14",
      gameId: "windblown",
      title: "《Windblown》1.0 確定 2027/3/4 上市（The Game Awards 12/11 公布）；新品推薦換入《Windblown》，移出《殺戮尖塔 2》《Windrose》；《Chained Beasts》v1.1 仍計畫 12 月推出（尚未正式上線）；Windblown -30%（NT$ 307）至 12/17",
      body: "《Windblown》（Motion Twin《Dead Cells》原班人馬）於 2026 年 12 月 11 日 The Game Awards 正式公布 1.0 上市日期：2027 年 3 月 4 日，並揭露最終 Boss 與最終生態區預告影片；EA 存檔將完整沿用至 1.0；Steam 台灣區目前展開 -30% 折扣（NT$ 307，原價 NT$ 439），截止至 12 月 17 日。「新品推薦」多人RogueLike 據此換入《Windblown》（特別好評 92%，5,000+ 則），移出《殺戮尖塔 2》（EA 逾 9 個月，讓位新作）；同步移出《Windrose》（EA 逾 8 個月，整理清單至目標範圍 10 款以內）。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/14）尚未正式上線；好友對戰 PvP 模式目標 2027 年 Q1。《不朽之樹》「Name Me Round 2」Creature B 命名結果截至今日仍未官方公告；遊戲 Demo 關閉，正式上市日期仍為 TBA。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年上半年），無新公告。各遊戲 Steam 台灣區定價：Windblown -30%（NT$ 307，至 12/17）、Far Far West -20%（NT$ 286）、TROLLHEIM: GNOMES -20%（NT$ 350，至 12/21）、Windrose -10%（NT$ 439）仍進行中。"
    },
    {
      date: "2026-12-13",
      gameId: "chainedbeasts",
      title: "《Chained Beasts》Black Friday -35% 折扣結束，回復原價 NT$ 377；《Guildrun》1.0 確認 2027 年上半年；新品推薦新增《Forsworn》（多人RogueLike），換出《The Spell Brigade》",
      body: "《Chained Beasts》Steam 台灣區 Black Friday -35% 特賣（NT$ 245，原價 NT$ 377）今日確認已截止，回復原價 NT$ 377；v1.1 更新（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（尚無具體日期）；好友對戰 PvP 模式仍目標 2027 年 Q1。《Guildrun》開發商 Leyline 於 2026/11/25 在官方 X 帳號確認正式版（1.0）目標 2027 年上半年推出；封閉 Beta 測試「coming soon™」，細節將優先在官方 Discord 公布；Demo 維持純維護模式。「新品推薦」多人RogueLike 更新：移出《The Spell Brigade》（2026 年 4 月 1.0，累計逾 7.5 個月），換入《Forsworn》（Resummon Studios，2026/9/10 正式上市，1~4 人線上合作回合制戰術 Roguelite，Very Positive 92%（518 則，近 30 天 97%），NT$ 320）。《不朽之樹》「Name Me Round 2」Creature B 命名結果截至今日仍未官方公告；遊戲 Demo 關閉，正式上市日期仍為 TBA。《深海迷航 2》Tar Trek Twitch Drops 活動今日（12/12 PST）正式截止。各遊戲 Steam 台灣區定價：Windrose -10%（NT$ 439）、Far Far West -20%（NT$ 286）、TROLLHEIM: GNOMES -20%（NT$ 350，至 12 月 21 日）仍進行中。"
    },
    {
      date: "2026-12-12",
      gameId: "neverwither",
      title: "《不朽之樹》Name Me Round 2 結果：Creature A 疑命名為「橡靈（Oakling）」，Creature B 待公告；《Chained Beasts》v1.1 仍未在 12/12 前上線；各遊戲折扣無新變化",
      body: "《不朽之樹》（Never Wither）「Name Me Round 2」生物命名公示期（12/9~12/11）已結束：依社群消息，Creature A（由森林種子形成的自然精靈、頭頂半個橡果殼，受威脅時化為參天巨樹）的最終命名為「橡靈（Oakling，西語 Roblín）」，由玩家 Deiris 提名；Creature B 的命名結果截至今日（12/12）官方 @PlayNeverWither 尚未正式公告，敬請持續關注；遊戲 Demo 目前關閉；正式上市日期仍為 TBA。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/12）尚未正式上線；Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）今日確認仍在進行中。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。各遊戲 Steam 台灣區折扣無新變化：Windrose -10%（NT$ 439）、Far Far West -20%（NT$ 286）、TROLLHEIM: GNOMES -20%（NT$ 350）、Chained Beasts -35%（NT$ 245）均仍進行中；《Windblown》-30%（NT$ 307）截止日 12/17 即將到來。本次搜尋未查到符合特別好評門檻的全新合作 Roguelite 或多人生存新作（《Blind Descent》12/2 EA 上線後目前僅 72% 普通好評，不符門檻）。"
    },
    {
      date: "2026-12-10",
      gameId: "neverwither",
      title: "《不朽之樹》Name Me Round 2 結果預計今日起公布（官方仍未公告）；《Windblown》展開 -30%（NT$ 307）折扣至 12/17；《Chained Beasts》v1.1 仍計畫 12 月推出；新品推薦新增《TROLLHEIM: GNOMES》（多人生存），移出《Tears of Metal》《Shift at Midnight》",
      body: "《不朽之樹》（Never Wither）「Name Me Round 2」投票已於 UTC 12/8 截止，官方表示結果預計 12/9~12/12 公布；截至今日（12/10）官方 @PlayNeverWither 尚未正式公告最終命名，敬請持續關注；正式上市日期仍為 TBA。《Windblown》（Motion Twin）Steam 台灣區今日確認 -30% 折扣（NT$ 307，原價 NT$ 439），截止至 12 月 17 日；遊戲仍為 Early Access（最後一次 EA 大型更新「0.9999999」已於 10/24 推出），Steam 頁面顯示「1.0 is the next step!」但確切日期仍待公布；整體好評率 92%（5,015 則，特別好評），近 30 天 93%（83 則）。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日尚未正式上線；整體評論已成長至 1,678 則（86% 特別好評，近 30 天 93%）；Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）仍在進行中。「新品推薦」更新：新增《TROLLHEIM: GNOMES》（多人生存，Nordic 民俗 PvE 生存製作，1~8 人，2026/12/7 搶先體驗，88% 特別好評 211 則，現 -20% 特賣 NT$ 350）；整理清單至目標範圍，移出《Tears of Metal》（89%，Jul EA，讓位給更新遊戲）與《Shift at Midnight》（94%，Jul 1.0，同為讓位新作），維持 10 款目標數量。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。Windrose -10%（NT$ 439）與 Far Far West -20%（NT$ 286）、Chained Beasts -35%（NT$ 245）折扣仍在進行中。"
    },
    {
      date: "2026-12-09",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》-20% 折扣截止，回復原價 NT$ 469；《不朽之樹》Name Me Round 2 結果預計今日起（12/9~12/12）公布（官方尚未正式公告）；《Chained Beasts》v1.1 仍計畫 12 月推出（無具體日期）",
      body: "《Tears of Metal》Steam 台灣區 -20% 折扣（NT$ 375，原價 NT$ 469）今日確認已截止，遊戲回復原價 NT$ 469；本次 -20%（NT$ 375）為台灣區歷史低價（首見於 2026-10-01 Steam 秋季特賣），截止日期稍早於預期。《不朽之樹》（Never Wither）第二輪「Name Me Round 2」生物命名活動社群投票已於 UTC 12/8 09:00 截止，官方表示結果預計 12/9~12/12 期間公布；截至今日（12/9）官方尚未正式公告最終命名結果，敬請關注 @PlayNeverWither 官方 X 帳號；正式上市日期仍為 TBA。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），截至今日（12/9）尚未正式上線，具體日期待後續公告；Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）今日 Steam API 確認仍在進行中。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。各其他追蹤遊戲及新品推薦均無新公告；Windrose -10%（NT$ 439）與 Far Far West -20%（NT$ 286）折扣仍在進行中。"
    },
    {
      date: "2026-12-08",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 今日正式關閉（12/8 台灣時間 11:00），Name Me Round 2 投票截止，結果預計 12/9~12 公布；《The Spell Brigade》-55% 折扣結束（回 NT$ 235）；《Far Far West》展開 -20% 折扣（NT$ 286）；新品推薦新增《殺戮尖塔 2》（多人RogueLike）",
      body: "《不朽之樹》（Never Wither）第二輪重開 Demo（UTC 12/1~12/8，台灣時間 12/1 11:00~12/8 11:00）今日正式關閉；同步進行的「Name Me Round 2」生物命名活動社群投票亦告截止，兩種全新夥伴生物的投票結果預計 12/9~12/12 期間公布，入選命名玩家的名字將永久載入遊戲圖鑑；正式上市日期仍為 TBA。《The Spell Brigade》Steam 台灣區 -55% 特賣（NT$ 105）今日確認已截止，回復原價 NT$ 235（無折扣）。《Far Far West》Steam 台灣區今日展開 -20% 折扣（NT$ 286，原價 NT$ 358），為目前台灣區史低；截止日期待確認。「新品推薦」多人RogueLike 新增《殺戮尖塔 2》（Slay the Spire 2，Mega Crit 開發）：卡牌 Roguelike 神作正統續作，2026 年 3 月 5 日搶先體驗上線後首日吸引 573,000 人同時在線（Roguelike 史上最高峰值），支援 1~4 人線上合作；英語評論特別好評 93%（85,750 則，近 30 天 89%），EA 期間持續更新，售價 NT$ 499（EA 結束後將漲價）。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。各遊戲 Steam 台灣區定價除《Far Far West》新 -20% 折扣外均無其他新折扣。"
    },
    {
      date: "2026-12-07",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 明日（12/8）關閉，Name Me Round 2 投票今日截止，結果預計 12/9~12 公布；《深海迷航 2》Tar Trek Hotfix 1（12/3）修復存檔 Bug；《Windrose》新 -10% 折扣（NT$ 439）",
      body: "《不朽之樹》（Never Wither）第二輪重開 Demo（UTC 12/1~12/8，台灣時間 12/1 11:00~12/8 11:00）明日正式關閉；同步進行的「Name Me Round 2」生物命名活動社群投票今日截止，兩種全新夥伴生物的投票結果預計 12/9~12/12 期間公布，入選命名玩家的名字將永久載入遊戲圖鑑；正式上市日期仍為 TBA。《深海迷航 2》（Subnautica 2）Early Access Tar Trek Hotfix 1 已於 12 月 3 日正式推送：修復部分玩家在 Tar Trek 更新後讀取舊存檔卡在載入畫面（Dash 冷卻狀態殘留引起）的 Bug、修復多人模式中非主機玩家莫名掉血問題，以及 Marrowbreach 拖拽攻擊判定修正；若使用 Mod 玩家建議更新前暫時移除 Mod。《Windrose》Steam 台灣區今日展開 -10% 折扣（NT$ 439，原價 NT$ 488），與 2026 年 4 月首發折扣持平（史低 NT$ 439，-10%），截止日期待確認；Ashlands 火山更新仍為 2026~2027 冬季窗口。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（尚無具體日期）；Black Friday -35% 折扣（NT$ 245）仍在進行中。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。各其他遊戲 Steam 台灣區定價無其他新折扣（除既有的《Tears of Metal》-20%、《The Spell Brigade》-55% 折扣仍進行中外）。"
    },
    {
      date: "2026-12-06",
      gameId: "subnautica2",
      title: "《深海迷航 2》Tar Trek 存檔 Bug + Hotfix 0.2.0.1（12/3 預定）；Krafton vs. Unknown Worlds 法律糾紛和解（CEO Ted Gill 離職）；《Windblown》-30%（NT$ 307）至 12/17；《不朽之樹》Demo 至 12/8；《Chained Beasts》v1.1 仍計畫 12 月推出",
      body: "《深海迷航 2》（Subnautica 2）EA 2.0「Tar Trek」更新（12/1 上線）後爆出存檔 Bug：v0.1.2.3 或更早版本的存檔在讀取時可能卡在載入畫面（Dash 冷卻狀態殘留）；Unknown Worlds 於 12/1 確認問題並發布臨時解決方案（建議受影響玩家備份存檔），Hotfix 0.2.0.1 預定 12/3 推出修復。另，Krafton 與 Unknown Worlds 共同創辦人 Charlie Cleveland、Max McGuire、Ted Gill 的法律糾紛已正式和解：Krafton 撤銷所有未決法律程序，CEO Ted Gill 作為和解條件退出 Unknown Worlds，遊戲開發持續推進。《Windblown》（Motion Twin《Dead Cells》原班人馬）Steam 目前展開 -30% 折扣（NT$ 307，原價 NT$ 439），截止日 12 月 17 日；遊戲仍在 Early Access（最後一次 EA 大型更新「0.9999999」已於 10/24 推出），Steam 頁面顯示「1.0 is the next step!」但確切日期仍待公布；整體好評率維持特別好評 92%（5,000+ 則）。《不朽之樹》（Never Wither）Demo 目前仍免費開放中（至台灣時間 12 月 8 日上午 11:00），支援多人連線合作；正式上市日期仍為 TBA。《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（Featherweight Games 官方路線圖確認），尚無確切日期；Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）仍在進行中，截止日待確認。《Stormforge》11/20 推出 DLSS 修復更新（含 33 項改善），Steam 評論成長至 311 則（特別好評 87%）。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。各遊戲 Steam 台灣區定價無其他新折扣（除 Chained Beasts -35%、Tears of Metal -20%、The Spell Brigade -55%、Windblown -30% 仍進行中外）。"
    },
    {
      date: "2026-12-05",
      gameId: "",
      title: "「新品推薦」新增《Far Far West》（多人RogueLike，壓倒性好評 96%，23,747 則）；《不朽之樹》Demo 至 12/8；《Stormforge》評論成長至 311 則（87%）；三款折扣持續（《Chained Beasts》-35%、《Tears of Metal》-20%、《The Spell Brigade》-55%）",
      body: "「新品推薦」多人RogueLike 新增《Far Far West》（Evil Raptor 開發，Fireshine Games 發行）：1~4 人機器牛仔合作射擊 Roguelite，2026 年 4 月 28 日搶先體驗上線後累積逾 23,747 則英語評論、壓倒性好評 96%（近 30 天 99%），是 2026 年合作 Roguelite 類中口碑最突出的新作之一；Steam 台灣區現售 NT$ 358，EA 計畫約 12 個月。《不朽之樹》（Never Wither）Demo 目前仍免費開放中（至台灣時間 12 月 8 日上午 11:00），支援多人連線合作；正式上市日期仍為 TBA。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。《Stormforge》Steam 評論成長至 311 則，好評率升至 87%（特別好評）。《Chained Beasts》Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）仍在進行中，v1.1（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出（尚無具體日期）；《Tears of Metal》-20% 折扣（NT$ 375，原價 NT$ 469）仍在進行中；《The Spell Brigade》-55% 折扣（NT$ 105，原價 NT$ 235）仍在進行中。各遊戲 Steam 台灣區定價無其他新折扣進行中。"
    },
    {
      date: "2026-12-04",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 持續開放至 12/8；《Windblown》1.0 消息即將公布（11/27 Steam 公告）；《Chained Beasts》Black Friday -35%（NT$ 245）、《Tears of Metal》-20%（NT$ 375）與《The Spell Brigade》-55%（NT$ 105）折扣持續",
      body: "《不朽之樹》（Never Wither）Demo 目前仍免費開放中（至台灣時間 12 月 8 日上午 11:00），支援多人連線合作，配合 INDIE Live Expo；正式上市日期仍為 TBA。《Windblown》（Motion Twin）11 月 27 日 Steam 公告確認 EA 存檔將完整沿用至 1.0（「每一個解鎖、每一次升級都跟你走」），並表示「1.0 消息即將公布（More news on 1.0 soon 👀）」；目前仍為 Early Access 狀態，Steam 整體好評 92%（5,007 則，特別好評，近 30 天 95%），售價仍 NT$ 439（無折扣）。《Chained Beasts》Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）今日經 Steam API 確認仍在進行中，v1.1（新競技場、新 Boss、新武器、新敵人）仍計畫 2026 年 12 月推出（無具體日期）。《Tears of Metal》-20% 折扣（NT$ 375，原價 NT$ 469）仍在進行中。《The Spell Brigade》-55% 折扣（NT$ 105，原價 NT$ 235）仍在進行中。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），無新公告。各遊戲 Steam 台灣區定價無其他新折扣進行中。"
    },
    {
      date: "2026-12-03",
      gameId: "subnautica2",
      title: "《深海迷航 2》EA 2.0「Tar Trek」12/1 正式上線：Tar Delta 新恐怖區域、FROG 底盤、Round Room；《不朽之樹》Demo 至 12/8；《Chained Beasts》Black Friday -35%（NT$ 245）仍進行中；新品推薦換入《The Spell Brigade》",
      body: "《深海迷航 2》（Subnautica 2）EA 2.0「Tar Trek」更新已於台灣時間 2026 年 12 月 2 日凌晨（PST 12/1 08:00）正式上線（PC/Xbox Series X|S）：全新「Tar Delta」區域（大下顎農場、家園廢墟、焦油平原、焦油深溝、收藏區共五大生態區），系列史上最恐怖的區域之一；Tadpole 載具升級「FROG 底盤（Seafrog Chassis）」可行走、跳躍與攀爬；新建造組件含圓形房間（Round Room）、資源破碎機、放射熱能發電機等；Collector Leviathan 行為機制更新；另新增官方波蘭語與土耳其語翻譯。《不朽之樹》（Never Wither）Demo 目前仍免費開放中（至 12/8 台灣時間 11:00），支援多人連線合作；正式上市日期仍為 TBA。《Chained Beasts》Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）仍進行中，截止日待確認；v1.1（新競技場、新 Boss、新武器）仍計畫 2026 年 12 月推出（無具體日期）。《Tears of Metal》-20% 折扣（NT$ 375，原價 NT$ 469）仍進行中。「新品推薦」多人RogueLike 更新：移出《Windblown》（EA 逾兩年，1.0 TBA），換入《The Spell Brigade》（Bolt Blaster Games，1~4 人合作子彈地獄 Roguelite，2026/4/29 1.0 正式版，Steam 特別好評 14,000+ 則，台灣區現 -55% 特賣 NT$ 105）。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年）。"
    },
    {
      date: "2026-12-02",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》展開 -20% 折扣（NT$ 375，原價 NT$ 469）；《不朽之樹》Demo 持續開放至 12/8；《Chained Beasts》Black Friday -35%（NT$ 245）仍進行中",
      body: "《Tears of Metal》Steam 台灣區今日（12/2）展開 -20% 折扣（NT$ 375，原價 NT$ 469），與 2026 年 10 月歷史低點相同（-20%，NT$ 375）；截止日期待確認（可能為 Steam 冬季特賣序曲）。《不朽之樹》（Never Wither）Demo 目前仍持續免費開放中（12/1 至 12/8，配合 INDIE Live Expo），支援多人連線合作（翠綠谷 Verdant Valley，19 種生物，4 名 Boss）；正式上市日期仍為 TBA。《Chained Beasts》Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）經 Steam API 確認仍在進行中，截止日期待確認；v1.1 更新（新競技場、新 Boss、新武器、新敵人）計畫 2026 年 12 月推出，尚無確切日期。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年）；《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期）；《Windblown》1.0 時程仍為 TBA，Motion Twin 官方尚未宣布確切日期；各其他遊戲 Steam 台灣區定價無其他折扣進行中。"
    },
    {
      date: "2026-12-01",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 今日（12/1）正式重新開放至 12/8，配合 INDIE Live Expo；《Chained Beasts》Black Friday -35%（NT$ 245）持續中；各遊戲 Steam 定價無其他折扣",
      body: "《不朽之樹》（Never Wither）Demo 已於台灣時間 2026 年 12 月 1 日上午 11:00（UTC 03:00）正式重新對外免費開放，開放至 12 月 8 日台灣時間 11:00（UTC 03:00）止；配合 INDIE Live Expo（12/1 UTC 09:00 播出）與 BGM Expo 展出；Demo 內容與 Steam Next Fest 版本相同（翠綠谷 Verdant Valley，19 種生物，4 名 Boss），支援多人連線合作；正式上市日期仍為 TBA。《Chained Beasts》Steam 台灣區 Black Friday -35% 折扣（NT$ 245，原價 NT$ 377）今日（12/1）經 Steam API 確認仍在進行中，截止日期待確認。《Guildrun》Demo 維持純維護模式（完整版目標 2027 年）；《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期）；《Windblown》1.0 時程仍為 TBA，Motion Twin 官方尚未宣布確切日期；各遊戲 Steam 台灣區定價無其他折扣進行中。"
    },
    {
      date: "2026-11-30",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 明日（12/1）重新開放至 12/8，配合 INDIE Live Expo；命名活動第二輪持續徵集；《Guildrun》Newsletter #2：Auto Battler RPG Fest 展示、新敵人揭露、Co-op 每週四內測；《Chained Beasts》Black Friday -35%（NT$ 245）仍進行中；《Stormforge》評論升至 293 則（86%）",
      body: "《不朽之樹》（Never Wither）Geo Seed Games 於 11 月 26 日確認參加 INDIE Live Expo（2026年12月1日 UTC 09:00 播出）與 BGM Expo，並同步宣布 Demo 將重新對外免費開放一週：UTC 2026年12月1日 03:00 至 12月8日 03:00（台灣時間約 12/1 11:00 至 12/8 11:00）；Demo 內容與 Steam Next Fest 版本相同（翠綠谷 Verdant Valley，19 種生物，4 名 Boss），支援多人連線合作；正式上市日期仍為 TBA。另，命名活動第二輪「Name Me Round 2」已於 11 月 17 日啟動，開放玩家為兩種全新夥伴生物命名（生物 A 為由森林種子形成的自然精靈、頭頂半個橡果殼，受威脅時化為參天巨樹）。《Guildrun》第二期 Guild Board 通訊（11/20）：Steam Auto Battler RPG Fest（至11/23）期間 Guildrun 參加展示；揭露完整版新敵人設計；Co-op 合作版本維持每週四進行 studio 內部試玩（Co-op Thursday）；Demo 累積超過 50 萬玩家跳入 Rift；正式版仍目標 2027 年、Demo 維持純維護模式。《Chained Beasts》Black Friday -35% 特賣（NT$ 245，原價 NT$ 377）仍進行中，確切截止日待確認；v1.1 更新（新競技場、新 Boss、新武器）仍預計 2026 年 12 月推出（無具體日期）。《Stormforge》Steam 評論成長至 293 則，好評率升至 86%（特別好評）。各遊戲 Steam 台灣區定價本次更新，除《Chained Beasts》Black Friday 折扣外均維持原價。"
    },
    {
      date: "2026-11-29",
      gameId: "chainedbeasts",
      title: "《Chained Beasts》Black Friday 特賣 -35%（NT$ 245，原價 NT$ 377）；《Windblown》Steam 頁確認「搶先體驗即將邁入尾聲，下一步就是 1.0」；追蹤遊戲及各新品推薦均無新公告",
      body: "《Chained Beasts》Steam 台灣區今日（11/29，Black Friday 週末）展開 -35% 特賣（NT$ 245，原價 NT$ 377），截止日期待確認；此折扣與 2026 年 10 月 15 日首發折扣相同，同為歷史低價 NT$ 245（-35%）。《Windblown》Steam 商店頁「關於遊戲」欄位確認：「在歷經 10 次更新後，搶先體驗即將邁入尾聲：下一步就是 1.0 正式版！你的遊戲存檔將完整繼承。」；仍為 Early Access 狀態，1.0 具體日期尚未公布；整體評論已成長至 10,000+ 則，好評率約 89%（特別好評），售價維持 NT$ 439（無折扣）。追蹤遊戲《不朽之樹》持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期）；《Chained Beasts》v1.1（新競技場、新 Boss、新武器）仍預計 2026 年 12 月推出（無具體日期）。各追蹤遊戲及其他新品推薦均無其他新公告；本次搜尋未查到符合特別好評門檻的全新合作 Roguelite 或生存新作。"
    },
    {
      date: "2026-11-28",
      gameId: "windblown",
      title: "《Windblown》Steam 頁確認 1.0「即將到來，更多消息很快公布」，仍在 Early Access；近 30 天評論升至 92%；追蹤遊戲及各新品推薦均無新公告，各遊戲 Steam 定價無折扣",
      body: "《Windblown》（Motion Twin）Steam 商店頁面確認：v0.9999999（2026 年 10 月 24 日）為最後一次 EA 大型更新，官方頁面現顯示「Next stop: 1.0, with more news very soon！」；1.0 正式版仍未上線，Steam 頁面仍標示 Early Access；整體評論維持特別好評 92%（5,003 則），近 30 天評論升至 92%（94 則，前次 88%、84 則）。追蹤遊戲《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。本次搜尋 11 月新品：1~4 人合作 Roguelite 卡牌《Forsaken Lands》（NT$ 148，17 則普通好評 70%）與第一人稱合作恐怖 Roguelite《UnderMire》（尚無 Steam 評論）均未達特別好評門檻，暫不列入新品推薦。《Subnautica 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期）；《Chained Beasts》v1.1（新競技場、新 Boss、新武器）仍預計 2026 年 12 月推出（無具體日期）。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-27",
      gameId: "stormforge",
      title: "《Stormforge》官方路線圖確認：2027 春季冰原峰脈生態區、2027 秋季目標 1.0 正式版；追蹤遊戲及各新品推薦均無新公告，各遊戲 Steam 定價無折扣",
      body: "《Stormforge》（Roboto Games）官方於 11 月 5 日（EA 上線前）在 Steam 發布路線圖，經 GameBrief 與 Massively OP（11/11）報導整理確認：2026 年 12 月推出修復補丁；2027 年春季新增「冰原峰脈（Ice Breaker Peaks）」生態區、德魯伊（Druid）職業（含寵物與農業系統）；2027 年夏季新增 NPC 任務給予者、更深技能樹、地圖分享、廢料站與新建造組件；2027 年秋季目標推出 1.0 正式版。追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期）；《Chained Beasts》v1.1（新競技場、新 Boss、新武器）仍預計 2026 年 12 月推出（無具體日期）；《Windblown》1.0 仍目標 2026 年（0.9999999 為最後一次 EA 大型更新，尚無具體日期）；《Windrose》Ashlands 更新仍為 2026～2027 冬季窗口。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-26",
      gameId: "guildrun",
      title: "《Guildrun》11/19 Steam 開發者貼文：透露 1.0 計畫（Act 3、新英雄、新 Build），正式版仍目標 2027 年；追蹤遊戲及各新品推薦均無新公告，各遊戲 Steam 定價無折扣",
      body: "Leyline 開發團隊於 11 月 19 日在 Steam 社群發布「Demo 心得與 1.0 規劃」貼文，分享試玩版反饋並透露完整版（1.0）開發方向：1.0 將在現有核心迴圈基礎上大幅擴充，新增 Act 3 完整章節、更多英雄選擇、全新 Build 路線，以及強化的隨機事件系統；正式版仍目標 2027 年上市，上市前規劃封閉 Beta 測試，Beta 細節將優先在官方 Discord 公布；Demo 維持純維護模式。追蹤遊戲《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）。新品推薦方面：《Subnautica 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期）；《Windblown》1.0 目標 2026 年仍無具體日期（v0.9999999 為最後一次 EA 大型更新）；《Chained Beasts》v1.1（新競技場、新 Boss、新武器）仍預計 2026 年 12 月推出（無具體日期）。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-25",
      gameId: "stormforge",
      title: "《Stormforge》首發歷史低價記錄 NT$ 295（-15%，11/10 首發折扣截止）；追蹤遊戲及各新品推薦均無新公告，各遊戲 Steam 定價無折扣",
      body: "《Stormforge》Steam 台灣區首發 -15% 折扣（NT$ 295，原價 NT$ 348）確認已截止，遊戲現回復原價 NT$ 348；首發折扣為目前 Steam 台灣區歷史低價（NT$ 295，-15%，2026-11-10）。EA 上線約兩週 Steam 評論 241+ 則、特別好評 84%，仍持續累積中。追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《Chained Beasts》v1.1 仍預計 2026 年 12 月推出（無具體日期）；《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（官方路線圖，無具體日期）；《Windblown》1.0 目標 2026 年仍無具體日期，1.0 時程可能延至 2027 年。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-24",
      gameId: "stormforge",
      title: "「新品推薦」新增《Stormforge》（多人生存）：D&D 世界觀魔法風暴合作生存，EA 兩週特別好評 84%，NT$ 348；追蹤遊戲及各新品推薦均無新公告，各遊戲 Steam 定價無折扣",
      body: "「新品推薦」多人生存類正式加入《Stormforge》（Roboto Games 開發）：D&D 與《風暴光》世界觀啟發的開放世界合作生存建造，最多 8 人組隊在程序生成的魔法世界中採集、建造並對抗週期性的「Stormwave（魔法風暴）」；EA 預計約一年，含 Modding 支援，存檔可延續至 1.0；2026 年 11 月 10 日搶先體驗上線，EA 兩週累積 241 則評論、特別好評 84%，Steam 台灣區現售 NT$ 348。追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《Chained Beasts》v1.1（新競技場、新 Boss、新武器、新敵人）仍預計 2026 年 12 月推出（無具體日期）；《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（Unknown Worlds 官方路線圖確認 December 2026，無具體日期）；《Windblown》仍維持 EA 狀態，Steam 頁面確認「尚在 Early Access」，1.0 目標 2026 年仍無具體日期（v0.9999999 為最後一次 EA 大型更新）；《Windrose》Ashlands 更新仍為 2026~2027 年冬季窗口（無具體日期）。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-23",
      gameId: "",
      title: "追蹤遊戲《不朽之樹》《Guildrun》本日無新公告；《Chained Beasts》v1.1 預計 12 月；《深海迷航 2》EA 2.0 仍確認 12 月；各遊戲 Steam 定價均無折扣",
      body: "追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《Chained Beasts》v1.1（新競技場含新 Boss、新武器與新敵人）仍預計 2026 年 12 月推出（無具體日期）；《深海迷航 2》EA 2.0 仍確認 2026 年 12 月推出（無具體日期，Unknown Worlds 官方路線圖維持 December 2026）；《Windblown》1.0 目標 2026 年但尚無確切日期（v0.9999999 為最後一次 EA 大型更新）。另，《Stormforge》（1~8 人合作開放世界生存，2026 年 11 月 10 日搶先體驗上線）Steam 台灣區現售 NT$ 348，評論持續累積（上線兩週約 86% 好評，評論量尚小），持續觀察中，待評價進一步穩定後評估是否列入新品推薦。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-22",
      gameId: "",
      title: "追蹤遊戲《不朽之樹》《Guildrun》本日無新公告；《Windblown》1.0 時程仍待確認；《深海迷航 2》EA 2.0 仍確認 12 月；各遊戲 Steam 定價均無折扣",
      body: "追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《Windblown》（Motion Twin）1.0 正式版時程仍待官方確認（v0.99 為最後一次 EA 大型更新，目標 2026 年，尚無具體日期）；《深海迷航 2》EA 2.0 由 Unknown Worlds 官方於 11 月 3 日確認定於 2026 年 12 月推出（無具體日期）。另，《Stormforge》（1~8 人合作開放世界生存，2026 年 11 月 10 日搶先體驗上線，特別好評 84%，~242 則）評論數仍在累積中，待評價充分穩定後評估是否列入新品推薦。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-21",
      gameId: "",
      title: "追蹤遊戲《不朽之樹》《Guildrun》本日無新公告；《Windblown》1.0 時程仍待確認；各遊戲 Steam 定價均無折扣",
      body: "追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後持續無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《Windblown》（Motion Twin）v0.99 確認為最後一次 EA 大型更新，1.0 正式版時程仍待 Motion Twin 官方確認（目標 2026 年，尚無具體日期）；《深海迷航 2》EA 2.0 官方路線圖確認 2026 年 12 月推出（無具體日期）。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-20",
      gameId: "",
      title: "追蹤遊戲《不朽之樹》《Guildrun》本週無新公告；《Windblown》1.0 上市時程仍待確認；各遊戲 Steam 定價均無折扣",
      body: "追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。新品推薦方面：《Windblown》（Motion Twin）已推出最後一次 EA 大型更新「v0.99」，1.0 正式版時程仍待 Motion Twin 官方確認（目標 2026 年）；《深海迷航 2》EA 2.0 官方路線圖確認 2026 年 12 月推出（無具體日期）。各遊戲 Steam 台灣區定價本次更新均無折扣，所有定價維持不變。"
    },
    {
      date: "2026-11-19",
      gameId: "windblown",
      title: "《Windblown》發布最後一次搶先體驗大型更新「0.9999999（v0.99）」，1.0 正式版即將推出；追蹤遊戲及各新品推薦均無新公告，各遊戲 Steam 定價無折扣",
      body: "《Windblown》（Motion Twin，《Dead Cells》開發商）已發布最後一次 EA 重大內容 Patch「0.9999999 Update（v0.99）」，官方確認此為 EA 第十次、也是最後一次大型內容更新：帶來動態攻擊預警系統（Combat Readability 大幅強化）、稀有度乘數（Rarity Multiplier）系統、新獎勵與商店機制，以及高難度遊玩的平衡調整；搭配 -30%（NT$ 307）特賣同步推出（折扣截止約 11 月初，現已回復原價 NT$ 439）。1.0 正式版時程尚待 Motion Twin 官方確認，目標 2026 年。追蹤遊戲《不朽之樹》Demo 自 11/3 關閉後無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。各遊戲 Steam 台灣區定價本週均無折扣進行中。"
    },
    {
      date: "2026-11-18",
      gameId: "",
      title: "追蹤遊戲《不朽之樹》《Guildrun》本週均無新公告；「新品推薦」多人RogueLike 精簡至 5 款；各遊戲 Steam 價格皆穩定，無折扣進行中",
      body: "追蹤遊戲方面：《不朽之樹》Demo 自 11/3 關閉後無新動態（正式版 TBA）；《Guildrun》Demo 維持純維護模式，開發重心轉向完整版（1.0 目標 2027 年），均無新公告。「新品推薦」更新：多人RogueLike 類型由 7 款精簡至 5 款，移出《Mycopunk》（88%，已有《Chained Beasts》等更具代表性的同類）與《Ratatan》（86%，清單中評分最低），保留《Sephiria》（96%）、《Windblown》（92%）、《GRAVHOUNDS》（90%）、《Tears of Metal》（89%）、《Chained Beasts》（88%）；本次搜尋 2026 年 11 月最新合作 Roguelite 新作，《Deep Rock Galactic: Rogue Core》Steam 整體褒貶不一（Mixed）、《33 Immortals》普通好評（約 75-79%），均未達特別好評收錄門檻。《深海迷航 2》方面，PC Games 報導確認開發者影片再次表明 EA 2.0 目標 2026 年 12 月推出（原已於 11/10 確認，本次為開發者影片再確認，仍無具體上線日期）。各遊戲 Steam 台灣區價格本週均無折扣進行中，均維持原價。"
    },
    {
      date: "2026-11-17",
      gameId: "gravhounds",
      title: "《GRAVHOUNDS》-25% 首發折扣截止，回復原價 NT$ 349；《Valheim》-10% 折扣亦截止，回復原價 NT$ 648；「新品推薦」新增《Windblown》（多人RogueLike）與《Windrose》（多人生存）",
      body: "《GRAVHOUNDS》Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349）已於 2026 年 11 月 16 日正式截止，遊戲現已回復原價 NT$ 349；上線兩週以來 Steam 評論累積至 343+ 則，好評率維持特別好評 90%，EA 整體口碑穩健，開發商預計 EA 約 6 個月後推出 1.0 正式版（正式版前預計漲價）。《Valheim》Steam 台灣區 -10% 折扣亦確認截止，回復原價 NT$ 648（史低 NT$ 159，-50%，2024 年 12 月）。「新品推薦」更新：新增《Windblown》（Motion Twin《Dead Cells》原班人馬的合作動作 Roguelite，1~3 人，特別好評 92%，4,985+ 則，EA 自 2024 年 10 月；1.0 目標 2026 年）與《Windrose》（開放世界海盜生存，最多 4 人，特別好評 87%，49,000+ 則，2026 年 4 月 EA，Ashlands 火山更新預計 2026～2027 冬季）；同步移出《Roguefort》（235 則，評論量尚低待觀察）與《Funnel Runners》（84%，低於優選門檻）。追蹤遊戲：《不朽之樹》Demo 已關閉（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。"
    },
    {
      date: "2026-11-16",
      gameId: "gravhounds",
      title: "《GRAVHOUNDS》-25% 首發折扣今日（11/16）為最後截止日；《Valheim》-10% 折扣仍進行中；《深海迷航 2》EA 2.0 確認 12 月",
      body: "《GRAVHOUNDS》Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349）今日（2026 年 11 月 16 日）為最後截止日，有意購入的玩家請把握最後機會；截至目前 Steam 評論已累積 340+ 則，好評率 90%（特別好評），EA 整體口碑持續穩健，開發商預計 EA 約 6 個月後推出 1.0 正式版（正式版前預計漲價）。《Valheim》Steam 台灣區 -10% 折扣（NT$ 583，原價 NT$ 648）仍在進行中，確切截止日期待確認。《深海迷航 2》EA 2.0 已由官方路線圖確認 2026 年 12 月推出（無具體日期），後續公告敬請關注。追蹤遊戲《不朽之樹》Demo 已於 11/3 關閉（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。"
    },
    {
      date: "2026-11-15",
      gameId: "gravhounds",
      title: "《GRAVHOUNDS》-25% 首發折扣（NT$ 261）今日最後機會，明日（11/16）截止；Steam 評論成長至 340+ 則（特別好評 90%）；《Valheim》-10% 折扣仍進行中",
      body: "《GRAVHOUNDS》Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349）今日（11 月 15 日，週六）為最後購入機會，明日（11/16，週日）正式截止，有意購入的玩家請把握最後機會；遊戲 Steam 評論已從上線初 252 則成長至 340+ 則，好評率由 88% 升至 90%（特別好評），EA 整體口碑持續穩健。《Valheim》Steam 台灣區 -10% 折扣（NT$ 583，原價 NT$ 648）依然進行中，截止日期待確認。追蹤遊戲《不朽之樹》Demo 已於 11/3 關閉（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。"
    },
    {
      date: "2026-11-14",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 已於 11/3 正式截止；《GRAVHOUNDS》-25%（NT$ 261）折扣 11/16 截止；《Valheim》-10% 仍在進行；《深海迷航 2》EA 2.0 確認 2026 年 12 月推出",
      body: "《不朽之樹》（Never Wither）Steam Demo（App ID: 3825370）已於 2026 年 11 月 3 日上午 10:00（UTC+8）正式截止關閉，不再對外開放（自 10 月 14 日起免費開放共約 20 天），正式上市日期仍為 TBA。另：《GRAVHOUNDS》Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349）將於 2026 年 11 月 16 日（週日）截止，有意購入的玩家請把握最後機會；開發商預計 EA 約 6 個月後推出 1.0 正式版、正式版前預計漲價，Steam 評論維持特別好評 88%。《Valheim》Steam 台灣區 -10% 折扣（NT$ 583，原價 NT$ 648）仍在進行中，截止日期待確認。《深海迷航 2》Update 2.0 方面，德國媒體 PC Games.de 報導確認開發商已將 2026 年 12 月定為 EA 2.0 推出時程（官方路線圖標記），為迄今最實質性更新——包含全新恐怖區域（五個生態區）、全新故事章節、Tadpole Frog Chassis 底盤、Dash Fins 工具與 Round Room 基地模組；具體日期尚未由 Unknown Worlds 官方正式聲明，敬請持續關注。"
    },
    {
      date: "2026-11-13",
      gameId: "roguefort",
      title: "「新品推薦」新增《Roguefort》（多人RogueLike）：起司製作魔法的回合制開放世界 Roguelike RPG，最多 4 人線上合作，特別好評 87%",
      body: "indie 開發者 Timothy Graham 的《Roguefort》已於 2026 年 10 月 13 日在 Steam 進入搶先體驗，以「起司製作（Cheesemaking）」為獨特魔法核心，結合回合制戰術、地牢探索、開放世界建造與出海冒險，支援最多 4 人線上合作，另有城堡建造的「要塞模式（Fortress Mode）」。可選擇永久死亡的傳統 Roguelike 模式或有後果但可繼續的旅者模式（Wayfarer Mode），支援 ASCII、像素、2.5D、第一人稱 3D 四種畫面風格。Steam 整體特別好評 87%（235 則，新作評論持續累積中）；台灣區現售 NT$ 216；已列入新品推薦觀察中，待評論量成熟後持續追蹤評分。"
    },
    {
      date: "2026-11-13",
      gameId: "gravhounds",
      title: "《GRAVHOUNDS》-25% 首發折扣（NT$ 261）三天後（11/16）截止；《不朽之樹》Demo 持續開放，《Guildrun》Demo 維護模式中",
      body: "《GRAVHOUNDS》Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349）將於 2026 年 11 月 16 日正式截止，有意購入的玩家請把握最後三天機會；開發商預計 EA 約 6 個月後推出 1.0 正式版、正式版前預計漲價，目前 Steam 評論維持特別好評 88%。追蹤遊戲方面：《不朽之樹》Demo 仍持續免費開放（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年、上市前規劃封閉 Beta 測試），兩款均無新公告。"
    },
    {
      date: "2026-11-10",
      gameId: "subnautica2",
      title: "《深海迷航 2》EA 2.0 官方確認 2026 年 12 月推出（GamesRadar：「正式確認 December 2026，尚無確切日期」）",
      body: "GamesRadar 報導確認《Subnautica 2》Early Access 2.0 更新已正式定於 2026 年 12 月推出（官方路線圖標記為「EA 2.0 (December 2026)」），此前僅知「有史以來最實質性的更新」但無具體時間；新增內容包含「收藏者利維坦（Collector Leviathan）」棲息地作為新探索大區（由五個全新生態區構成，開發者稱為「迄今最恐怖的區域之一」）、全新故事章節、Tadpole 底盤加裝手臂與腿（Seafrog Chassis）、蛙泳姿態衝刺工具（Dash utility for Fins），以及玩家期待已久的「圓形房間（Round Room）」基地模組；具體日期尚未確認，敬請關注後續官方公告。"
    },
    {
      date: "2026-11-10",
      gameId: "valheim",
      title: "《Valheim》Steam 台灣區 -10% 折扣進行中（NT$ 583，原價 NT$ 648），截止日期待確認",
      body: "《Valheim》Steam 台灣區目前展開 -10% 折扣特賣（NT$ 583，原價 NT$ 648），折扣截止日期尚待確認；Steam API 查詢確認為 10% 折扣有效中。此前史低為 NT$ 159（-50%，2024 年 12 月）；有意購入的玩家請把握此波折扣機會，建議先至 Steam 頁面確認截止日期。最新版本 Patch 1.0.21（10/28）：修正五項成就不再受難度設定限制、Nord Greatsword 多目標傷害異常、三道深北料理製作台調整；Iron Gate 仍在推出後續修補更新，次要內容計畫持續公告。"
    },
    {
      date: "2026-11-07",
      gameId: "subnautica2",
      title: "《深海迷航 2》EA 2.0 詳細內容確認：五生態區「最恐怖區域之一」、全新故事、Tadpole 機甲底盤加裝手腳、Round Room 基地模組，發布日期仍未定",
      body: "Unknown Worlds 創意總監 Anthony Gallegos 向 Kotaku 確認《Subnautica 2》EA 2.0 為「EA 上線以來最實質性的更新」：新探索區域由五個全新生態區構成（開發者稱「迄今最恐怖的區域之一」）、全新故事章節與新生物、Tadpole 加裝手臂與腿的全新底盤（大幅擴充機動能力），以及玩家長期期待的「圓形房間（Round Room）」基地模組回歸。開發商同步宣告近期將推出系列開發日誌，但具體發布日期至今仍未公布；Steam 頁面維持 EA 預計持續 2~3 年的說明。"
    },
    {
      date: "2026-11-07",
      gameId: "gravhounds",
      title: "《GRAVHOUNDS》EA 上線 5 天：Steam 評論達 252 則（特別好評 88%）；-25% 折扣（NT$ 261）11/16 截止，開發商宣告正式版前將漲價",
      body: "《GRAVHOUNDS》自 11 月 2 日搶先體驗上線後，Steam 評論已成長至 252 則，好評率維持特別好評 88%；EA 開局內容包含 5 名可玩 Gravhound 角色、7 個太陽系、25 顆行星、21 種防禦系統、60 個可解鎖模組，以及特殊 Boss 戰「Juggernaut」（1~6 人）。開發商表示 EA 預計持續約 6 個月（或更長），後續將新增更多任務、敵人、武器與進度系統；正式版前預計漲價，Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349）持續至 2026 年 11 月 16 日。追蹤遊戲《不朽之樹》Demo 持續免費開放（正式版 TBA）、《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。"
    },
    {
      date: "2026-11-06",
      gameId: "gravhounds",
      title: "《GRAVHOUNDS》EA 上線滿 4 天：Steam 評論達 215 則、特別好評 89%；追蹤遊戲《不朽之樹》Demo 持續開放、《Guildrun》Demo 維護模式中，均無新公告",
      body: "《GRAVHOUNDS》（Octopus Panic, Inc.）自 11 月 2 日搶先體驗上線後，Steam 評論已累積至 215 則，好評率維持特別好評 89%；首發 -25% 折扣（NT$ 261，原價 NT$ 349）持續至 11 月 16 日，開發商預計 EA 約 6 個月後推出 1.0 正式版。追蹤遊戲方面：《不朽之樹》Demo 仍持續免費開放（正式版 TBA）、《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。《深海迷航 2》Update 2.0 與《Windrose》Ashlands 更新仍無確切上線時程。"
    },
    {
      date: "2026-11-05",
      gameId: "gravhounds",
      title: "「新品推薦」新增《GRAVHOUNDS》（多人RogueLike）：人型犬合作動作建造 Roguelike，11/2 搶先體驗上線，首日加入 Xbox Game Pass",
      body: "合作動作建造 Roguelike《GRAVHOUNDS》（Octopus Panic, Inc. 開發）已於 2026 年 11 月 2 日正式在 Steam 與 Xbox 搶先體驗上線（PC/Xbox Series X|S），首日加入 Xbox Game Pass（PC/主機）。最多 4 人組成人型犬傭兵小隊，空降充滿敵意的外星行星後即時建造防禦工事、採集物資並對抗外星蟲群浪潮；EA 預計約 6 個月後推出 1.0 正式版。上線 3 天已累積約 180 則 Steam 評論、特別好評 89%（評論持續累積中）；Steam 台灣區 -25% 首發折扣（NT$ 261，原價 NT$ 349），截止 2026 年 11 月 16 日。已列入新品推薦觀察中，待評論量穩定後持續追蹤評分。"
    },
    {
      date: "2026-11-04",
      gameId: "mycopunk",
      title: "《Mycopunk》首發 -50% 折扣正式結束，售價回復原價 NT$ 268；追蹤遊戲均無新公告",
      body: "《Mycopunk》Steam 台灣區 -50% 首發折扣（NT$ 134，原價 NT$ 268）已於昨日（11 月 3 日）正式截止，遊戲現已回復原價 NT$ 268（史低即為首發折扣價 NT$ 134，-50%，出現於 2026-10-20~11-03）；PS5 版持續加入 PlayStation Plus Game Catalog（Extra/Premium 訂閱用戶可免費遊玩），整體特別好評 88%（約 4,800+ 則）。追蹤遊戲方面：《不朽之樹》Demo 持續免費開放（正式版 TBA）；《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。《深海迷航 2》Update 2.0（EA 2.0）與《Windrose》Ashlands 更新仍無確切上線時程。"
    },
    {
      date: "2026-11-03",
      gameId: "mycopunk",
      title: "《Mycopunk》-50% 首發折扣今日（11/3）正式截止；《Shift at Midnight》與《Funnel Runners》已恢復原價；《Valheim》Patch 1.0.21 推送",
      body: "《Mycopunk》Steam 台灣區 -50% 首發折扣（NT$ 134，原價 NT$ 268）今日（11 月 3 日）正式截止，Steam API 確認折扣仍有效，有意購入的玩家請把握最後機會。另：《Shift at Midnight》已恢復原價 NT$ 216（-10% 折扣已結束，史低 NT$ 194）；《Funnel Runners》亦已恢復原價 NT$ 210（-20% 折扣已結束，史低 NT$ 147）。《Valheim》方面，Iron Gate 於 10 月 28 日推出 Patch 1.0.21（小幅更新）：修正五項成就不再受難度設定限制、修正 Nord Greatsword 對多個敵人的傷害計算異常、三道深北食材製作台由大鍋改移至食材準備台。《深海迷航 2》Update 2.0（EA 2.0）進一步確認：Kotaku 報導指出新區域由五個全新生態區構成（含新生物與故事章節），惟上線日期仍未定。追蹤遊戲《不朽之樹》Demo 持續免費開放（正式版 TBA）、《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。"
    },
    {
      date: "2026-11-02",
      gameId: "neverwither",
      title: "《不朽之樹》10/21 突破 Steam 10 萬願望清單；《Mycopunk》-50% 首發折扣明日（11/3）最後截止",
      body: "《不朽之樹》（Never Wither）官方 X 帳號（@PlayNeverWither）於 10 月 21 日宣布遊戲 Steam 願望清單突破 10 萬筆里程碑，距首次技術測試（5/30～6/2）約 5 個月，顯示社群持續關注；Demo（App ID: 3825370）目前持續免費開放，正式上市日期仍為 TBA。另：《Mycopunk》Steam 台灣區 -50% 首發折扣（NT$ 134，原價 NT$ 268）明日（11/3）正式截止，有意購入的玩家請把握最後機會。追蹤遊戲方面，《Guildrun》Demo 繼續純維護模式（完整版目標 2027 年），無新公告；《深海迷航 2》Update 2.0 與《Windrose》Ashlands 更新均尚無確切上線時程。"
    },
    {
      date: "2026-11-01",
      gameId: "mycopunk",
      title: "《Mycopunk》-50% 首發折扣（NT$ 134）後天（11/3）截止；《深海迷航 2》Update 2.0 與《Windrose》Ashlands 均無確切上線時程",
      body: "提醒：《Mycopunk》Steam 台灣區 -50% 首發折扣（NT$ 134，原價 NT$ 268）將於 11 月 3 日截止，有意購入的玩家請把握最後機會。追蹤遊戲方面，《不朽之樹》Demo 仍持續免費開放（正式版 TBA）、《Guildrun》Demo 維持純維護模式（完整版目標 2027 年）；兩款均無新公告。新品推薦方面：《深海迷航 2》Update 2.0（收藏者利維坦新區域、全新故事章節、青蛙底盤新載具）仍在積極開發中，Unknown Worlds 尚未公布正式上線日；《Windrose》首個重大更新「Ashlands（火山生態區）」目標 2026~2027 年冬季上線，仍未上架。"
    },
    {
      date: "2026-10-31",
      gameId: "",
      title: "「新品推薦」更新：新增《Ratatan》（多人RogueLike），移出《Far Far West》；《Mycopunk》-50%（NT$ 134）截止 11/3",
      body: "多人RogueLike 新增《Ratatan》（Ratata Arts 開發，Game Source Entertainment 發行）：《太鼓達人》精神父親 Hiroyuki Kotaki 的節奏動作 Roguelite，最多 4 人線上合作；歷經 2025 年 9 月 EA 後，2026 年 10 月 15 日推出 1.0 正式版（PC/PS5/Switch 2/Xbox Series），整體特別好評 86%（3,000+ 則），Steam 台灣區現售 NT$ 588。同步輪替移出《Far Far West》（EA 逾 6 個月，整體壓倒性好評 96%，因近期無新重大更新而讓位新作）。追蹤遊戲《不朽之樹》Demo 仍持續免費開放（正式版 TBA）、《Guildrun》Demo 維持純維護模式（完整版目標 2027 年），均無新公告。另提醒：《Mycopunk》首發 -50%（NT$ 134，原價 NT$ 268）截止 11 月 3 日，有意購入的玩家請把握最後機會。"
    },
    {
      date: "2026-10-30",
      gameId: "",
      title: "《Atmosfar》10/29 登陸 Steam 搶先體驗；《Chained Beasts》首發折扣與《迷霧封境》上市折扣昨日截止，均已回復原價",
      body: "空中浮島合作生存遊戲《Atmosfar》（Apog Labs 開發、Shueisha Games 發行）已於 2026 年 10 月 29 日在 Steam 正式進入搶先體驗：最多 4 人共乘「雲空巡航艦（Cloud Cruiser）」在漂浮空島間探索、採集與生存，EA 預計持續至少 9 個月且存檔可延續。由於 EA 剛上線尚無玩家評分，待評論累積後將評估是否列入新品推薦。另：《Chained Beasts》首發 -35% 折扣已於昨日（10/29）截止，遊戲回復原價 NT$ 377；《迷霧封境 Enshrouded》上市 -10% 折扣亦同日截止，回復原價 NT$ 779。《Mycopunk》首發 -50% 折扣（NT$ 134，原價 NT$ 268）持續至 11 月 3 日，有意購入的玩家請把握最後機會。"
    },
    {
      date: "2026-10-29",
      gameId: "",
      title: "《Chained Beasts》首發 -35%（NT$ 245）與《迷霧封境》上市 -10%（NT$ 701）折扣今日（10/29）正式到期；《Mycopunk》-50%（NT$ 134）持續至 11/3",
      body: "《Chained Beasts》首發 -35% 折扣（NT$ 245，原價 NT$ 377）與《迷霧封境 Enshrouded》上市 -10% 折扣（NT$ 701，原價 NT$ 779）均於今日（2026 年 10 月 29 日）正式截止，兩款遊戲即將回復原價。有意入手的玩家請把握今日最後機會。《Mycopunk》首發 -50%（NT$ 134，原價 NT$ 268）持續至 11 月 3 日；《Far Far West》-20%（NT$ 286）、《Funnel Runners》-20%（NT$ 168）、《Shift at Midnight》-10%（NT$ 194）折扣時程待確認。追蹤遊戲方面：《不朽之樹》Demo（Next Fest 後仍持續免費開放）與《Guildrun》Demo（純維護模式、完整版目標 2027 年）均無新公告。"
    },
    {
      date: "2026-10-28",
      gameId: "",
      title: "《Chained Beasts》-35%（NT$ 245）與《迷霧封境》-10%（NT$ 701）今日最後機會，明日（10/29）到期；《Mycopunk》-50%（NT$ 134）持續至 11/3",
      body: "《Chained Beasts》首發 -35% 折扣（NT$ 245，原價 NT$ 377）與《迷霧封境 Enshrouded》上市 -10%（NT$ 701，原價 NT$ 779）均於明日（2026 年 10 月 29 日）到期，有意購入的玩家請把握今日最後機會。《Mycopunk》首發 -50%（NT$ 134，原價 NT$ 268）折扣持續至 11 月 3 日，時間相對充裕。《不朽之樹》Demo 在 Steam Next Fest 閉幕後仍免費開放中，正式上市日期仍為 TBA；《Guildrun》Demo 維持純維護模式，完整版目標 2027 年上市前規劃封閉 Beta 測試，兩款追蹤遊戲均無新公告。"
    },
    {
      date: "2026-10-27",
      gameId: "funnelrunners",
      title: "《Funnel Runners》展開 -20% 折扣（NT$ 168）；《Shift at Midnight》重現 -10% 特賣（NT$ 194）；提醒《Chained Beasts》與《迷霧封境》折扣明後天（10/29）截止",
      body: "多人生存類兩款推薦遊戲同步展開折扣：《Funnel Runners》（最多 8 人合作龍捲風逃脫）目前 -20% 優惠，現售 NT$ 168（原價 NT$ 210），時程待確認；《Shift at Midnight》（1~3 人合作深夜加油站恐怖推理）重現 -10% 折扣，現售 NT$ 194（原價 NT$ 216），與首發低點同價。另提醒：《Chained Beasts》首發 -35%（NT$ 245）與《迷霧封境 Enshrouded》上市 -10%（NT$ 701）均截止於 10 月 29 日；《Mycopunk》首發 -50%（NT$ 134）截止 11 月 3 日，有意購入的玩家請把握時機。"
    },
    {
      date: "2026-10-26",
      gameId: "neverwither",
      title: "Steam Next Fest October 2026 今日（PDT）閉幕；《不朽之樹》Demo 88 則評論（87% 好評），Next Fest 後仍持續開放",
      body: "Steam Next Fest October 2026（10/19~10/26 PDT；台灣時間 10/20~10/27 凌晨）今日於 PDT 時間 10 AM 正式閉幕。《不朽之樹》（Never Wither）Demo（App ID: 3825370）在 Next Fest 期間免費開放多人合作，截至 10 月 23 日累積 88 則評論（87% 好評，Very Positive）；由於 Demo 自 10 月 14 日即已對外開放（早於 Next Fest），Next Fest 閉幕後 Demo 仍持續免費開放，玩家可繼續體驗「翠綠谷（Verdant Valley）」並邀友合作；正式上市日期仍為 TBA。另提醒：《Chained Beasts》首發 -35%（NT$ 245）與《迷霧封境 Enshrouded》-10%（NT$ 701）折扣均於 10 月 29 日截止；《Mycopunk》首發 -50%（NT$ 134）截止至 11 月 3 日。"
    },
    {
      date: "2026-10-25",
      gameId: "neverwither",
      title: "Steam Next Fest 今日倒數最後兩天（10/26 PDT 閉幕）；《不朽之樹》多人 Demo 把握最後機會",
      body: "Steam Next Fest October 2026（台灣時間 10/27 凌晨閉幕）進入尾聲，《不朽之樹》（Never Wither）多人合作 Demo（App ID: 3825370）今日仍免費開放，可與好友合作探索第一區域「翠綠谷（Verdant Valley）」；Next Fest 結束後 Demo 是否繼續開放尚未確認，建議把握最後機會體驗。另提醒即將截止折扣：《Chained Beasts》首發 -35%（NT$ 245）與《迷霧封境 Enshrouded》上市 -10%（NT$ 701）均於 10 月 29 日截止；《Mycopunk》首發 -50%（NT$ 134）截止至 11 月 3 日。"
    },
    {
      date: "2026-10-24",
      gameId: "tearsofmetal",
      title: "「新品推薦」新增《Tears of Metal》（多人RogueLike）；移出《Grain Rot》《Stonewards》《Forsworn》《Scrap Mechanic》以精簡推薦清單",
      body: "多人RogueLike 新增《Tears of Metal》（Paper Cult 開發，2026 年 7 月 22 日搶先體驗上線；中世紀蘇格蘭戰場最多 4 人合作砍殺 Roguelite，玩法融合《無雙》大規模爽快感與《Hades》式 Roguelite 進度成長；首日衝進 Steam 熱賣前十名，目前整體特別好評 89%（2,343 則），NT$ 469）。同步精簡推薦清單至 10 款以維持目標規模：移出《GRAIN ROT》（88% 特別好評，1.1 Deep Layers 更新已上線）、《Stonewards》（93%，重大 9 月更新已上線）、《Forsworn》（90%，11~12 月新英雄開發中）、《Scrap Mechanic》（90%，1.0 已正式上線）——皆為口碑良好之作，因清單容量調整移出，並無品質問題。"
    },
    {
      date: "2026-10-24",
      gameId: "mycopunk",
      title: "《Mycopunk》1.0 上市 4 天：整體評論達 4,800 則（88% 特別好評），同步加入 PlayStation Plus Game Catalog",
      body: "Devolver Digital 旗下《Mycopunk》1.0 自 2026 年 10 月 20 日發售以來，整體評論已成長至約 4,800 則（好評率 88% 特別好評），較 EA 期間 91% 略降，屬 1.0 正式版上市初期正常波動。遊戲同步登陸 PS5，並於上市首日加入 PlayStation Plus Game Catalog（Extra/Premium 訂閱用戶可免費遊玩）；Steam 台灣區 -50% 首發折扣（NT$ 134，原價 NT$ 268）持續至 2026 年 11 月 3 日。另提醒：《Chained Beasts》首發 -35%（NT$ 245）與《迷霧封境 Enshrouded》上市 -10%（NT$ 701）均於 10 月 29 日截止。"
    },
    {
      date: "2026-10-23",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.14（10/20）：Demo 最後常規更新，排行榜自動週重置，開發重心全面轉向完整版",
      body: "Leyline 於 10 月 20 日推出試玩版第十四次更新 Patch 0.5.14，並宣告這是 Demo 的最後一次常規更新：排行榜由手動重置改為每週自動輪替；含多項 Bug 修復。開發商確認開發重心已全面轉向完整版（1.0），Demo 正式進入純維護模式；正式版上市前規劃封閉 Beta 測試，Beta 細節將優先在官方 Discord 公布，正式版目標 2027 年。"
    },
    {
      date: "2026-10-23",
      gameId: "subnautica2",
      title: "《深海迷航 2》Update 2.0 正式公布（10/15）：「最實質性更新」——新區域、新故事章節、Frog Chassis 新載具",
      body: "Unknown Worlds 於 10 月 15 日正式公布《Subnautica 2》Update 2.0 詳細內容，稱為「迄今最實質性的更新」：帶來全新「收藏者利維坦（Collector Leviathan）」棲息地區域（含數個全新生態區）、全新故事章節、Collector Leviathan 全新行為機制，以及全新載具「青蛙底盤（Frog Chassis）」大幅擴充 Tadpole 能力；上線時程尚未確認，開發商表示將「未來數週至數月」逐步推進。"
    },
    {
      date: "2026-10-23",
      gameId: "farfarwest",
      title: "《Far Far West》重回 -20% 特價（NT$ 286）；《Chained Beasts》-35% 與《迷霧封境》-10% 折扣截止 10/29",
      body: "《Far Far West》Steam 台灣區重新展開 -20% 折扣特賣（NT$ 286，原價 NT$ 358），此前史低亦為 NT$ 286（2026-08-27 Frostburn 更新特賣時達成），本次折扣時程待確認，有意購入的玩家請把握機會。另：《Chained Beasts》首發 -35% 折扣（NT$ 245，原價 NT$ 377）與《迷霧封境 Enshrouded》上市 -10% 折扣（NT$ 701，原價 NT$ 779）均於 10 月 29 日截止。"
    },
    {
      date: "2026-10-23",
      gameId: "neverwither",
      title: "《不朽之樹》Demo Next Fest 期間好評升至 87%（88 則）；Demo 0.6.19 版本推出崩潰修復",
      body: "《不朽之樹》Demo（Steam App ID: 3825370）在 Steam Next Fest October 2026（10/19~10/26 PDT）期間好評率從 85%（77 則）上升至 87%（88 則）。Demo 版本 0.6.19 已推出更新，主要包含崩潰問題修復；多人連線合作功能持續開放，玩家可邀請好友共同探索「翠綠谷（Verdant Valley）」並設定 PvP 規則；Next Fest 截止至台灣時間 10/27 凌晨，正式上市日期仍為 TBA。"
    },
    {
      date: "2026-10-22",
      gameId: "funnelrunners",
      title: "「新品推薦」新增《Funnel Runners》（多人生存）：最多 8 人合作龍捲風逃脫，EA 特別好評 84%，NT$ 210",
      body: "多人生存類新增 Supernova Studios 的合作生存遊戲《Funnel Runners》：最多 8 人同場協作修復廂型車並在龍捲風摧毀環境前逃脫，2026 年 7 月 16 日搶先體驗上線。EA 約三個月累積 3,356+ 則評論、特別好評 84%（Very Positive）；Steam 台灣區現售 NT$ 210，史低 NT$ 147（-30%，2026 年 10 月 Steam 秋季特賣）。另提醒：《Chained Beasts》首發 -35%（NT$ 245）與《迷霧封境》-10%（NT$ 701）均於 10 月 29 日截止；《Mycopunk》首發 -50%（NT$ 134）截止至 11 月 3 日。"
    },
    {
      date: "2026-10-21",
      gameId: "mycopunk",
      title: "「新品推薦」新增《Mycopunk》（多人RogueLike）：Devolver Digital 科幻合作射擊 1.0 正式上市，整體好評 91%，首發 -50% 折扣（NT$ 134）截止 11/3",
      body: "Devolver Digital 旗下科幻合作 FPS《Mycopunk》（Pigeons at Play 開發）已於 2026 年 10 月 20 日正式推出 1.0 版本（PC + PS5），結束搶先體驗（EA 自 2025 年 7 月 10 日起）。遊戲支援最多 4 人線上合作：玩家化身機器人叛軍對抗菌類外星人勢力，核心特色為獨特格狀武器升級系統——從任務中獲得的 Mod 可組合出高度客製化的武器 Build，敵人可撿起其他怪物遭到擊落的道具，形成動態戰場。EA 累積 3,061 則評論、整體特別好評 91%；Steam 台灣區 1.0 上市首發 -50% 折扣（NT$ 134，原價 NT$ 268，截止 11 月 3 日）。注意：近 30 天評分 76%（Mostly Positive），為 1.0 新鮮發售後的短暫波動，整體口碑仍維持 91% 特別好評。"
    },
    {
      date: "2026-10-20",
      gameId: "chainedbeasts",
      title: "《Chained Beasts》10/12 路線圖公布：v1.1（12月）新競技場與 Boss，Q1 2027 目標加入好友 PvP",
      body: "Featherweight Games 於 10 月 12 日正式公布《Chained Beasts》上市後路線圖：v1.1 計劃於 2026 年 12 月推出，將新增一個全新競技場（含新 Boss）、一種新武器及新敵人種類，為上市後首次重大內容更新；2027 年第一季目標加入好友對戰（Friend vs Friend PvP）模式，目前描述為目標方向而非確認時程。遊戲現售 NT$ 245（首發 -35% 折扣，原價 NT$ 377，截止 10/29），Day 1 登陸 Xbox Game Pass（PC/主機），Steam 評論維持 Very Positive 水準。"
    },
    {
      date: "2026-10-20",
      gameId: "stonewards",
      title: "《Stonewards》Week Long Deal -15% 折扣今日截止，回復原價 NT$ 216",
      body: "《Stonewards》在 Steam 展開的 Week Long Deal（-15%，NT$ 183）已於 2026 年 10 月 20 日正式截止，遊戲回復 Steam 台灣區原價 NT$ 216。此次 -15%（NT$ 183，達成日 2026-10-01）為目前 Steam 台灣區歷史最低點；下一波折扣時間未定，有意購入的玩家可先加入願望清單等候。"
    },
    {
      date: "2026-10-19",
      gameId: "neverwither",
      title: "Steam Next Fest October 2026 今日正式開幕；《不朽之樹》多人 Demo 持續免費開放至 10/26",
      body: "Steam Next Fest October 2026（10/19~10/26 PDT；台灣時間 10/20~10/27 凌晨）今日正式開幕，數百款未上市遊戲同步提供免費試玩 Demo。《不朽之樹》（Never Wither）Demo（Steam App ID: 3825370）已於 10/14 提前開放，Next Fest 期間繼續免費開放，首次支援多人連線合作（Online Multiplayer Co-op），可遊玩第一區域「翠綠谷（Verdant Valley）」；正式上市日期仍為 TBA。另：《Stonewards》Week Long Deal（-15%，NT$ 183）今日（10/19）截止，API 確認折扣仍有效，有意購入的玩家請把握今日最後機會。"
    },
    {
      date: "2026-10-18",
      gameId: "neverwither",
      title: "《不朽之樹》Demo 已於 10/14 提前開放（Steam 26 則評論，80% 好評）；Steam Next Fest 明日（10/19 PDT）正式開幕",
      body: "《不朽之樹》Steam Demo（App ID: 3825370）已於 2026 年 10 月 14 日正式對外開放，比原定台灣時間 10/20 提前約一週。Demo 首次支援多人連線合作（Online Multiplayer Co-op），可遊玩第一區域「翠綠谷（Verdant Valley）」；截至 10 月 18 日 Steam 評論累計 26 則，好評率 80%（小樣本，持續累積中）。Steam Next Fest October 2026 明日（10/19 PDT，台灣時間 10/20 凌晨起）正式開幕，Demo 將於 Next Fest 期間（10/19~10/26 PDT）繼續免費開放，正式上市日期仍為 TBA。"
    },
    {
      date: "2026-10-18",
      gameId: "",
      title: "《Stonewards》Week Long Deal（-15%，NT$ 183）今日最後機會；《Chained Beasts》與《迷霧封境》折扣持續至 10/29",
      body: "《Stonewards》Steam Week Long Deal（-15%，NT$ 183，原價 NT$ 216）今日（10/18）為最後購入機會，明日 10/19 截止恢復原價。另：《Chained Beasts》首發 -35% 折扣（NT$ 245，原價 NT$ 377）與《迷霧封境 Enshrouded》上市 -10% 折扣（NT$ 701，原價 NT$ 779）均持續至 10 月 29 日。"
    },
    {
      date: "2026-10-13",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.13 推送：效能改善與 Dominion Mandate 修正，Beta 分支準備持續推進",
      body: "Leyline 於 10 月 13 日推出試玩版第十三次更新 Patch 0.5.13：針對狀態效果組合（status-effect builds）的效能問題進行改善；修正 Dominion Mandate 現已正確計算遺物所施加的減益效果；修正 UI 導航問題（玩家可跳過 Meta 進度面板導致獎勵未發放）；修正 Logan 的 Execution 技能說明文字異常；修正 Ming 的 The Tempered 最大 HP 數值顯示錯誤。開發商同步表示 Beta 分支開放準備持續推進，近期將帶來更多相關消息；Demo 繼續以維護模式運行，正式版目標 2027 年。"
    },
    {
      date: "2026-10-17",
      gameId: "",
      title: "Steam Next Fest 10月展（10/19~10/26）明日登場；《不朽之樹》多人 Demo 後天（10/20）起免費開放",
      body: "Steam Next Fest October 2026（10/19~10/26 PDT；台灣時間 10/20 凌晨起）明日正式開幕，預計數百款未上市遊戲同步推出免費試玩。本站重點關注：《不朽之樹》（Never Wither）Demo 定於台灣時間 10/20 起免費開放，首次支援多人連線合作（Online Multiplayer Co-op），可體驗第一區域「翠綠谷（Verdant Valley）」；另《Stonewards》Week Long Deal（-15%，NT$ 183）亦在 10/19 當日截止，有意購入的玩家請把握最後機會。"
    },
    {
      date: "2026-10-17",
      gameId: "chainedbeasts",
      title: "《Chained Beasts》Steam 正式版評論成長至 233 則，好評率 88%（Very Positive）",
      body: "《Chained Beasts》正式版（2026/10/15 多平台上市）截至 10/17，Steam 評論已從上市首日 83 則（96%）成長至 233 則，好評率穩定於 88%（Very Positive，206/233）；試玩版評論同步成長至 633+ 則（壓倒性好評）。正式版售價 NT$ 245（首發 -35%，截止 10/29），Day 1 登陸 Xbox Game Pass（PC/主機）。整體口碑仍維持 Very Positive 水準，首發折扣在 10/29 截止前仍是入手良機。"
    },
    {
      date: "2026-10-06",
      gameId: "valheim",
      title: "《Valheim》Patch 1.0.17（10/6）：修正存檔分割刪除物件罕見 Bug、恢復製作名單顯示",
      body: "Iron Gate 於 10 月 6 日推出 Patch 1.0.17：修正一個罕見但嚴重的 Bug——當大型世界存檔 Chunk 被分割為較小檔案時，可能導致部分世界區域中所有物件（建築、掉落物等）消失；物品無效外觀樣式（含 1.0.15 PS5 版 Root Shield 問題）現改為自動回退至預設樣式正常運作；恢復 1.0.16 中意外隱藏的製作名單（Credits）並更新部分佔位符文字。全平台同步推送（各平台因認證程序到達時間可能有數日差距，跨平台連線在推送期間仍維持正常）。"
    },
    {
      date: "2026-10-16",
      gameId: "",
      title: "「新品推薦」更新：新增《Chained Beasts》（多人RogueLike），移出《Serpent's Gaze》與《SWAPMEAT》；《Enshrouded》推出 -10% 上市折扣（NT$ 701，截止 10/29）",
      body: "多人RogueLike 新增《Chained Beasts》（Featherweight Games，2026 年 10 月 15 日多平台正式上市；1~4 人合作格鬥士 Roguelite，試玩版曾獲壓倒性好評 97%（747 則），正式版上市首日好評率 96%（83 則，持續累積）；首發 -35% 折扣，NT$ 245，截止 10/29）；同步移出《Serpent's Gaze》（EA 上線約 5 個月，89% 特別好評）與《SWAPMEAT》（86%，為清單中評分偏低者），維持新品推薦清單的新鮮度。另《迷霧封境 Enshrouded》1.0 上市後推出 -10% 限時折扣（NT$ 701，原價 NT$ 779，截止 10/29），與《Chained Beasts》首發折扣同日截止；有意入手的玩家請把握時機。"
    },
    {
      date: "2026-10-16",
      gameId: "",
      title: "《Chained Beasts》上市首日 Steam 好評 96%（83 則），首發 -35% 折扣（NT$ 245）截止 10/29",
      body: "Featherweight Games 的合作格鬥士 Roguelite《Chained Beasts》已於 2026 年 10 月 15 日多平台同步正式上市（PC/PS5/Xbox Series/Switch），並首日登陸 Xbox Game Pass（PC/主機）；截至 10 月 16 日，Steam 累計 83 則評論、好評率 96%（Very Positive，評論持續累積中），延續試玩版壓倒性好評 97%（747 則）的高口碑。遊戲含三章競技場關卡（迦太基、日耳曼尼亞、羅馬），玩家與隊友以鎖鏈相連，在競技場中對抗怪物與 Boss，鎖鏈既是武器也是制約，支援跨平台連線、分割螢幕合作與遠端遊玩。Steam 台灣區現售 NT$ 245（首發 -35% 折扣，原價 NT$ 377，截止 10 月 29 日），是近期多人 Roguelite 中最受矚目的新作之一。"
    },
    {
      date: "2026-10-15",
      gameId: "enshrouded",
      title: "《迷霧封境》1.0 正式版今日（10/15）上線：PC + PS5 同步發售，Steam 整體好評率 87%",
      body: "Keen Games《Enshrouded》1.0 正式版已於 2026 年 10 月 15 日正式推出，同步登陸 Steam（PC）與 PlayStation 5/PS5 Pro，完成搶先體驗轉正。1.0 帶來新咒術系統（暴風雪、球狀閃電、三屬性圖騰＋虛空骷髏召喚型）、釣魚全面重做、Fell Dragon 降至地面（近戰無需震暈即可攻擊）、新生態區與新裝甲套裝，並對中低階電腦進行效能優化；Xbox Series X|S 版目標 2027 年春季推出。Steam 整體評論好評率 87%（49,500+ 英語則），近 30 天 84%（特別好評）；現售 NT$ 779，EA 期間累計 500 萬玩家遊玩，是 2026 年秋季多人生存類最受矚目的里程碑。"
    },
    {
      date: "2026-10-15",
      gameId: "",
      title: "《Chained Beasts》今日多平台正式上市，首日登陸 Xbox Game Pass；全遊戲評分待確認",
      body: "Featherweight Games 的 1~4 人合作角鬥士 Roguelike《Chained Beasts》今日（2026 年 10 月 15 日）在 Steam（PC）、Xbox Series X|S、PS5 與 Nintendo Switch 多平台同步正式上市，並於首日登陸 Xbox Game Pass（PC/主機）。Steam 試玩版累計 747 則評論、壓倒性好評 97%，近 30 天仍維持 96%，被多位知名實況主盛讚為「史上最佳試玩版之一」。由於全遊戲剛上市，正式版評分尚待累積，新品推薦將於口碑確認後評估是否列入。"
    },
    {
      date: "2026-10-14",
      gameId: "stonewards",
      title: "《Stonewards》Week Long Deal -15%（NT$ 183）進行中，截止 10/19；近 30 天評分略降至 84%",
      body: "《Stonewards》在 Steam 展開 Week Long Deal 週特賣（-15%，NT$ 183，原價 NT$ 216），截止日期為 2026 年 10 月 19 日，有意購入的玩家請把握時機。目前 Steam 整體評論已成長至 890 則（特別好評 93%），但近 30 天好評率略降至 84%，開發商持續在 EA 期間推出內容更新；EA 結束（距上線約 9~12 個月）後計劃推出 1.0 正式版，含新地圖、更多敵人種類、新可玩角色與強化升級系統。"
    },
    {
      date: "2026-10-06",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.12 推送：Beta 分支開放準備進行中，全新英雄概念設計中",
      body: "Leyline 於 10 月 6 日推出試玩版第十二次更新 Patch 0.5.12：以社群回報的 Bug 修復與效能改善為主。完整版開發方面，開發商宣告「已朝開放 Beta 分支再踏出一步」，本週重點進行全新英雄的概念設計與製作工作，並表示「近期將帶來更多 Beta 相關消息」。Demo 繼續以維護模式運行，正式版目標 2027 年上市前規劃封閉 Beta 測試。"
    },
    {
      date: "2026-10-12",
      gameId: "",
      title: "Steam Next Fest 10月展（10/19~10/26）一週後登場：《不朽之樹》首次多人 Demo 10/20 起免費開放",
      body: "Steam Next Fest October 2026（10/19~10/26 PDT；台灣時間 10/20 凌晨起）一週後正式展開，預計有數百款未上市遊戲免費試玩 Demo。本站重點關注：《不朽之樹》（Never Wither）Demo 定於台灣時間 10/20 起免費開放，為首次支援多人連線合作（Online Multiplayer Co-op），可體驗第一區域「翠綠谷（Verdant Valley）」；此外《Chained Beasts》1~4 人合作角鬥士 Roguelike 定於 10/15（Next Fest 前）多平台正式發售，《迷霧封境 Enshrouded》1.0 正式版同日登陸 PC 與 PS5，三項里程碑密集在本週與下週落地，是近年最熱鬧的秋季上市週。"
    },
    {
      date: "2026-10-08",
      gameId: "",
      title: "《Windrose》Ashlands 更新亮相 Triple-i Initiative（10/8）：火山新生態區確認，時程調整至 2026-2027 冬季",
      body: "《Windrose》首個重大更新「Ashlands（火山地）」在 10 月 8 日 Triple-i Initiative 線上展示活動中正式公開詳情：新增火山第四生態區（含新島嶼、新敵人、新任務與新 Boss）、船隻外觀系統大幅重做；主線與支線任務擴充，新派系加入，並繼續追蹤神祕 Obols 碎片的故事線。發布時程由原定「秋季 2026」調整為 2026～2027 冬季，無確切日期，可在 Steam、Epic Games Store 與 Stove 取得。此前《Windrose》因更新日期遲未確認而暫移出新品推薦，Ashlands 上線並評價穩定後將重新評估是否回列；目前 EA 版 Steam 台灣區售價 NT$ 488。"
    },
    {
      date: "2026-10-11",
      gameId: "",
      title: "《Chained Beasts》正式版 10/15（四天後）多平台同步上市，Day 1 登陸 Xbox Game Pass；Demo 壓倒性好評 97%（733 則）",
      body: "Featherweight Games 的 1~4 人合作角鬥士 Roguelike《Chained Beasts》確認 2026 年 10 月 15 日在 Steam（PC）、Xbox Series X|S、PS5 與 Nintendo Switch 同步上市，發售首日登陸 Xbox Game Pass（PC/主機）。正式版定價尚未公布，Steam 試玩版（Demo）累積 733 則評論、97% 壓倒性好評，知名實況主 IronPineapple 與 VaatiVidya 盛讚為「史上最佳試玩版之一」；玩法主軸是玩家與隊友以實體鎖鏈相連、在競技場中對抗怪物與 Boss，鎖鏈既是武器也是制約，考驗隊伍協調力。正式版口碑若達標，將評估加入新品推薦。"
    },
    {
      date: "2026-10-11",
      gameId: "",
      title: "「新品推薦」新增《SWAPMEAT》（多人RogueLike）；《Neon Abyss 2》1.0 上市整體好評 87% 但近期評價下滑，暫不列入",
      body: "多人RogueLike 新增《SWAPMEAT》（One More Game 開發，2026 年 6 月 17 日上線，Steam 特別好評 86%（307 則）；1~4 人線上合作第三人稱動作 Roguelite：邊戰邊割外星生物肢體裝到自身、即時組合進化 Build，隊友越多越瘋狂；NT$ 299，動態難度調整）。另《Neon Abyss 2》（Veewo Games，10/7 從 EA 正式推出 1.0，PC/PS5/Xbox/Switch 多平台）整體好評 87%（432 則），但近 30 天評價下滑至 78%（接近褒貶不一門檻），不符合本站評價標準，暫不列入新品推薦；首發 -20%（NT$ 262，原價 NT$ 328）持續至 10 月 22 日，有意購入者請自行評估。"
    },
    {
      date: "2026-10-08",
      gameId: "",
      title: "Steam 秋季特賣 2026 今日截止，多款遊戲折扣恢復原價；下週 10/15 雙重里程碑",
      body: "Steam 秋季特賣 2026（10/1~10/8）今日正式截止，以下新品推薦遊戲折扣已回復原價：《Scrap Mechanic》NT$ 376→NT$ 561、《Far Far West》NT$ 286→NT$ 358、《Stonewards》NT$ 183→NT$ 216、《GRAIN ROT》NT$ 129→NT$ 152、《Valheim》NT$ 583→NT$ 648、《Serpent's Gaze》NT$ 231→NT$ 308、《Shift at Midnight》NT$ 194→NT$ 216。下週重要里程碑：《迷霧封境 Enshrouded》1.0 正式版（PC + PS5/PS5 Pro）與《Chained Beasts》合作角鬥士 Roguelike（Demo 壓倒性好評 97%）同於 10 月 15 日上線；《不朽之樹》Steam Next Fest 試玩版（首次支援多人合作）則於 10 月 20 日凌晨起免費開放。"
    },
    {
      date: "2026-10-07",
      gameId: "",
      title: "Steam 秋季特賣 2026 明日（10/8）截止：七款推薦遊戲折扣最後一天",
      body: "Steam 秋季特賣 2026（10/1~10/8）明日截止，以下新品推薦遊戲的折扣為最後一天：《Serpent's Gaze》-25%（NT$ 231，原 NT$ 308）、《Scrap Mechanic》-33%（NT$ 376，原 NT$ 561）、《Far Far West》-20%（NT$ 286，原 NT$ 358）、《Stonewards》-15%（NT$ 183，原 NT$ 216）、《Grain Rot》-15%（NT$ 129，原 NT$ 152）、《Shift at Midnight》-10%（NT$ 194，原 NT$ 216）、《Valheim》-10%（NT$ 583，原 NT$ 648）。有意入手任一款的玩家請把握今日最後機會，特賣截止後恢復原價。另預告：《迷霧封境 Enshrouded》1.0 正式版將於 10 月 15 日上線（PC + PS5），《Chained Beasts》角鬥士 Roguelike 同日多平台發售並首日登陸 Xbox Game Pass（Demo 壓倒性好評 97%）；《不朽之樹》Steam Next Fest 試玩版將於 10 月 20 日起免費開放（首次支援多人合作）。"
    },
    {
      date: "2026-10-06",
      gameId: "",
      title: "「新品推薦」輪替：新增《Serpent's Gaze》（多人RogueLike），移出《殺戮尖塔 2》與《The Spell Brigade》",
      body: "多人RogueLike 新增《Serpent's Gaze》（Feeble Minds 開發，Coffee Stain Studios 老將首作；1~4 人合作第三人稱 Soulslike + Roguelite，古埃及沙漠秘境為背景，手工打造精緻關卡搭配「詛咒（Curse）」系統讓每次遊玩不同；875 則評論特別好評 89%，2026 年 5 月 25 日搶先體驗上線；Steam 秋季特賣（截至 10/8）現以 -25% 促銷至 NT$ 231，原價 NT$ 308，史低同為 NT$ 231）。移出《殺戮尖塔 2》（EA 上線已逾 7 個月，Steam 整體評論因多波評論轟炸持續受影響，暫移出、待大型新內容（Act 2 替代生態區、新角色、實驗性模式）正式推送後重新評估）；移出《The Spell Brigade》（上市逾 6 個月，86% 為推薦列表中最低好評率，由《Serpent's Gaze》接替）。"
    },
    {
      date: "2026-10-04",
      gameId: "grainrot",
      title: "《Grain Rot》Deep Layers Update（Patch 1.1，9/24）正式上線：Expedition Mode 與 Rainbow Ward 全新生態區",
      body: "Beck & Branch Games 於 9 月 24 日正式推出《GRAIN ROT》首個重大內容更新（Patch 1.1）：新增「Expedition Mode（遠征模式）」與全新「Rainbow Ward 生態區」，為 EA 上市（8/7）以來最大規模的內容擴充。隨後 Patch 1.11（9/28）加入新敵人「Corrupted Builder（腐化建造者）」並帶來 19 項穩定性修正（電梯機制優化、戰利品箱調整）；Patch 1.12（9/29）新增地下城跑分時間戳記、修正感染系統崩潰問題；Patch 1.13（9/30）修正手把操作導航、存檔刪除與小船顏色顯示問題。下一個計畫更新為萬聖節更新（Halloween Update），預計 10 月推出，將開放 Outpost 第三層與全新任務線；Steam 秋季特賣（10/1~10/8）同步 -15% 促銷中（NT$ 129）。整體評論達 2,000+ 則，好評率維持 88%（特別好評）。"
    },
    {
      date: "2026-10-04",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》9 月電子報：大型新內容積極內測中，含實驗性模式、Act 2 替代生態區與新角色",
      body: "Mega Crit 於 9 月 25 日發布《殺戮尖塔 2》電子報，確認團隊已從歐洲假期返回並全速投入開發：目前正在積極內部測試多項「大型期待新內容」，包含實驗性遊戲模式（Experimental Game Modes）、Act 2 替代生態區（Alternate Act 2 Biome）及新角色（New Characters），但截至 10 月初仍無具體更新時間表。開發組表示「進度比外界預期的更快，目前不少功能已進入內測階段」。截至 10 月初，最新正式 Beta 版本仍為 v0.111.0（8/13），整體英語評論好評率維持 91%（66,000+ 則），Metacritic 媒體評分維持 90。"
    },
    {
      date: "2026-10-03",
      gameId: "forsworn",
      title: "《Forsworn》v1.0.20（9/29）：Artifact 自動記憶上次選擇、無盡排行榜可在暫停選單查閱",
      body: "Resummon Studios 於 9 月 29 日推出 v1.0.20，帶來兩項實用 QoL 改善：Artifact（神器）選擇現可自動記憶玩家上次配置，建立新隊伍時自動帶入，省去重複選擇時間；無盡模式（Endless Mode）排行榜現可直接從暫停選單中查閱，無需離開當前遊玩。另含圖像優化與多項 Bug 修正。Steam 評論好評率持續維持特別好評水準，2026 年 11~12 月預計推出首位免費新英雄。"
    },
    {
      date: "2026-10-03",
      gameId: "",
      title: "「新品推薦」輪替：新增《The Spell Brigade》（多人RogueLike），移出《Windrose》",
      body: "多人RogueLike 新增《The Spell Brigade》（Righteous Hammer Games 開發，2026 年 4 月 29 日 1.0 正式版）：最多 4 人線上合作彈幕生存 Roguelite（Bullet Heaven），EA 期間銷量突破百萬份，1.0 上市後 Steam 整體評論達 5,038 則（特別好評 86%）；Steam 秋季特賣（截至 10/8）現以 -33% 折扣促銷中（NT$ 157，原價 NT$ 235）。多人生存類移出《Windrose》（EA 中、首個重大更新「Ashlands」目標秋季 2026 但仍無確切日期），待 Ashlands 更新上線、評價穩定後重新評估是否回列。"
    },
    {
      date: "2026-10-02",
      gameId: "",
      title: "Steam 秋季特賣 2026（10/1~10/8）：多款推薦遊戲同步折扣，Stonewards 創 Steam 台灣區史低 -15%",
      body: "Steam 秋季特賣 2026 自 10 月 1 日起至 10 月 8 日止，多款新品推薦遊戲同步參與折扣：《Scrap Mechanic》-33%（NT$ 376）、《Far Far West》-20%（NT$ 286）、《Stonewards》-15%（NT$ 183，為 Steam 台灣區新歷史低點，突破先前 -10% NT$ 194 的紀錄）、《GRAIN ROT》-15%（NT$ 129）、《Valheim》-10%（NT$ 583）、《Windrose》-10%（NT$ 439）、《Shift at Midnight》-10%（NT$ 194）。特賣截止日為 10 月 8 日，有意購入的玩家請把握時機。"
    },
    {
      date: "2026-09-29",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.11 推送：效能大幅改善、計時狀態血條顯示、刺客 Rush 起手潛行",
      body: "Leyline 於 9 月 29 日推出試玩版第十一次更新 Patch 0.5.11：大幅改善「效果彈射物（effect projectiles）」的渲染效能，對部分後期無盡組合效能提升最為明顯；修正遺物重複出現 Bug、裂縫封印（Rift Seal）更新顯示異常；新增計時類狀態效果（Stealth、Stun、Damage Immunity 等）於血條上顯示剩餘時間；平衡調整方面，刺客（Assassin）Rush 技能現在戰鬥開始時自動獲得 5 秒潛行。完整版開發同步推進：新陰影系統、森林生態區與新生態區美術優化、新英雄持續開發；Demo 繼續以維護模式運行，正式版目標 2027 年上市前規劃封閉 Beta 測試。"
    },
    {
      date: "2026-10-01",
      gameId: "enshrouded",
      title: "《迷霧封境》1.0（10/15）正式確認新內容：9 款全新咒術、釣魚全面重做、新生態區；Xbox 延至 2027 春季",
      body: "Keen Games 正式揭露《Enshrouded》1.0（2026/10/15 PC + PS5/PS5 Pro 同步上市）詳細內容：新增 9 款咒術（含暴風雪 Blizzard、球狀閃電 Ball Lightning）與新召喚系——火、冰、雷三屬性圖騰及虛空骷髏（Hollow Skeleton）；Fell Dragon Youngling 降至地面，近戰玩家不再需先震暈才能攻擊；釣魚系統全面重做，魚餌現以所在生態區為主要來源；新增生態區、敵人種類與裝甲套裝；並針對中低階電腦進行效能優化。Xbox Series X|S 版因品質與技術複雜度需更多時間打磨，目標 2027 年春季推出。EA 期間累積超過 500 萬玩家；Steam 台灣區售價 NT$ 779，尚無折扣。"
    },
    {
      date: "2026-10-01",
      gameId: "subnautica2",
      title: "《深海迷航 2》Update 2.0 確認：收藏者利維坦巢穴作為新探索區域，加入全新載具（Chassis）",
      body: "Unknown Worlds 公布《Subnautica 2》下一個大版本（Update 2.0）的重點方向：以「收藏者利維坦（Collector Leviathan）」的巢穴作為全新探索區域，帶來新生物種類與新資源；同時加入一款呼應社群期待的全新載具（Chassis，設計方向尚未完整披露）。自 9 月 1 日 Buddy System Hotfix 1 後，開發重心已轉向 Update 2.0 的建構；正式發布時程尚未確認，預計 2026 年底前後。Steam 台灣區售價 NT$ 699，整體評價持續維持 90%（特別好評）。"
    },
    {
      date: "2026-09-28",
      gameId: "",
      title: "《Enshrouded》1.0 正式版確認 10/15 上市，登陸 PC 與 PS5，最多 16 人合作",
      body: "Keen Games《Enshrouded》（迷霧封境）確認 2026 年 10 月 15 日推出 1.0 正式版，同日登陸 Steam（PC）與 PlayStation 5；Xbox Series X|S 版本另定，目標 2027 年春季。《Enshrouded》為最多 16 人合作的生存動作 RPG，玩家在霧氣籠罩的世界中採集資源、建造基地、升級技能並探索地牢；歷經約 2 年半搶先體驗（2024 年 1 月上線），目前累積 49,200+ 則評論（特別好評 86%）。1.0 將加入完整劇情終章、新 Boss 與新地區。Steam 台灣區目前售價 NT$ 779（尚無折扣）。"
    },
    {
      date: "2026-09-26",
      gameId: "grainrot",
      title: "《Grain Rot》限時 -15% 特賣今日截止，回復原價 NT$ 152",
      body: "《GRAIN ROT》於 2026 年 9 月 21 日展開的限時 -15% 特賣（NT$ 129）已於 9 月 26 日截止，遊戲回復 Steam 台灣區原價 NT$ 152。此次為上市（8/7）以來首次折扣活動，也是目前 Steam 台灣區的歷史低點（-15%，NT$ 129）；下一波折扣時間未定，有意購入的玩家可先加入願望清單等候。首個重大更新「Deep Layers Update」與萬聖節更新仍持續開發中。"
    },
    {
      date: "2026-09-25",
      gameId: "valheim",
      title: "《Valheim》Patch 1.0.16（9/25）：修正 Deep North 地形回滾、突襲過多、成就無法解鎖等多項問題",
      body: "Iron Gate 於 9 月 25 日推出 Patch 1.0.16：修正 Deep North 地形修改（Terrain Deformation）在卸載區域後有時發生回滾的 Bug；修正突襲敵人生成數量過多的問題；修正多項成就無法解鎖的情況，包含移除《The Gourmet》成就中原本無法取得的「Blue Mushroom」；修正道具展示架（Item Stand）上物品變體無法正確顯示的問題。這是 1.0 正式版上市（9/9）以來的第六波修補，Steam 整體評價持續維持壓倒性好評 94%（261,000+ 則）。"
    },
    {
      date: "2026-09-24",
      gameId: "forsworn",
      title: "《Forsworn》開發者公布後續路線圖：11~12 月首位免費新英雄與4人合作強化，2027年推出資料片",
      body: "Resummon Studios 開發者 Dat 公布《Forsworn》後續開發計畫：2026 年 11~12 月將推出首位免費新英雄並進一步強化四人合作（4-player co-op）體驗；2027 年 1 月再加入第二位免費新英雄；2027 年 4~5 月推出付費資料片，帶來全新地圖、戰鬥遭遇、神秘事件、多樣化敵人與 Boss、新道具、祝福系統、更高難度等豐富新內容，另含額外可玩英雄。開發者表示：「這是一段令人難以置信的旅程，我從未料到自己的第一款遊戲能被如此多人遊玩並喜愛。」Steam 評論已成長至 299 則（89% 特別好評）；首發 -20% 折扣（NT$ 256，原價 NT$ 320）今日（9/24）截止，有意購入請把握最後機會。"
    },
    {
      date: "2026-09-23",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.10 推送：首次內部雙人合作試玩，修正多件裝備屬性更新異常",
      body: "Leyline 於 9 月 23 日推出試玩版第十次 Demo Patch（0.5.10），以 Bug 修復為主：修正 Warrior's Greataxe、Tank's Tower Shield、Vanguard's Bracelet、Assassin's Hood、Duelist's Foil、Mage's Wand、Mystic's Orb 等多件裝備僅於戰鬥開始時更新屬性加成的問題；修正 Trial 事件結果畫面不顯示獎勵的問題；修正 1v1 Trial 遺物與道具選擇標題不一致問題。本次最大亮點為開發團隊同步揭露：本週已進行首次雙人合作（2-player co-op）模式內部試玩（studio-internal playtest），命中回饋、衝刺/停頓視覺效果持續優化；Demo 持續維護模式，完整版開發穩步推進，預計 2027 年上市前規劃封閉 Beta。"
    },
    {
      date: "2026-09-22",
      gameId: "neverwither",
      title: "《不朽之樹》加入 2026 多人遊戲節，正式揭露 P2P 與官方伺服器雙模式多人規劃",
      body: "Geo Seed Games 宣布《不朽之樹》加入「2026 Multiplayer Games Fest」Steam 展示，並借此正式揭露完整多人規劃：上市後支援 P2P 連線（小型私人冒險，玩家可自訂規則）與官方伺服器（Dedicated Servers，支援更多玩家同時上線，提供公會 Clan 組建與領地 Territory 系統）兩種模式。即將開放的 10 月 Steam Next Fest Demo（10/20 起）將首次支援 P2P 多人遊玩，玩家可邀請好友一同探索 Edda 大陸、合作或對抗。距 Demo 約剩一個月，正式上市日期仍為 TBA。"
    },
    {
      date: "2026-09-21",
      gameId: "forsworn",
      title: "《Forsworn》v1.0.18 QoL Patch 上線：英雄與 UI 動畫加速選項，首發折扣 9/24 截止",
      body: "Resummon Studios 於 9 月 21 日推出 v1.0.18 QoL Patch：新增「更快玩家速度（Faster Player Speed）」選項，可在遊戲設定中開啟/關閉英雄動畫與 UI 動畫加速，讓習慣快節奏操作的玩家更流暢；另含多項 Bug 修正。目前 Steam 評論持續成長（89% 特別好評），首發 -20% 折扣（NT$ 256，原價 NT$ 320）將於 2026 年 9 月 24 日截止，有意購入的玩家請把握最後機會。"
    },
    {
      date: "2026-09-21",
      gameId: "stonewards",
      title: "《Stonewards》Hotfix 0.2.2 推出：黃金戒指倍率上限設定、多人重加入存檔完整修正",
      body: "Banana Tiger Studio 於 9 月 21 日推出 Hotfix 0.2.2，修正重大 9 月更新後回報的問題：平衡調整方面，黃金戒指（Gold Ring）的最大倍率上限設為 200x，防止無限堆疊；Bug 修復方面，修正多人模式中已有玩家正在被 Revive Bed 復活時仍出現 Game Over 畫面的問題，以及玩家重新加入多人局時戒指重擲次數（Ring Rerolls）、跳過次數（Skips）、隊伍魔法書加成（Team Tome Bonuses）和擊殺累積最大生命等數值不正確還原的問題。Steam 評論持續 94%（特別好評）。"
    },
    {
      date: "2026-09-18",
      gameId: "forsworn",
      title: "《Forsworn》v1.0.17 推送：新增「2 Hero Party」功能，玩家可選擇以 2 人小隊起跑",
      body: "Resummon Studios 於 9 月 18 日推出 v1.0.17，新增「2 Hero Party」選項——玩家現可在起跑時選擇以 2 人或 3 人英雄小隊展開冒險（先前固定 3 人），讓策略配置更為靈活，同時含多項修正與穩定性改善。Steam 評論已成長至 279 則、好評率 89%（特別好評）；首發 -20% 折扣（NT$ 256）截止 9/24，有意購入的玩家請把握最後倒數。"
    },
    {
      date: "2026-09-21",
      gameId: "grainrot",
      title: "《Grain Rot》展開限時 -15% 特賣（NT$ 129），截止 2026 年 9 月 26 日",
      body: "《GRAIN ROT》在 Steam 台灣區展開限時 -15% 特賣，現價 NT$ 129（原價 NT$ 152），截止日期為 2026 年 9 月 26 日。這是 2026 年 8 月 7 日上市以來的第一次折扣活動；截至目前評論數已成長至 1,879 則，好評率維持 88%（特別好評）、近 30 天 87%；有意購入的玩家請把握機會，首個重大更新「Deep Layers Update」與萬聖節更新均計劃近期推出。"
    },
    {
      date: "2026-09-18",
      gameId: "valheim",
      title: "《Valheim》1.0 連推 Patch 1.0.14（9/17）與 1.0.15（9/18）：地形重疊效能修正",
      body: "Iron Gate 於 1.0 正式版上市後繼續快速修補：Patch 1.0.14（9/17）新增按鍵設定音樂相關調整與多項 Hotfix；Patch 1.0.15（9/18）修復一個導致部分玩家出現「地形重疊（duplicated terrains）」並造成效能下降的問題，受影響玩家需手動進行地形操作（Terrain Deformation）以消除殘留接縫。目前 Steam 整體評價持續維持壓倒性好評 94%（261,000+ 則）。"
    },
    {
      date: "2026-09-16",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.9 推送：第九次週更，縮減規模、加強可行策略選擇",
      body: "Leyline 推出試玩版第九次平衡更新 Patch 0.5.9，以數值微調（numbers-only）為主：對道具、遺物、職業修改器（Class Modifiers）與表現不佳的英雄專精進行強化，目標在各遊戲模式中擴大玩家的可行策略；開發團隊同步表示已開始「縮減每次 Patch 規模」，以將開發重心集中於完整版（1.0）上市準備。Demo 持續進入維護模式，正式版目標 2027 年，上市前規劃封閉 Beta 測試。"
    },
    {
      date: "2026-09-15",
      gameId: "forsworn",
      title: "《Forsworn》v1.0.16 地圖繪製 Patch 上線：玩家可在世界地圖自由繪圖、多項 Bug 修正",
      body: "Resummon Studios 於 9 月 15 日推出 v1.0.16「Map Drawing Patch」：新增玩家可在世界地圖上自由手繪的功能；「無盡模式」於關卡中目標欄新增剩餘波次顯示；Bug 修正包含「黑暗死靈法師（Dark Necromancer）」以援軍身分登場時不再在出現當回合就攻擊或召喚部下、其死亡時不再觸發額外敵方回合、英雄讀取存檔後不再以死亡狀態出現，以及 Panther 的 Death Grasp 技能現可於 Act 3 地穴墓碑（Crypt Tomb）處被淨化等；上市首發 -20% 折扣（NT$ 256）截止 9/24。Steam 整體評論持續成長，好評率仍在特別好評水準。"
    },
    {
      date: "2026-09-17",
      gameId: "stonewards",
      title: "《Stonewards》重大 9 月更新正式上線：傭兵系統、每週排行榜與大量新裝備",
      body: "Banana Tiger Studio 宣告中的重大 9 月更新正式上線：玩家現可在 Hub 中雇用傭兵（Mercenaries）協助探索，特別適合單人玩家；新增每週排行榜（Weekly Leaderboard）供玩家以跑分競技；大量新裝備加入——武器含釘錘（Mace）、傳奇弓（Legendary Bow）、傳奇小斧（Legendary Small Axe）與雙小斧（Double Small Axe）；新戒指含爆炸戰鬥範圍、魔法範圍、格擋治療與挖掘速度；升級書新增羅盤範圍、隊伍攻擊、隊伍最大生命、珍貴寶物與鍛造加成；同步進行多項平衡調整（永久黃金升級與黃金戒指改為乘法累計）。Steam 評論達 800 則，好評率持續維持 94%（特別好評）。"
    },
    {
      date: "2026-09-17",
      gameId: "subnautica2",
      title: "《深海迷航 2》Buddy System Hotfix 1（9/1）與後續修補（9/3）：Axum 渦輪修復、近距語音改 PTT",
      body: "Unknown Worlds 於 9 月 1 日推出 Buddy System Hotfix 1，修正 Axum Powerplant Turbine 無法恢復問題、Proximity Chat（近距語音）改為按鍵通話（Push-to-Talk）模式、基地牆架退款返還，以及多項合作遊玩、生物、UI 與穩定性修正；9 月 3 日發布後續修補，進一步修正受影響 Turbine 資料。目前公開版本為 Hotfix 1 穩定版；Steam 近 30 天好評率持續維持 90%（特別好評）。"
    },
    {
      date: "2026-09-16",
      gameId: "forsworn",
      title: "《Forsworn》公布 Act 2 開發計畫：2027 年 1 月中旬開放 Playtest，含 Draft 新模式",
      body: "Resummon Studios 公布《Forsworn》後續開發路線：Act 2 預計 2027 年 1 月中旬開放 Playtest，帶來 20 場全新遭遇、50+ 種新敵人，以及靈感源自卡牌遊戲的全新「Draft 模式」（玩家可組建強力新隊伍直接從 Act 2 出發，無需重跑 Act 1）。首發 -20% 折扣（NT$ 256，原價 NT$ 320）截止 9 月 24 日，有意購入的玩家請把握最後倒數。"
    },
    {
      date: "2026-09-16",
      gameId: "",
      title: "《Chained Beasts》確認 10/15 多平台同步上市，首日登陸 Xbox Game Pass",
      body: "Featherweight Games 的 1~4 人合作角鬥士 Roguelike《Chained Beasts》確認 2026 年 10 月 15 日在 Steam、Xbox Series X|S、PS5 與 Nintendo Switch 同步上市，並於發售首日登陸 Xbox Game Pass（PC/主機）。Steam 試玩版累積 683 則評論、97% 壓倒性好評，知名實況主 IronPineapple 與 VaatiVidya 盛讚為「史上最佳試玩版之一」。正式版口碑若達標，將優先評估加入新品推薦。"
    },
    {
      date: "2026-09-16",
      gameId: "",
      title: "《Chained Beasts》合作角鬥士 Roguelike 確認延期至 2026 年 10 月 15 日",
      body: "原定 2026 年 9 月 10 日在 Steam 上市的 1~4 人合作角鬥士 Roguelike《Chained Beasts》（澳洲獨立工作室 Featherweight Games 開發）已確認延期：Steam 頁面現顯示正式上市日為 2026 年 10 月 15 日（Coming Soon）。本作試玩版曾獲壓倒性好評 98%（509 則），上市前累積 12.5 萬+ 願望清單；玩家與隊友以實體鎖鏈相連，在競技場中對抗怪物與 Boss，鎖鏈既是武器也是制約，考驗隊伍協調力；知名實況主 IronPineapple 與 VaatiVidya 試玩後盛讚為「史上最佳試玩版之一」。正式版若口碑達標，將優先評估加入新品推薦。"
    },
    {
      date: "2026-09-15",
      gameId: "valheim",
      title: "《Valheim》1.0 上市後推出 Hotfix 1.0.10 & 1.0.12：Deep North 鎧甲維修、崩潰修正",
      body: "Iron Gate 於 9 月 11 日（1.0 上市後約 48 小時）推出兩波熱修復：Hotfix 1.0.10（全平台）修正 Deep North 重甲無法維修、Boss 生成、物品架、伺服器黑白名單與成就相關 Bug；Hotfix 1.0.12（Steam 優先，後續推送至全平台）進一步修正更多崩潰問題並優化跨平台連線相容性。Switch 2 版本因平台認證流程，1.0.12 修復將於後續更新補上。Steam 整體評價維持壓倒性好評 94%（261,000+ 則），近 30 天 85%（6,996 則）。"
    },
    {
      date: "2026-09-15",
      gameId: "sephiria",
      title: "《Sephiria》Steam 台灣區售價由 NT$ 268 調漲至 NT$ 343",
      body: "1.0 正式版（2026 年 7 月 31 日）上市後，《Sephiria》在 Steam 台灣區售價已從 NT$ 268 上調至 NT$ 343（調幅約 28%）。英語評論已成長至壓倒性好評 96%（2,731 則，近 30 天 95%），整體口碑依然亮眼；欲購入的玩家應留意售價調整。"
    },
    {
      date: "2026-09-15",
      gameId: "stonewards",
      title: "《Stonewards》「重大 9 月更新」截至 9/15 仍未上線；評論成長至 800 則，好評率 94%",
      body: "Banana Tiger Studio 宣告中的「重大 9 月更新」截至 9 月 15 日仍未推出；開發商確認除主要新功能外，亦持續評估玩法、平衡與整體打磨等社群要求，更新「即將推出」。Steam 評論已從上市初 527 則大幅成長至 800 則，好評率由壓倒性好評 95% 略降至特別好評 94%，整體口碑依然穩健。"
    },
    {
      date: "2026-09-15",
      gameId: "forsworn",
      title: "《Forsworn》上市 5 天連出 4 波 Patch（v1.0.12~v1.0.15），評論成長至 141 則、93% 特別好評",
      body: "2026 年 9 月 10 日上市的回合制戰術 Roguelite RPG《Forsworn》開發商持續快速響應玩家回饋：v1.0.13（9/11）新增 Gamepad 右搖桿鏡頭旋轉、Upgrade Sites 顯示升級代幣說明、提升敵人移動路徑亮度、修正 Jailor 監獄永久困住英雄 Bug；v1.0.14（9/12）加入可切換的永久敵人血條顯示、更清楚的多人 Ping 說明與語言選擇按鈕；Simmon 吸血鬼 Hotfix（9/13）修正從第 2 回合起行動完全鎖定的嚴重 Bug；v1.0.15（9/14）新增多人回合指示器、永久英雄血條、更快的開箱動畫，並修正多項技能與物品異常。Steam 評論已成長至 141 則，好評率 93%（特別好評）。首發 -20% 折扣（NT$ 256，原價 NT$ 320）截止 9/24，有意購入的玩家請把握時機。"
    },
    {
      date: "2026-09-14",
      gameId: "",
      title: "「新品推薦」輪替：《Forsworn》補入多人RogueLike，《Valheim 1.0》加入多人生存",
      body: "多人RogueLike 推薦輪替：《Rotwood》（Klei Entertainment，2026 年 3 月 3 日正式版，上市已逾 6 個月）移出，由同月 9 月 10 日正式上市的《Forsworn》（Resummon Studios，1~4 人合作回合制戰術 Roguelite RPG，6 英雄×3 子職業、150+ 道具與 200+ 技能，上市初期獲 93% 特別好評）取代。多人生存新增《Valheim 1.0》（Iron Gate，2026 年 9 月 9 日正式版，歷經五年搶先體驗後推出含 Deep North 冰封北境終章、全平台跨平台連線，首日峰值 160,000 人、壓倒性好評 94%、Metacritic 90）。"
    },
    {
      date: "2026-09-11",
      gameId: "scrapmechanic",
      title: "《Scrap Mechanic》Patch 1.0.6 上線（9/11）：修復存檔異常，部分子版本曾短暫回滾",
      body: "Axolot Games 於 9 月 11 日推出 Patch 1.0.6，修正多項問題。更新期間一個子版本因引發嚴重存檔損毀問題（save file corruption）而緊急回滾，開發商同步提供備份還原說明；正式修復版本已確認上線穩定。Steam 整體評價維持特別好評 90%（47,500+ 則）。"
    },
    {
      date: "2026-09-09",
      gameId: "",
      title: "《Valheim》1.0 今日正式上市：Deep North 終章、跨平台登陸四大平台、Metacritic 90",
      body: "Iron Gate《Valheim》歷經五年以上搶先體驗，於 2026 年 9 月 9 日推出 1.0 正式版（Coffee Stain Publishing 發行）。1.0 帶來全新終章生態區「Deep North（冰封北境）」（40+ 種新武器、10+ 種新生物、80+ 種可建造組件、完整故事結局），並首度支援全平台跨平台連線（PC/Xbox/PS5/Switch 2，最多 10 人合作）。1.0 首日峰值達 160,000 人同時在線，Metacritic 90，Steam 評論突破 250,000 則（壓倒性好評 94%），是 2026 年生存類最受矚目的里程碑發布。"
    },
    {
      date: "2026-09-12",
      gameId: "shiftatmidnight",
      title: "《Shift at Midnight》上市首發 -10% 折扣結束，回復原價 NT$ 216",
      body: "《Shift at Midnight》在 Steam 的 -10% 首發折扣（NT$ 194）已結束，遊戲回復原價 NT$ 216。此次首發折扣為 Steam 台灣區歷史低點（lowCut -10%，2026-07-22）；Q4 2026 預計推出免費大型「ENDLESS MODE」更新，帶來獨佔顧客、武器、陷阱與怪物。整體評價持續維持特別好評 94%（4,359 則）。"
    },
    {
      date: "2026-09-11",
      gameId: "farfarwest",
      title: "《Far Far West》Frostburn 上市促銷（-20%）結束，價格回復 NT$ 358",
      body: "Evil Raptor《Far Far West》配合首個重大更新「Frostburn」（8/27 上線）的兩週特賣（-20%，NT$ 286）已告結束，遊戲回復 EA 原價 NT$ 358。此折扣為 Steam 台灣區歷史低點（lowCut -20%，2026-08-27）；下次特賣時間未定，有意購入的玩家可先加入願望清單等候。遊戲整體評價持續維持壓倒性好評 96%（36,000+ 則）。"
    },
    {
      date: "2026-09-11",
      gameId: "stonewards",
      title: "《Stonewards》宣告中的「重大 9 月更新」截至今日仍未上線，開發持續進行中",
      body: "Banana Tiger Studio 稍早宣告的《Stonewards》重大 9 月更新截至 9 月 11 日仍未推出；開發商確認除主要公告功能外，亦持續評估社群要求的更多改善，包含玩法、平衡與整體打磨，更新即將推出。Steam 評價持續維持壓倒性好評 95%。"
    },
    {
      date: "2026-09-11",
      gameId: "grainrot",
      title: "《Grain Rot》「Deep Layers Update」截至 9/11 仍未上線，萬聖節更新計畫 10 月推出",
      body: "Beck & Branch Games《Grain Rot》首個重大內容更新「Deep Layers Update」截至 9 月 11 日仍未上線（Patch 1.09 為最新版本）。開發商（兩人小組）持續確認更新「即將推出」，預計帶來全新深層生態系與數種新敵人。萬聖節更新（Halloween Update）計劃 10 月推出，將開放 Outpost 第三層與新任務線。Steam 整體評論 1,764 則，好評率 88%（特別好評）。"
    },
    {
      date: "2026-09-10",
      gameId: "neverwither",
      title: "《不朽之樹》發布全新遊玩預告片，揭露狂風高地更多場景與神殿建造擴充",
      body: "Geo Seed Games 於 9 月上旬發布最新遊玩預告片（New Gameplay Trailer），進一步展示第二區域「狂風高地（Windhowl Plateau）」：Grand Arena 競技場、火山坑地帶、雪山礦坑等多元場景，以及神殿建造系統大幅擴充（多主題裝飾與新設施、可規劃房間配置並設置防禦以抵禦入侵者）。Steam Next Fest October 2026 正式日期確認為 10/19~10/26 PDT（台灣時間 10/20 凌晨起），Demo 將首次支援多人連線合作並可遊玩翠綠谷區域，正式上市日期仍為 TBA。"
    },
    {
      date: "2026-09-10",
      gameId: "stonewards",
      title: "《Stonewards》Hotfix 0.1.8（8/26）：多人波次暫停機制上線，「重大 9 月更新」尚未發布",
      body: "Banana Tiger Studio 於 8 月 26 日推出 Hotfix 0.1.8：新增多人波次暫停機制（全員選完升級後須等待任一玩家按繼續才開始下波）、敵人卡關時自動脫離追擊、進度自動備份最多 20 份本地存檔（防止雲端同步異常）、修復 Bed 復活相關 Bug。截至 9/10，開發團隊宣布中的「重大 9 月更新」仍未上線；Steam 評價持續維持壓倒性好評 95%。"
    },
    {
      date: "2026-09-09",
      gameId: "guildrun",
      title: "《Guildrun》Patch 0.5.7 & 0.5.8 推送，開發重心正式轉向完整版（1.0）開發",
      body: "Leyline 相繼推出試玩版 Patch 0.5.7（9/1）與 0.5.8：0.5.7 新增戰鬥結束後於 Red Rift 畫面顯示歷史最高連勝數與總勝場數，修正 Shard Maximizer 計算邏輯及多項效能問題；0.5.8 修復 Acceleration Prism 機制、對已死亡單位施加狀態效果的 Bug、視覺特效異常與任務進度上限問題。開發團隊同步宣告正「緩步進入一個新階段，Demo 內容將維持現狀，開發重心轉移至完整版本（1.0）」；Demo 後續僅提供維護性更新，正式版上市前規劃封閉 Beta 測試。"
    },
    {
      date: "2026-09-09",
      gameId: "windrose",
      title: "《Windrose》Steam 首發 -10% 折扣結束，回復原價 NT$ 488",
      body: "《Windrose》在 Steam 的 -10% 首發折扣（NT$ 439）已告結束，遊戲回復原價 NT$ 488。首個重大更新「Ashlands」計劃最早 10 月底前後推出，帶來新生態區與玩法進化，屆時或有機會搭配折扣活動。"
    },
    {
      date: "2026-09-08",
      gameId: "scrapmechanic",
      title: "《Scrap Mechanic》Steam -33% 特賣結束，回復原價 NT$ 561",
      body: "《Scrap Mechanic》於 Steam 展開的 -33% 限時特賣（8/29 起，現價 NT$ 376）已結束，遊戲回復 1.0 正式版原價 NT$ 561。下次特賣時間未定，有意購入的玩家可先加入願望清單等候。"
    },
    {
      date: "2026-09-07",
      gameId: "",
      title: "「新品推薦」輪替：補入《Rotwood》（多人RogueLike）與《Shift at Midnight》（多人生存）",
      body: "本次輪替移出《Tears of Metal》（割草 Roguelike EA，好評率趨穩於 85%，由更高評分新作取代）與《Funnel Runners》（多人生存逃脫，好評率降至 83% 接近門檻）；補入《Rotwood》（Klei Entertainment，4 人合作近戰 Roguelike，2026 年 3 月 3 日正式版，特別好評 90%、2,213 則，台灣 NT$ 421）及《Shift at Midnight》（深夜加油站合作恐怖推理生存，1~3 人線上合作，2026 年 7 月 22 日上線，特別好評 94%、4,359 則，現售 NT$ 194）。"
    },
    {
      date: "2026-09-05",
      gameId: "grainrot",
      title: "《Grain Rot》首個重大更新「Deep Layers Update」預計 9 月推出，新增生態系與新敵人",
      body: "《GRAIN ROT》開發商 Beck & Branch Games 預告首個重大內容更新「Deep Layers Update」預計 9 月發布，將新增一個全新生態系及數種新敵人，為 EA 上市（8/7）以來規模最大的一次更新。上一更新 Patch 1.09 修正了羅盤物品校準、Vibe Modulator 廢料值與視覺效果效能問題。Steam 評論數持續穩定成長至 1,719 則，整體好評率維持 88%（特別好評）。"
    },
    {
      date: "2026-09-02",
      gameId: "guildrun",
      title: "《Guildrun》週更 Patch 0.5.6（8/25）後暫停，開發團隊部分成員休假中",
      body: "Leyline《Guildrun》試玩版的週更節奏自 8 月 25 日 Patch 0.5.6 後暫時中斷（開發商於 0.5.6 公告中已提及「部分團隊成員已開始休假」）；截至 9/2 未見 Patch 0.5.7 釋出。Steam 試玩版持續維持特別好評水準，試玩版仍免費對外開放，正式版目標上市年份為 2027 年。"
    },
    {
      date: "2026-09-01",
      gameId: "neverwither",
      title: "《不朽之樹》8/28 公告：10月20日 Steam Next Fest Demo 開放，首次支援多人連線合作",
      body: "Geo Seed Games 於 2026 年 8 月 28 日發布新玩法預告片並公告：《不朽之樹》將參加 Steam Next Fest 10 月展，Demo 定於 2026 年 10 月 20 日向所有玩家免費開放，並首次加入多人連線合作（Online Multiplayer Co-op）功能；可遊玩首個區域「翠綠谷（Verdant Valley）」，開發商已針對大眾測試進行進一步優化。正式上市日期仍為 TBA。"
    },
    {
      date: "2026-09-01",
      gameId: "scrapmechanic",
      title: "《Scrap Mechanic》Steam 展開 -33% 特賣（NT$ 376）",
      body: "《Scrap Mechanic》於 Steam 展開 -33% 限時特賣，現價 NT$ 376（原價 NT$ 561）；此為 2026 年 7 月 25 日 1.0 完整版推出後的首次重大折扣。遊戲歷經 10 年搶先體驗後於 7/25 推出包含完整故事線「Drilling Thunder」第二章的 1.0 版本，Steam 整體評價 90%（特別好評，47,500+ 則）。"
    },
    {
      date: "2026-08-21",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》公布後續開發路線：大型穩定性更新、Build 製作深度、印記協同與 Meta 進度重塑",
      body: "Paper Cult 於 8 月 21 日發布開發路線圖，後續優先推進「大型穩定性更新（Large Stability Push）」，接著重塑 Build 製作代理機制（Build-Crafting Agency）、印記（Emblem）協同效果與 Meta 進度（Metaprogression），旨在讓每次通關的裝備選擇更具意義；以上更新均尚未上線，仍在積極開發中。截至 8 月 27 日，v0.14.58630 仍為最新穩定版本，跨平台（Crossplay）功能繼續停用於主分支。"
    },
    {
      date: "2026-08-14",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》Patch v0.14 推送：修復多人 Elite/Boss HP 去同步及多項連線問題",
      body: "Paper Cult 於 8 月 14 日推出 Patch v0.14.58630，修復多人連線去同步問題：精英敵人與 Boss 血量不再在客戶端間去同步、威脅等級（Threat Levels）與戰役地圖（Campaign Map）同步異常修正、「飛天符石（Triskeles flying away）」與 Boss 在空中生成等連線異常行為修正；跨平台（Crossplay）功能仍停用於主分支。"
    },
    {
      date: "2026-08-28",
      gameId: "farfarwest",
      title: "《Far Far West》配合「Frostburn」上線展開 -20% 兩週特賣，NT$ 286 創 Steam 台灣區史低",
      body: "Evil Raptor 配合 8 月 27 日「Frostburn」更新正式上線，對《Far Far West》展開為期約兩週的限時特賣（-20%，現價 NT$ 286，原價 NT$ 358），為 Steam 台灣區歷史低價新紀錄（前低 NT$ 322，-10%，2026-04-28）。Frostburn 為 EA 上市以來最大規模更新，包含全新敵人派系「Zurkers」、兩張全新地圖（Redwood Forest 巨木森林與 Hellfire 荒地）、近戰武器系統全面上線、盾牌防禦機制、30+ 種全新 Joker 修改器及燈塔探索點；目前整體評價壓倒性好評 96%（35,000+ 則）。"
    },
    {
      date: "2026-08-27",
      gameId: "farfarwest",
      title: "《Far Far West》EA 首個重大更新「Frostburn」今日正式上線",
      body: "Evil Raptor《Far Far West》首個重大更新「Frostburn」已於 2026 年 8 月 27 日正式向全體玩家推送。完整確認內容包含：全新科幻侵略派系「Zurkers」（新敵人陣營）、Redwood Forest 巨木森林新地圖（高聳巨木可攀爬、立體平台戰鬥）、Hellfire 荒地新地圖、近戰武器系統全面上線、盾牌防禦機制、全新探索點「燈塔（Lighthouse）」（攀爬後完成小遊戲解鎖全圖視野）、30+ 種全新 Joker 修改器及全新角色外觀，並對舊地圖進行內容擴充。此為 EA 上市（4/28）以來規模最大的更新；Gamescom 現場玩家已於昨日（8/26）13:00 CET 搶先 24 小時體驗。"
    },
    {
      date: "2026-08-26",
      gameId: "farfarwest",
      title: "《Far Far West》「Frostburn」今日 Gamescom 搶先體驗開放，完整內容確認，明日（8/27）全面上線",
      body: "Evil Raptor《Far Far West》首個重大更新「Frostburn」於今日（8/26）13:00 CET 在德國科隆 Gamescom（Hall 10.2，Booth 131）開放搶先 24 小時試玩，明日（8/27）正式向全體玩家推送。最終確認內容包含：全新科幻侵略派系「Zurkers」（新敵人陣營）、Redwood Forest 巨木森林全新地圖（高聳巨木可攀登垂直平台進行立體戰鬥）、近戰武器系統（多種近戰武器全面上線）、全新探索點「燈塔（Lighthouse）」（需攀登並完成小遊戲以解鎖全圖視野）、30+ 種全新 Joker 修改器及全新角色外觀，並對舊地圖進行內容擴充。"
    },
    {
      date: "2026-08-25",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.6 推送：第六次週更，新增戰鬥結果面板顯示遺物來源",
      body: "Leyline 於 8 月 25 日推出試玩版第六次平衡更新 Patch 0.5.6（本次規模略小，部分團隊成員已開始休假）：新增「戰鬥結果面板（Battle Results Panel）」功能，非立即獲得的遺物/道具將顯示名稱與觸發事件來源；商店重擲（Reroll）時不再重複完全相同的陣容；含多項 Bug 修復。自 7/16 Demo 上線以來，開發商已連續六週不間斷推送週更 Patch，Steam 試玩版持續維持特別好評水準。"
    },
    {
      date: "2026-08-25",
      gameId: "farfarwest",
      title: "《Far Far West》Frostburn 更新倒數 2 天，開發日誌透露 Zurkers 派系、近戰武器與新地圖",
      body: "距《Far Far West》EA 首個重大更新「Frostburn」（8/27 上線）僅剩 2 天。開發商雖表示完整更新細節將於當日公開，但開發日誌已透露本次更新預計帶來：全新科幻派系「Zurkers」、Hellfire 荒地與 Redwood Forest 兩張全新地圖、近戰武器系統、盾牌防禦機制、30+ 種全新 Joker 修改器及燈塔探索點；Gamescom 現場（Booth 131, Hall 10.2）玩家可於 8/26 13:00 CET 搶先 24 小時體驗。"
    },
    {
      date: "2026-08-24",
      gameId: "farfarwest",
      title: "《Far Far West》「Frostburn」重大更新確認 8/27 正式上線，Gamescom 現場可搶先 8/26 遊玩",
      body: "Evil Raptor 確認《Far Far West》EA 上市以來首個重大更新「Frostburn（冰霜燃燒）」將於 2026 年 8 月 27 日正式推送給所有玩家。前往科隆 Gamescom（Hall 10.2，Booth 131）的玩家可於 8 月 26 日 13:00（CET）搶先 24 小時體驗更新內容。開發商表示本次更新前已針對內部結構進行大幅重組，並擴充了團隊人員，預期 Frostburn 將帶來全新環境或機制，詳細內容將於上線當日公開。"
    },
    {
      date: "2026-08-24",
      gameId: "",
      title: "「新品推薦」輪替：以《Stonewards》取代《StarRupture》，多人RogueLike 類補入壓倒性好評矮人防守 Roguelite",
      body: "多人生存推薦移出《StarRupture》（2026 年 1 月 6 日搶先體驗，已逾 7 個月、評價 81% 為全列表最低）；多人RogueLike 補入 2026 年 8 月 11 日正式登陸 Steam EA 的《Stonewards》（Banana Tiger Studio 開發，1~4 人線上合作第一人稱 Roguelite 防守遊戲：礦坑採礦→鍛造升級→抵禦怪物波次的緊湊輪迴循環，上線即獲壓倒性好評 95%（527+ 則））。"
    },
    {
      date: "2026-08-22",
      gameId: "subnautica2",
      title: "《深海迷航 2》Update 1.2「Buddy System」8/19 正式上線：近距語音聊天、道具交易、復活機制全上",
      body: "Unknown Worlds 於 8 月 19 日推出 1.2「Buddy System」合作大更新：新增近距語音聊天（Proximity Chat，遠距自動切換為無線電並逐漸斷訊）、玩家物品交易（Inventory Sharing）、死亡後可復活機制（含倒數計時）、角色表情動作（Emotes）；新增追蹤標籤（Tracking Tag，可作信標或延長死亡後黑盒訊號）；新增 2 位可玩角色及更多潛水衣配色；HUD 圖示動態縮放（靠近目標放大）與食譜鎖定介面優化；基地建造工具新增無法施工提示。開發商同步預告 Update 2.0 將帶來全新載具、新探索區域與「收藏者利維坦」遭遇事件。"
    },
    {
      date: "2026-08-22",
      gameId: "farfarwest",
      title: "《Far Far West》EA 首個重大更新「Frostburn」將於 8/27 上線",
      body: "Evil Raptor 宣布《Far Far West》首個重大更新「Frostburn」將於 2026 年 8 月 27 日正式上線，為 4 月 28 日搶先體驗上市以來規模最大的一次更新。「Frostburn（冰霜燃燒）」更名預示新環境或新機制的加入，詳細內容開發商尚未完整公開，更新後 Steam 評價與玩家迴響值得關注。"
    },
    {
      date: "2026-08-15",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》宣布下一大目標：第六位角色與 Act 2 替代生態區",
      body: "Mega Crit 於 8 月 14 日電子報公告：在連續五個月的雙週 Beta Patch 節奏後，開發重心正式轉向兩大「玩家期待已久的大型內容」——第六位可玩角色（Sixth Character）與 Act 2 替代生態區（Alternate Act 2 Biome）。更新間隔將明顯拉長，8 月 27 日不推送更新（Mega Crit 年度團隊假期），下一次更新預計至少需等候一個月以上。"
    },
    {
      date: "2026-08-21",
      gameId: "",
      title: "「新品推薦」輪替：以《Sephiria》取代《Shape of Dreams》，多人RogueLike 類補入壓倒性好評動作 Roguelite",
      body: "多人RogueLike 推薦輪替：《Shape of Dreams》（2025 年 9 月 11 日上市，已逾 11 個月）移出；補入 2026 年 7 月 31 日 1.0 正式上線的《Sephiria》（TEAM HORAY 開發，即《Dungreed》主創；俯視角動作 Roguelite，1~4 人線上合作，6 種武器各有 50+ 升級路線、60+ 種敵人與 10+ 個 Boss，上線峰值逾 24,000 人同時在線；壓倒性好評 97%（英語 2,149 則）/ 整體特別好評（全語言約 5,900+ 則））。"
    },
    {
      date: "2026-08-20",
      gameId: "",
      title: "「新品推薦」新增《Shape of Dreams》，多人RogueLike 類再添韓國頂評合作 Roguelite",
      body: "多人RogueLike 推薦新增《Shape of Dreams》：由韓國獨立工作室 Lizard Smoothie 開發、NEOWIZ 發行的動作 Roguelite，2025 年 9 月 11 日正式上市。融合 MOBA 概念與割草 Roguelite 玩法，8 位個性鮮明的「旅行者」各有截然不同的戰鬥風格，150+ 個「記憶」組合讓每次通關 Build 幾乎不重複；最多 4 人線上合作共闖夢境異界。上線即吸引逾 45,000 名玩家、首週累積 4,000+ 好評，Steam 長期維持 94% 特別好評（17,000+ 則），是 2025~2026 年合作 Roguelite 類中評分最穩定的作品之一。"
    },
    {
      date: "2026-08-18",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.5 推送：第五次週更平衡更新",
      body: "Leyline 依循每週更新節奏，於 8 月 18 日推出試玩版第五次平衡更新 Patch 0.5.5，進行英雄數值、技能、道具與遺物等調整；詳細內容見 Steam 官方公告。自 7/16 Demo 上線以來，開發商已連續五週不間斷推送週更 Patch，Steam 試玩版持續維持特別好評水準。"
    },
    {
      date: "2026-08-19",
      gameId: "",
      title: "「新品推薦」新增《Far Far West》與《StarRupture》兩款好評新作",
      body: "多人RogueLike 推薦新增《Far Far West》：由 Evil Raptor 開發、Fireshine Games 發行的西部奇幻合作 Roguelite FPS，2026 年 4 月 28 日搶先體驗，1~4 人隊伍深入程序生成荒野接取賞金任務，玩法融合《深岩銀河》風格，上線即獲壓倒性好評 96%（35,000+ 則），銷量突破 50 萬份。多人生存推薦新增《StarRupture》：開放世界科幻生存兼工廠建造，2026 年 1 月 6 日搶先體驗，最多 4 人合作探索行星並建立自動化產線，上線首日峰值 28,000 同時在線，Steam 特別好評 81%（13,000+ 則）。"
    },
    {
      date: "2026-08-17",
      gameId: "",
      title: "「新品推薦」新增《Windrose》，多人生存類迎來海盜合作生存建造新秀",
      body: "多人生存推薦新增《Windrose》：由《Palworld》發行商 Pocketpair 發行，2026 年 4 月 14 日登陸 Steam 搶先體驗。最多 8 人合作出海（官方建議 4 人以內效能最佳），一人掌舵、一人操炮、一人接舷突擊，陸地可建造基地與採集資源；嚴格線上合作、無 PvP。EA 首日同時在線突破 69,000 人、銷量逾 50 萬份，Steam 好評率 88%（特別好評，27,000+ 則），持續更新擴充內容。"
    },
    {
      date: "2026-08-13",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》Beta v0.111.0 推送：Expect a Fight／Hyperbeam 改版、印尼語本地化",
      body: "Mega Crit 於 8 月 13 日推送 Beta v0.111.0：改版「Expect a Fight」（費 3 技能，獲得 15(16) 格擋＋每點 Strength 額外 5(8) 格擋，取代舊版消耗型攻擊手牌換費效果）；「Hyperbeam」傷害調整為對全體敵人 24(30)（舊版 30/38），且集中力損失改為僅當回合有效；大量英雄 / 道具平衡調整與 UX / 效能改善；正式加入印尼語本地化；新增部分卡牌圖稿與所有角色低血量待機動畫。開發組同步公告：8 月 27 日不推送更新（團隊休假），且後續更新間隔可能拉長，因工作重心已轉至「大型期待新內容」（具體內容未透露）。"
    },
    {
      date: "2026-08-13",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》Patch v0.12 正式上線：新同伴「Aodh, The Vigil」加入、合作復活改為消耗 50% HP",
      body: "Paper Cult 推出 Patch v0.12：正式加入第四位可解鎖同伴「Aodh, The Vigil」（老學者型後方支援角色，透過特定遊玩條件解鎖）；合作模式復活機制正式改版，由消耗金幣（Coin）改為消耗復活者當前 50% HP，並縮短每次復活計時 5 秒；同步包含網路傳輸優化、計時效果（Timed Buffs）永不過期 Bug 修復，及弓箭手箭矢意外阻擋敵人移動問題修正；跨平台（Crossplay）功能仍停用於主分支，可切換「Crossplay」Beta 分支維持跨平台連線。"
    },
    {
      date: "2026-08-14",
      gameId: "",
      title: "「新品推薦」輪替：以《Grain Rot》取代《Abyssus》，多人RogueLike類補入新上市好評之作",
      body: "多人RogueLike 推薦輪替：《Abyssus》（2025 年 8 月上市，已逾 12 個月）移出；補入 2026 年 8 月 7 日正式上線的《Grain Rot》（最多 4 人合作取材恐怖 Roguelite，首週即獲 89% 特別好評、994 則評論；試玩版曾在 Steam Next Fest 衝進前 15 名並累積逾 35 萬次下載）。另：《深海迷航 2》Update 1.2（合作導向）持續開發中，預計 9 月前後推出，將帶來近距語音聊天、玩家物品交易與死亡復活機制。"
    },
    {
      date: "2026-08-13",
      gameId: "",
      title: "「新品推薦」新增 3 款好評多人新作",
      body: "新品推薦頁擴充：多人生存新增《Scrap Mechanic》（7/25 推出 1.0，特別好評）與《Funnel Runners》（7/16 上線，最多 8 人合作、87% 特別好評）；多人 RogueLike 新增《Abyssus》（1~4 人合作 roguelite FPS，特別好評，2026 夏季 v1.3 加入跨平台）。"
    },
    {
      date: "2026-08-11",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.4 推送：英雄數值加強、戒指類道具全面提升",
      body: "Leyline 於 8 月 11 日推出試玩版第四次平衡更新 Patch 0.5.4：英雄數值調整（Rowan 最大魔力升至 115、Skorn 最大血量升至 950、Kai 防禦升至 41）；多項技能護盾倍率、傷害輸出與狀態效果重平衡；道具大幅強化（Toxic Ring 暴擊 7→15、Freezing Ring 魔力 12→25，戒指類全面提升）；遺物更新含 Shield Investment Filigree 移除觸發間隔限制。Steam 試玩版持續維持每週更新節奏，好評率仍在特別好評水準。"
    },
    {
      date: "2026-08-07",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》預告下一位同伴「Aodh, The Vigil」，測試修改合作復活耗費",
      body: "Paper Cult 於 8 月 7 日釋出開發預告：下一位即將加入的同伴（Companion）名為「Aodh, The Vigil」；同時宣布正在測試將合作復活的費用由消耗 Coin 改為消耗 HP，以調整多人合作平衡；另提及大廳改善功能正在開發中。上述功能均尚未確認上線版本號與時程，目前最新版本仍為 8/9 熱修復（v0.11.57874.1）。"
    },
    {
      date: "2026-08-09",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》8/9 熱修復：修正滑鼠卡頓問題，下版本預告新同伴與復活機制",
      body: "Paper Cult 於 8 月 9 日推出熱修復，解決部分玩家在遊玩時遭遇的滑鼠卡頓（Mouse Stutter）問題；Windows Store / Xbox Game Pass 版本因需通過平台認證程序，補丁可能延遲一天到達。開發商同步預告下一版本較大更新將加入全新同伴（Companion）系統、同伴死亡後可復活機制（Revive with HP）等多項新功能，目前仍在積極開發打磨中。"
    },
    {
      date: "2026-08-04",
      gameId: "guildrun",
      title: "《Guildrun》Demo Patch 0.5.3 推送：英雄平衡調整，試玩版評論達 1,500+ 則",
      body: "Leyline 於 8 月 4 日推出試玩版第三次平衡更新 Patch 0.5.3：英雄大幅調整（Hoyoung/Fiona 魔力消耗下調、Karsu 攻擊力增強、Sal 攻速降低）；Killshot 傷害係數 2.5→3.0、Petrification 每層毒素傷害翻倍；Rogue's Cowl 完整改版；截至此時 Steam 試玩版評論已突破 1,500 則，好評率維持 95%（特別好評）。同日 Kotaku 刊載特集報導「Guildrun's Free Demo Is Good Enough To Take On Slay The Spire」，GameDiscover.co 統計 10 天內逾 30 萬名試玩玩家。"
    },
    {
      date: "2026-08-03",
      gameId: "neverwither",
      title: "《不朽之樹》ChinaJoy 2026 期間開放新一輪週末試玩申請",
      body: "Geo Seed Games 於 ChinaJoy 2026 Steam 展示（7/31~8/3）期間透過 Steam 發布公告「現可申請測試！亮相2026東方遊戲文化週」，宣布開放新一輪週末試玩（Weekend Playtest）申請。開發商同步表示距首輪技術測試（5/30~6/2）已約兩個月，團隊持續開發新內容並準備下一個試玩版本，具體測試時程待後續公告。"
    },
    {
      date: "2026-08-01",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》Patch 0.11.57863：大幅平衡調整與經濟系統重塑",
      body: "Paper Cult 於 8 月 1 日推出 Patch 0.11.57863（同步發布「Last Week-end of 10% Launch Discount, Big Balancing Patch & What's to Come!」公告）：進行大幅平衡調整、經濟系統重塑與魅力（Charm）重新分類，並修復多項 Bug；同時公布後續優先開發方向，包含同伴復活機制修訂、中途存檔完善、效能優化與連線改善。跨平台（Crossplay）功能仍停用於主分支，可切換 Steam「Crossplay」Beta 分支維持跨平台連線。Steam 整體好評率目前約 85%（特別好評，1,786 則）。"
    },
    {
      date: "2026-07-30",
      gameId: "neverwither",
      title: "《不朽之樹》加入 ChinaJoy 2026 Steam 展示",
      body: "Geo Seed Games 於 7 月 30 日在 Steam 社群發布公告，宣布《不朽之樹》參加 ChinaJoy 2026 Steam 展示（7/31~8/3），邀請玩家加入願望清單；遊戲 Steam 頁同步標記為展出作品。遊戲正式上市日期與次輪測試時程仍未公布。"
    },
    {
      date: "2026-08-01",
      gameId: "neverwither",
      title: "《不朽之樹》生物命名結果揭曉：「岩脊地龍」與「青翎劍梟」正式定名",
      body: "Geo Seed Games「Name Me」生物命名活動公示期（7/30~8/1）已結束：鑽地礦工型生物最終命名為「岩脊地龍（Stone Ridge Earth Dragon）」，羽翼劍客型生物最終命名為「青翎劍梟（Green Feather Sword Owl）」。入選命名玩家的名字將永久載入遊戲圖鑑，遊戲正式上市日期仍為待定（TBA），開發商尚未公布次輪測試時程。"
    },
    {
      date: "2026-07-31",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》Beta v0.110.0 推送：Mirage/Pillar 效果回滾，新增鍵盤純操作模式",
      body: "Mega Crit 於 7 月 31 日推送 Beta v0.110.0：將 Mirage 恢復為毒素倍增機制（不再棄置）、將 Pillar of Creation 恢復至無限觸發效果（格擋由 3 降至 2）；新增鍵盤純操作模式（Keyboard-Only Mode）、角色專屬形態 VFX 動畫、地圖截圖分享功能；Haze 改版為費 2 技能對全敵施加毒素與弱化，Outbreak 升格為稀有技能；Well-Laid Plans 費用由 1 升至 2；共修復 20+ 個 Bug，含多人遊戲軟鎖問題。"
    },
    {
      date: "2026-07-31",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》Patch 0.10.57598：材質解析度優化，Act 1 & 2 效能與穩定性改善",
      body: "Paper Cult 於 7 月 31 日推出 Patch 0.10.57598：針對材質解析度（texture resolution）進行優化，並改善第一幕（Act 1）與第二幕（Act 2）的運行效能與穩定性；跨平台（Crossplay）功能仍暫停於預設分支，可切換「Crossplay」Beta 分支維持舊版相容性。"
    },
    {
      date: "2026-07-31",
      gameId: "guildrun",
      title: "《Guildrun》Demo 好評率升至 95%，完整版確認加入雙人合作",
      body: "《Guildrun》Steam 試玩版評分從上架時的 92% 穩步升至 95%（特別好評，1,200+ 則），峰值同時上線達約 12,000 人，兩週累積逾 20 萬玩家完成約 200 萬次通關。開發商官方確認完整版（2027 年）將加入雙人合作（Two-Player Co-op）模式，試玩版進度亦預計可移轉至正式版（官方 FAQ 確認）。"
    },
    {
      date: "2026-07-31",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》v0.109.0 與 v0.109.1 正式推送至穩定主分支",
      body: "Mega Crit 確認將 v0.109.0（調降 Aeonglass 傷害、重作 Pillar of Creation、新增兩個 Neow 開局遺物）與 v0.109.1（修復繁體中文複數判斷邏輯）從 Beta 分支正式推送至穩定主分支；未切換 Beta 的玩家現已自動收到此兩版更新。Steam 整體評論（含中文評論轟炸）好評率目前約 56~60%，但近 30 天評論已回升至 62% 並持續改善中；Metacritic 媒體評分仍維持 90。"
    },
    {
      date: "2026-07-30",
      gameId: "neverwither",
      title: "《不朽之樹》生物命名投票截止，結果預計今日起至 8/1 公布",
      body: "Geo Seed Games「Name Me」生物命名活動投票階段已於 7 月 29 日結束，玩家完成了對鑽地礦工型與羽翼劍客型兩種新生物最終名稱的投票。開發商預告結果將於 7/30~8/1 公布，獲選命名的玩家名字將永久記錄於遊戲圖鑑，實際公告尚待開發商官方發布。"
    },
    {
      date: "2026-07-29",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》Patch 0.9.57408 上線：城堡記錄優化、沼澤與白樺樹關卡更新",
      body: "Paper Cult 推出 Patch 0.9.57408，涵蓋城堡記錄（Castle Records）介面優化、存檔復原系統改善，以及沼澤生物群落（Swamp biome）與白樺樹地區（Birchtrees area）關卡內容更新；跨平台（Crossplay）功能仍暫時停用，可切換「Crossplay」Beta 分支維持舊版跨平台連線能力。"
    },
    {
      date: "2026-07-28",
      gameId: "guildrun",
      title: "《Guildrun》Demo 第二次平衡更新 Patch 0.5.2：Boss 代幣加倍、排行榜重置",
      body: "Leyline 推出試玩版第二次平衡更新 Patch 0.5.2：Boss 代幣每場由 1 個增至 2 個（加快遺物獲取節奏）、新增事件圖片與視覺優化、多項英雄專精調整（Aria、Sal、Irini、Kai、Gustav 等），以及物品縮放與急救回退（Emergency Rewind）等 Bug 修復；同步重置排行榜（全球分數清零）。"
    },
    {
      date: "2026-07-27",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》EA 上線五日銷量突破 10 萬份",
      body: "Paper Cult 宣布《Tears of Metal》搶先體驗版發售約五天內累積銷量突破 10 萬份，感謝社群熱情支持。開發商說明目前優先事項為持續修復多人去同步（Desync）問題與完善中途存檔；大量同人創作與實況主內容持續湧入，社群活躍度高。Steam 評價已升至約 87%（特別好評）。"
    },
    {
      date: "2026-07-23",
      gameId: "guildrun",
      title: "《Guildrun》Demo 首次平衡更新 Patch 0.5.1.718：擴充可行策略，試玩人數破 20 萬",
      body: "Leyline 推出試玩版首次平衡更新 Patch 0.5.1.718，針對社群回饋大幅擴充可行策略並加入多項 QoL 操作優化；截至上線一週（7/23）試玩人數已突破 20 萬。傳奇探索遺物（Legendary Quest Relics）商店費用由 30 降至 25，為遊戲體驗重大改善。"
    },
    {
      date: "2026-07-28",
      gameId: "guildrun",
      title: "《Guildrun》官方 FAQ 確認正式版目標年份為 2027，並非 2026",
      body: "Leyline 官方 Steam FAQ 說明，《Guildrun》完整版（1.0）目標上市年份為 2027，尚無精確月份或日期；部分早期媒體報導提及「2026 年下半」為舊資訊。試玩版（免費，7/16 上架，已獲特別好評 92%）持續開放，並保持每週更新節奏。"
    },
    {
      date: "2026-07-27",
      gameId: "guildrun",
      title: "新增追蹤：《Guildrun》PvE 自動戰鬥 roguelike，試玩版特別好評",
      body: "由 Leyline 開發的 roguelike 自動戰鬥新作《Guildrun》加入追蹤清單。7/16 上架的 Steam 免費試玩版獲特別好評 92%（1,000+ 則）；玩法主打組建英雄隊伍、闖裂隙、以特性與遺物強化 build。主創具《爐石戰記》《The Bazaar》資歷，正式版預計 2026 年稍晚推出、官方尚未定檔。"
    },
    {
      date: "2026-07-25",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》Beta 熱修復 v0.109.1：修正繁體中文複數判斷錯誤",
      body: "Mega Crit 於 7 月 25 日推出 Beta 熱修復 v0.109.1，專門修正繁體中文翻譯的複數評估邏輯錯誤（broken plural evaluation in Traditional Chinese），為小型針對性修補，無其他內容或平衡變動。此前 v0.109.0（7/17）已大幅調整 Aeonglass 傷害並新增兩個 Neow 開局遺物。"
    },
    {
      date: "2026-07-26",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》Patch 0.8.57278：新增中途存檔、修復多人去同步，跨平台暫時停用",
      body: "Paper Cult 於 7 月 26 日推出 Patch 0.8.57278：修復多人連線去同步（Desync）問題、新增中途存檔（Mid-run Saves）功能、新增 Banshee 解鎖路徑（Ruadh 角色）、調整 Wallace 武器費用（Flamberge 9→3 Dragonstones，Celtic Longsword 改 500 Triskelle 購買）、Boss 破格攻擊現可格擋；同時暫時停用預設分支上的跨平台功能（Crossplay）待修復後恢復。Steam 評論累積至 919+ 則，好評率 85%。"
    },
    {
      date: "2026-07-14",
      gameId: "subnautica2",
      title: "《深海迷航 2》1.1 Hotfix 4 修復 Angel Combs 進度阻擋問題",
      body: "Unknown Worlds 於 7 月 14 日推出 1.1 Hotfix 4：修復部分玩家 Angel Combs 無法開啟的進度阻擋問題、修正玩家基地內出現水流的視覺 bug，並修復 Xbox 平台 FOV 滑桿不顯示及接受邀請崩潰等問題。Update 1.2（合作導向，含近距語音聊天、玩家物品交易、死亡復活系統等）仍在開發中，尚無確切發布日期。"
    },
    {
      date: "2026-07-23",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》EA 評論持續累積：Steam 特別好評 92%（300+ 則），登上 Steam 新遊戲 Top 10",
      body: "《Tears of Metal》搶先體驗版於 2026 年 7 月 22 日上線後，Steam 評論快速累積至 300+ 則，好評率約 92%（特別好評），並登上 Steam 新遊戲銷售 Top 10。多家媒體評測肯定其 musou 式割草結合 Roguelike 輪迴的流暢設計與手繪漫畫風美術，部分玩家反映初期難度偏高與治療資源稀缺。EA 版包含 3 幕關卡、3 位可玩英雄與村莊升級系統，Xbox Game Pass（PC）同步可遊玩。"
    },
    {
      date: "2026-07-22",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》搶先體驗今日正式上線，Xbox Game Pass 同步加入",
      body: "Paper Cult 的割草 Roguelike《Tears of Metal》已於台灣時間 2026年7月22日 23:00（UTC 15:00）在 Steam 與 Microsoft Store 以搶先體驗形式正式上線，定價 $24.99（上市首兩週享 10% 折扣）。EA 版包含 3 幕關卡、3 位可玩英雄與村莊升級系統，支援最多 4 人線上合作；Xbox Game Pass（PC）同步加入，Xbox 主機版預計 2026 年內推出；Steam 用戶評論仍在累積中（試玩版曾獲壓倒性好評 96%，逾 977 則）。"
    },
    {
      date: "2026-07-22",
      gameId: "neverwither",
      title: "《不朽之樹》生物命名活動進入社群投票階段（7/23~7/29）",
      body: "Geo Seed Games 的生物命名活動「Name Me」完成徵名後，7月23日起正式進入社群投票階段（投票至 7/29）：玩家為鑽地礦工型（挖掘突襲特性）與羽翼劍客型（結合飛行與劍術）兩種即將登場的新生物各票選最終名稱，結果預計 7/30~8/1 公布；入選命名者的玩家名字將永久載入遊戲圖鑑。"
    },
    {
      date: "2026-07-17",
      gameId: "slaythespire2",
      title: "《殺戮尖塔 2》7 月中旬再遭評論轟炸，整體好評率跌至約 66%",
      body: "7 月中旬，《殺戮尖塔 2》再度遭大規模評論轟炸，12 小時內湧入主要來自中國的 3,609 則負評，起因為玩家抗議移除無限連擊組合及難度調整。繼 4 月首波轟炸後，Steam 整體好評率已降至約 66%（褒貶不一）；Steam 持續以評論轟炸偵測機制標記排除，Metacritic 早期體驗評分仍維持 90。7 月電子報同時確認遊戲加入繁體中文翻譯，並引入兩款新 Neow 遺物。"
    },
    {
      date: "2026-07-20",
      gameId: "tearsofmetal",
      title: "《Tears of Metal》確認 7 月 22 日搶先體驗如期上線，同步登陸 Xbox Game Pass",
      body: "Paper Cult 確認《Tears of Metal》將於 2026 年 7 月 22 日在 Steam 與 Microsoft Store 同步以搶先體驗形式上線，定價 $24.99（上市首兩週享 10% 折扣）。遊戲同步加入 Xbox Game Pass（PC 版），Xbox 主機版預計 2026 年內推出；EA 期間預計持續 4~12 個月，包含 3 幕關卡、3 位可玩英雄與村莊升級系統，後續將持續擴充英雄、徽章及夥伴內容。"
    },
    {
      date: "2026-07-09",
      gameId: "neverwither",
      title: "《不朽之樹》開發日誌 #4：第二區域「狂風高地」首度公開",
      body: "Geo Seed Games 發布《不朽之樹》第四篇開發日誌，揭露第二個可探索區域「狂風高地（Windhowl Plateau）」——峭壁與荒原交錯的惡劣地形，並介紹三種全新戰鬥型生物：鋼臂養蜂人（Steel-arm Beekeepers）、迴旋鼬（Boomerang Weasels）與岩石騎士（Rock Knights）。正式上市日期仍未定。"
    },
    {
      date: "2026-07-06",
      gameId: "neverwither",
      title: "《不朽之樹》發起生物命名活動，社群為兩種新生物命名",
      body: "Geo Seed Games 啟動「Name Me」生物命名活動，邀請玩家為即將亮相的兩種新生物提案並投票命名（徵集期 7/6~7/19，社群投票 7/23~7/29）；入選玩家名字將永久記錄於遊戲圖鑑。活動顯示開發商正積極推進新區域生物設計。"
    },
    {
      date: "2026-06-08",
      gameId: "neverwither",
      title: "《不朽之樹》首測結束、開發商公布改善計畫",
      body: "Geo Seed Games 在首次技術測試（5/30~6/2）結束後，於 6 月 8 日發布詳細玩家回饋摘要。收到的改善重點包含：生物夥伴探索時的主動技能使用、庫存與儲存管理、捕獲目標鎖定系統，以及新增稀有生物與裝飾建築等。開發商表示「需要一些時間敲定下一個里程碑的安排」，次輪測試日期尚未公布。"
    },
    {
      date: "2026-05-30",
      gameId: "neverwither",
      title: "《不朽之樹》首次技術測試登場",
      body: "Geo Seed Games 的多人生存 ARPG《不朽之樹》於 5/30~6/2 舉辦首次限時限量小規模技術測試，開放首個區域「翠影谷地」，可建造家園、收集 19 種生物並挑戰 4 名頭目。本次僅開放單人模式，多人連線功能仍在開發中，正式上市日期尚未公布。"
    }
  ],

  // 我目前關注的遊戲「類型」（給「新品推薦」頁用；來源見 games.txt 的「類型:」設定）
  interests: ["多人RogueLike", "多人生存"],

  // 新品推薦：關注類型中「已上市／搶先體驗、且評價不錯」的新作（由 AI 依 UPDATE_PROMPT.md 維護）
  discover: [
    {
      id: "rotwood",
      name: "Rotwood",
      nameEn: "Rotwood",
      interest: "多人RogueLike",
      genre: "2D 動作 Roguelite / 格鬥（Brawler）",
      developer: "Klei Entertainment",
      platforms: ["PC", "Switch 2"],
      playerCount: "單人 / 1~4 人合作（線上與本地）",
      released: "2026年3月3日（1.0 正式版；原搶先體驗 2024年4月）",
      sort: "2026-03-03",
      added: "2027-01-02",
      rating: "特別好評 90%（2,293 英語則）",
      reason: "《Don't Starve》《Oxygen Not Included》開發商 Klei Entertainment 出品的 2D 格鬥動作 Roguelite。玩家在充滿腐化生物的森林中揮劍格鬥，靈活的連段戰鬥系統讓每次打擊都有手感回饋；選擇不同武器類型並透過升級系統打造 Build，在死亡後保留部分進度持續強化角色。支援最多 4 人線上或本地合作，亦支援完整單人。2026 年 3 月 3 日 1.0 正式推出並同步登陸 Nintendo Switch 2（搶先體驗始於 2024 年 4 月），Steam 整體特別好評 90%（2,293 英語則）；Steam 冬季特賣 -34%（NT$ 277，原價 NT$ 421，至 2027/1/4）。",
      price: { current: "NT$ 277", original: "NT$ 421", discount: "-34%", note: "", asOf: "2027-01-02", low: "", lowCut: "", lowDate: "" },
      links: { steam: "https://store.steampowered.com/app/2015270/Rotwood/", official: "" }
    },
    {
      id: "gonext",
      name: "Go Next!",
      nameEn: "Go Next!",
      interest: "多人RogueLike",
      genre: "動作 Roguelite / Bullet Heaven（跑酷射擊）",
      developer: "Mixidev",
      platforms: ["PC", "Linux"],
      playerCount: "單人 / 1~4 人線上合作",
      released: "2026年11月9日（正式版）",
      sort: "2026-11-09",
      added: "2026-12-27",
      rating: "特別好評 89%（545 則）",
      reason: "Mixidev 出品的第三人稱動作 Roguelite Bullet Heaven——武器全程自動射擊，玩家以跑酷技巧（衝刺、牆跑、連跳）在 11 個世界的怪物浪潮中生存並累積升級 Build；最多 4 人線上合作，節奏快速混亂、相當適合好友同樂。2026 年 11 月 9 日正式上線，Steam 整體特別好評 89%（545 則），Steam 冬季特賣 -40%（NT$ 166，原價 NT$ 278，至 2027 年 1 月 4 日），是 2026 年下半年少見自動射擊 Roguelite 中支援多人合作的新秀。",
      price: { current: "NT$ 166", original: "NT$ 278", discount: "-40%", note: "", asOf: "2027-01-02", low: "", lowCut: "", lowDate: "" },
      links: { steam: "https://store.steampowered.com/app/5064170/Go_Next/", official: "" }
    },
    {
      id: "bloodofrome",
      name: "Blood of Rome",
      nameEn: "Blood of Rome",
      interest: "多人RogueLike",
      genre: "生存浪潮 Roguelite / 合作（Bullet Heaven）",
      developer: "Pixelatus",
      platforms: ["PC"],
      playerCount: "單人 / 線上合作",
      released: "2026年12月8日（正式版）",
      sort: "2026-12-08",
      added: "2026-12-20",
      rating: "特別好評 92%（625 則）",
      reason: "Pixelatus 出品的古羅馬生存浪潮（Bullet Heaven）合作 Roguelite——帶領羅馬軍團深入敵陣，每次升級招募新的士兵壯大部隊，以不斷增長的軍勢對抗浩浩蕩蕩的敵人浪潮；支援線上合作，可邀請好友共同征戰。自 2026 年 12 月 8 日正式上線以來，Steam 整體特別好評 92%（625 則），是 2026 年 12 月最新上線的合作 Roguelite 新秀。",
      price: { current: "NT$ 198", original: "", discount: "", note: "", asOf: "2027-01-02", low: "NT$ 178", lowCut: "-10%", lowDate: "2026-12-08" },
      links: { steam: "https://store.steampowered.com/app/2659460/Blood_of_Rome/", official: "" }
    },
    {
      id: "chainedbeasts",
      name: "Chained Beasts",
      nameEn: "Chained Beasts",
      interest: "多人RogueLike",
      genre: "合作格鬥士 Roguelite",
      developer: "Featherweight Games",
      platforms: ["PC", "PS5", "Xbox Series", "Switch"],
      playerCount: "1~4 人線上合作（支援跨平台、分割螢幕與遠端遊玩）",
      price: { current: "NT$ 245", original: "NT$ 377", discount: "-35%", note: "", asOf: "2027-01-02", low: "NT$ 245", lowCut: "-35%", lowDate: "2026-10-15" },
      released: "2026年10月15日（1.0 正式版）",
      sort: "2026-10-15",
      added: "2026-10-16",
      rating: "特別好評 86%（1,772 則）；近 30 天 88%（306 則）；試玩版壓倒性好評 97%（747 則）",
      reason: "澳洲獨立工作室 Featherweight Games 的首個大作。1~4 人合作格鬥士 Roguelite：玩家與隊友以實體鎖鏈相連，在競技場中對抗怪物與 Boss，鎖鏈既是武器也是制約，考驗隊伍協調力；含三章關卡（迦太基、日耳曼尼亞、羅馬）、多樣化 Build 系統與 Roguelite 輪迴元素。試玩版曾獲壓倒性好評 97%（747 則），被知名實況主 IronPineapple、VaatiVidya 盛讚為「史上最佳試玩版之一」；2026 年 10 月 15 日多平台正式上市（PC/PS5/Xbox Series/Switch），Day 1 登陸 Xbox Game Pass（PC/主機）。Steam 整體好評率 86%（1,772 則）、近 30 天 88%（特別好評）。**「Blood & Ink Update」（11/26 正式上線）**：新增刺青（Tattoo）元遊戲進展系統，含 24 個刺青、14 個新技能與 7 個新競技場佈局，大幅豐富長期遊玩深度。**「Machinatrix's Workshop」（12/15 正式上線）**：備選第三幕登場，新增全新大 Boss、2 名新小 Boss、5 種新敵人、3 件新武器、7 個新陷阱及 20 個新詛咒難度，1.2.0 Hotfix（12/16）修復多人模式外科手術 UI 顯示問題。好友對戰 PvP 模式目標 2027 年 Q1 加入；Steam 冬季特賣 -35%（NT$ 245，原價 NT$ 377，至 2027/1/4）；是 2026 年秋季多人 Roguelite 中最受矚目的新作。",
      links: { steam: "https://store.steampowered.com/app/3569420/Chained_Beasts/", official: "" }
    },
    {
      id: "sephiria",
      name: "Sephiria",
      nameEn: "Sephiria",
      interest: "多人RogueLike",
      genre: "動作 Roguelite / 俯視角合作",
      developer: "TEAM HORAY",
      platforms: ["PC", "Mac"],
      playerCount: "單人 / 1~4 人線上合作",
      price: { current: "NT$ 257", original: "NT$ 343", discount: "-25%", note: "", asOf: "2027-01-02", low: "NT$ 160", lowCut: "-40%", lowDate: "2026-07-31" },
      released: "2026年7月31日（1.0 正式版）",
      sort: "2026-07-31",
      added: "2026-08-21",
      rating: "壓倒性好評 96%（英語 3,084 則）；近 30 天 96%（643 則）",
      reason: "《Dungreed》主創 TEAM HORAY 的最新力作。俯視角動作 Roguelite，6 種武器各有 50+ 升級路線，搭配神器與石板打造千變萬化的 Build；最多 4 人線上合作，隊友間可交易道具並互相復活。2026 年 7 月 31 日 1.0 正式上線後峰值逾 24,000 人同時在線；英語評論壓倒性好評 96%（3,084 則，近 30 天同樣 96%），是 2026 年合作 Roguelite 中口碑最突出的作品之一。注意：1.0 上線後售價已從 NT$ 268 調漲至 NT$ 343（約 28% 漲幅），欲購入的玩家請留意。持續推出月度更新完善遊戲體驗。",
      links: { steam: "https://store.steampowered.com/app/2436940/Sephiria/", official: "" }
    },
    {
      id: "subnautica2",
      name: "深海迷航 2",
      nameEn: "Subnautica 2",
      interest: "多人生存",
      genre: "海洋生存探索",
      developer: "Unknown Worlds",
      platforms: ["PC", "Xbox Series"],
      playerCount: "單人 / 最多 4 人合作",
      price: { current: "NT$ 699", original: "", discount: "", note: "", asOf: "2027-01-02", low: "NT$ 699", lowCut: "", lowDate: "2026-05-11" },
      released: "2026年5月14日 搶先體驗",
      sort: "2026-05-14",
      added: "2026-07-15",
      rating: "特別好評 93%（英語 70,356 則，全語言 124,953 則）；近 30 天 90%",
      reason: "系列首度支援 4 人合作的外星海洋生存續作，新增 DNA 改造系統與全新生態海域。EA 上市不到兩個月突破 500 萬份銷量。7月8日「1.1 Adaptive Measures」新增 Coral Gardens 與 Axum Ruins 兩座 Biolab、Biomod 槽位從 4 擴充至 6；8 月 19 日「1.2 Buddy System」合作大更新：近距語音聊天（Proximity Chat，遠距切換為無線電）、玩家物品交易、死亡復活機制、角色表情、追蹤標籤、2 位新角色及更多潛水衣配色；9/1 Hotfix 1 修復 Axum Turbine 問題、Proximity Chat 改為 PTT。**2026/10/15 官方正式公布 Update 2.0（EA 2.0）詳細內容**，稱為「迄今最實質性的更新」：全新「收藏者利維坦（Collector Leviathan）」棲息地作為新探索大區（由五個全新生態區構成）、全新故事章節、Collector Leviathan 全新行為機制，以及全新載具「青蛙底盤（Seafrog Chassis）」大幅擴充 Tadpole 的能力；**2026/11/07 Kotaku 訪談**更多細節：創意總監稱此區域為「迄今最恐怖的區域之一」、Tadpole 底盤加裝手臂與腿、圓形房間（Round Room）基地模組回歸。**2026/12/01 EA 2.0「Tar Trek」正式上線**（PC/Xbox Series X|S，PST 08:00）：全新「Tar Delta」區域（大下顎農場、家園廢墟、焦油平原、焦油深溝、收藏區共五大生態區），系列史上最恐怖的區域之一；Tadpole 升級「FROG 底盤（Seafrog Chassis）」可行走、跳躍、攀爬並搬運重物；新建造組件（圓形房間 Round Room、資源破碎機、放射熱能發電機、玻璃端蓋）；Collector Leviathan 更新行為機制；新增官方波蘭語與土耳其語翻譯；EA 預計持續 2~3 年。整體評論維持特別好評 93%（70,000+ 則），可加入 Xbox Game Pass 遊玩。**2026/12/01 EA 2.0 Tar Trek 存檔 Bug**：本次更新導致部分 v0.1.2.3 或更早版本存檔的玩家讀取時遇到載入畫面卡死（Dash 冷卻狀態殘留引起）；Unknown Worlds 於 12/1 發布臨時解決方案（建議受影響玩家備份存檔），並原定 12/3 推出 Hotfix 0.2.0.1 修復。**Krafton vs. Unknown Worlds 法律糾紛已和解**：Krafton 與共同創辦人 Charlie Cleveland、Max McGuire、Ted Gill 的訴訟爭議正式和解（確切時間未確認），Krafton 撤銷所有未決法律程序；CEO Ted Gill 作為和解條件退出 Unknown Worlds；遊戲開發仍由 Unknown Worlds 持續推進中。**2026/12/03 Tar Trek Hotfix 1 推送**：修復部分玩家讀取 v0.1.2.3 或更早存檔卡在載入畫面（Dash 冷卻狀態殘留）的 Bug、修復多人模式中非主機玩家莫名掉血問題、Marrowbreach 拖拽攻擊判定修正；有使用 Mod 的玩家建議更新前暫時移除 Mod。**2026/12/10 Hotfix 2 推送**：修復 Tar Graphene 材料圖示顯示白色方塊問題；修復折疊底盤（Folded Chassis）接連後部署無法使用的 Bug；修復建造工具 Q 鍵切換至拆除模式（含 AZERTY 鍵盤問題）；修復超大存檔無法讀取的問題；部分修復多人遊戲加入失敗問題（底盤 ping 重複或存檔未使用資料殘留）。",
      links: { steam: "https://store.steampowered.com/app/1962700/Subnautica_2/", official: "" }
    },
    {
      id: "valheim",
      name: "Valheim",
      nameEn: "Valheim",
      interest: "多人生存",
      genre: "維京生存建造 / 開放世界",
      developer: "Iron Gate（發行：Coffee Stain Publishing）",
      platforms: ["PC", "Xbox Series", "Xbox One", "PS5", "Switch 2"],
      playerCount: "單人 / 最多 10 人合作",
      price: { current: "NT$ 518", original: "NT$ 648", discount: "-20%", note: "", asOf: "2027-01-02", low: "NT$ 159", lowCut: "-50%", lowDate: "2024-12-13" },
      released: "2026年9月9日（1.0 正式版）",
      sort: "2026-09-09",
      added: "2026-09-14",
      rating: "壓倒性好評 94%（261,000+ 則）；Metacritic 90；近 30 天 85%",
      reason: "歷經五年以上搶先體驗後，傳奇維京生存建造《Valheim》終於於 2026 年 9 月 9 日推出 1.0 正式版。最終章全新生態區「Deep North（冰封北境）」帶來 40+ 種武器、10+ 種新生物、80+ 種可建造組件，以及完整的故事終章。1.0 首日峰值達 160,000 人同時在線；支援全平台跨平台連線（PC/Xbox/PS5/Switch 2），最多 10 人合作。Metacritic 90，壓倒性好評 94%（261,000+ 則），是 2026 年最受矚目的生存遊戲里程碑事件。上市後 Iron Gate 持續快速修補：Hotfix 1.0.10 & 1.0.12（9/11）修正重甲維修、Boss 生成、伺服器黑白名單及崩潰；Patch 1.0.14（9/17）新增按鍵音樂設定調整；Patch 1.0.15（9/18）修復地形重疊（duplicated terrains）導致部分玩家效能下降的問題；Patch 1.0.16（9/25）修正 Deep North 地形修改卸載後回滾的問題、修正過多突襲敵人生成、修正成就無法解鎖（含移除 Gourmet 成就中無法取得的 Blue Mushroom），以及修正物品展示架上道具變體顯示錯誤；Patch 1.0.17（10/6）：修正世界存檔大型 Chunk 分割時可能導致部分區域物件消失的罕見 Bug、物品無效樣式自動回退至預設、恢復 1.0.16 意外隱藏的製作名單（Credits）；Patch 1.0.21（10/28）：小幅更新——修正五項成就不再受難度設定限制、修正 Nord Greatsword 對多個敵人的傷害計算異常、三道深北食材（Deep North 料理）的製作台由大鍋（Cauldron）改移至食材準備台（Food Preparation Table）。",
      links: { steam: "https://store.steampowered.com/app/892970/Valheim/", official: "" }
    },
    {
      id: "enshrouded",
      name: "迷霧封境",
      nameEn: "Enshrouded",
      interest: "多人生存",
      genre: "生存動作 RPG / 建造",
      developer: "Keen Games",
      platforms: ["PC", "PS5"],
      playerCount: "單人 / 最多 16 人合作",
      price: { current: "NT$ 623", original: "NT$ 779", discount: "-20%", note: "", asOf: "2027-01-02", low: "NT$ 374", lowCut: "-25%", lowDate: "2026-08-31" },
      released: "2024年1月24日 搶先體驗；2026年10月15日 1.0 正式版",
      sort: "2026-10-15",
      added: "2026-09-28",
      rating: "特別好評 87%（49,891 英語則）；近 30 天 85%（1,580 則）",
      reason: "廣受好評的合作生存動作 RPG：玩家在被迷霧侵蝕的奇幻世界中採集資源、建造要塞、深入地牢並挑戰強大 Boss，技能樹提供豐富的職業與 Build 彈性。最多 16 人合作共建一個世界，無 PvP；自 2024 年 1 月搶先體驗以來 EA 期間超過 500 萬玩家遊玩。**1.0 正式版已於 2026 年 10 月 15 日正式上線（PC + PS5/PS5 Pro 同步登陸）**：新增 9 款全新咒術（暴風雪、球狀閃電、三屬性圖騰＋虛空骷髏召喚型）、Fell Dragon Youngling 降至地面（近戰不需震暈即可攻擊）、釣魚系統全面重做（魚餌以生態區為主要來源）、新生態區與敵人種類、新裝甲套裝，及中低階電腦效能優化；Xbox Series X|S 版目標 2027 年春季推出。Steam 整體好評率 87%（49,891 英語則），近 30 天 85%（特別好評）；首發 -10% 折扣已於 10/29 截止，現售原價 NT$ 779，是 2026 年秋季多人生存類最受矚目的里程碑。",
      links: { steam: "https://store.steampowered.com/app/1203620/Enshrouded/", official: "" }
    },
    {
      id: "trollheimgnomes",
      name: "TROLLHEIM: GNOMES",
      nameEn: "TROLLHEIM: GNOMES",
      interest: "多人生存",
      genre: "Nordic 民俗 PvE 合作生存製作",
      developer: "Trollheim / Off-leash Interactive（發行：Trollheim / Fireshine Games）",
      platforms: ["PC"],
      playerCount: "單人 / 最多 8 人線上合作",
      released: "2026年12月7日 搶先體驗",
      sort: "2026-12-07",
      added: "2026-12-10",
      rating: "特別好評 87%（684 則）",
      reason: "Nordic 民俗風格的 PvE 合作生存製作：玩家扮演在黑暗森林中尋找失蹤親族的矮人地精（Gnomes），採集資源、在樹梢建造家園，並與北歐神話中的 Väsen 生物互動（部分友善、部分危險）。最多 8 人線上合作，亦支援單人；由 Fireshine Games 發行（同為《Chained Beasts》發行商之一）。2026 年 12 月 7 日搶先體驗上線後累積至 684+ 則評論（特別好評 87%）；首發 -20% 折扣（NT$ 350）已於 12 月 22 日截止，現回復原價 NT$ 438；整體定位與《Valheim》《Stormforge》互補，以輕柔 Nordic 氛圍取勝，EA 期間持續更新。",
      price: { current: "NT$ 438", original: "", discount: "", note: "", asOf: "2027-01-02", low: "NT$ 350", lowCut: "-20%", lowDate: "2026-12-07" },
      links: { steam: "https://store.steampowered.com/app/4139890/TROLLHEIM_GNOMES/", official: "" }
    },
    {
      id: "windblown",
      name: "Windblown",
      nameEn: "Windblown",
      interest: "多人RogueLike",
      genre: "動作 Roguelite / 合作",
      developer: "Motion Twin",
      platforms: ["PC"],
      playerCount: "單人 / 最多 3 人線上合作",
      released: "2024年10月24日 搶先體驗；1.0 2027年3月4日",
      sort: "2027-03-04",
      added: "2026-12-14",
      rating: "特別好評 92%（5,000+ 則）",
      reason: "《Dead Cells》原班人馬 Motion Twin 的合作 Roguelite 新作。最多 3 人線上合作，在急速變化的 Vortex 中拚搏，以高速近戰格鬥、武器切換和多角色協同升級 Build。搶先體驗期間持續 10 次大型更新，整體好評率穩定在特別好評 92%（5,000+ 則）。**2026 年 12 月 11 日 The Game Awards 正式公布 1.0 上市日期：2027 年 3 月 4 日**，同步揭露最終 Boss 與最終生態區預告影片；EA 存檔將完整沿用至 1.0；Steam 台灣區 -30% 特賣（NT$ 307，原價 NT$ 439）已納入 Steam 冬季特賣延續至 2027 年 1 月 4 日，欲購入的玩家請把握機會。",
      price: { current: "NT$ 307", original: "NT$ 439", discount: "-30%", note: "", asOf: "2027-01-02", low: "NT$ 307", lowCut: "-30%", lowDate: "2026-12-14" },
      links: { steam: "https://store.steampowered.com/app/1911610/Windblown/", official: "https://windblown.game/" }
    },
    {
      id: "windrose",
      name: "風啟之旅",
      nameEn: "Windrose",
      interest: "多人生存",
      genre: "海盜 PvE 生存冒險 / 開放世界建造",
      developer: "Windrose Crew（發行：Pocketpair）",
      platforms: ["PC"],
      playerCount: "單人 / 最多 8 人線上合作（建議最多 4 人以確保最佳效能）",
      released: "2026年4月14日 搶先體驗",
      sort: "2026-04-14",
      added: "2026-12-30",
      rating: "特別好評 87%（50,000+ 則）",
      reason: "《風啟之旅》由 Windrose Crew 開發、Pocketpair（《幻獸帕魯》發行商）發行，是一款以架空海盜時代為背景的 PvE 開放世界生存冒險——「建造、製作、生存」三位一體，兼具酣暢的海戰登艦戰鬥與海陸雙線探索；程序生成世界確保每次旅程獨一無二。最多 8 人線上合作，亦支援完整單人模式與自架伺服器；開放世界中有逾 100 個地下城與特殊地點暗藏寶藏，並以真實歷史海盜人物為原型打造超自然 Boss。2026 年 4 月 14 日搶先體驗上線，首月峰值 69,000 人同時在線並迅速突破 150 萬份銷量；Steam 整體特別好評 87%（50,000+ 則），Kotaku 稱「是我近期在線上遊戲中玩得最開心的一次」；Steam 冬季特賣 -10%（NT$ 439，原價 NT$ 488，至 2027/1/4）；EA 開發持續推進中。",
      price: { current: "NT$ 439", original: "NT$ 488", discount: "-10%", note: "", asOf: "2027-01-02", low: "NT$ 439", lowCut: "-10%", lowDate: "2026-04-14" },
      links: { steam: "https://store.steampowered.com/app/3041230/Windrose/", official: "https://playwindrose.com/" }
    },
    {
      id: "romestead",
      name: "Romestead",
      nameEn: "Romestead",
      interest: "多人生存",
      genre: "動作冒險生存建造 / 開放世界",
      developer: "Romestead Games",
      platforms: ["PC"],
      playerCount: "單人 / 最多 8 人合作（含 LAN，難度動態調整）",
      released: "2026年5月25日 搶先體驗",
      sort: "2026-05-25",
      added: "2027-01-02",
      rating: "特別好評 88%（1,530 英語則）",
      reason: "以羅馬世界末日為背景的動作冒險生存遊戲：玩家在神靈凋零的世界中對抗不死亡靈、採集資源，在程序生成的大地上建立並壯大聚落，故事主軸是恢復羅馬眾神的榮耀。含手工打造的地下城與 Boss；最多 8 人線上或 LAN 合作，難度隨玩家人數動態調整，亦支援完整單人。2026 年 5 月 25 日搶先體驗上線，Steam 特別好評 88%（1,530 英語則）；Steam 冬季特賣 -25%（NT$ 201，原價 NT$ 268，至 2027/1/4）。",
      price: { current: "NT$ 201", original: "NT$ 268", discount: "-25%", note: "", asOf: "2027-01-02", low: "", lowCut: "", lowDate: "" },
      links: { steam: "https://store.steampowered.com/app/1805320/Romestead/", official: "" }
    }
  ]
};
