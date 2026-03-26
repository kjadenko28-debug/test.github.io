/**
 * 占卜資料庫
 * 集中管理所有的運勢結果、名稱與文字，方便未來修改或擴充主題
 */
const fortunes = [
    {
        title: "大吉 🌟",
        desc: "福星高照，今天是你的奇蹟之日！",
        work: "任何提案都會順利通過，表現亮眼，長官讚賞。",
        study: "思緒清晰，學習效率有如神助，考試得心應手。",
        love: "魅力大爆發，有機會遇見心動對象，或與伴侶甜蜜升溫。",
        money: "偏財運旺盛，可能有意外之財，適合小試手氣。",
        conclusion: "大膽前進吧！全宇宙都在為你撐腰！"
    },
    {
        title: "中吉 ☀️",
        desc: "陽光明媚，一切都在穩步向好的方向發展。",
        work: "過去的付出終有回報，穩健踏實地推進任務即可。",
        study: "穩紮穩打，遇到難題也能靜下心來迎刃而解。",
        love: "關係舒適和諧，適合來一場簡單愜意的約會。",
        money: "收支平衡且有小額盈餘，適合穩健投資。",
        conclusion: "保持你的微笑，好運自然會被你吸引而來。"
    },
    {
        title: "小吉 🍀",
        desc: "微風拂面，平凡的日常中藏著美好的小確幸。",
        work: "平順無波，建議多與同事交流，建立良好的人脈。",
        study: "溫故知新，適合複習之前的進度，打好基礎。",
        love: "自然的互動最能拉近彼此距離，不用刻意表現。",
        money: "可能會省下一筆小錢，或是買到非常划算的物品。",
        conclusion: "懂得感恩身邊的小事，快樂其實就這麼簡單。"
    },
    {
        title: "平 🌊",
        desc: "風平浪靜，今天是適合沉澱與累積的一天。",
        work: "按部就班完成例行公事即可，忌急躁妄動。",
        study: "進度不快，但你的每一步走得都很扎實。",
        love: "平淡是真，給彼此多一點傾聽與陪伴的時間。",
        money: "財運平平，建議理性消費，守住錢包。",
        conclusion: "休息是為了走更長遠的路，不用急於一時。"
    },
    {
        title: "末吉 🍂",
        desc: "柳暗花明，雖然開局可能稍悶，但結果會是不錯的。",
        work: "早上可能有點卡關，但下午自然會順利推進。",
        study: "遇到瓶頸時，換個環境讀書也許會有新靈感。",
        love: "小摩擦若能好好溝通說開，感情反而會更加深厚。",
        money: "避免衝動購物，先將錢安穩地存在口袋裡。",
        conclusion: "保持耐心等候，好事總是需要多磨的！"
    },
    {
        title: "吉凶未交 ⏳",
        desc: "命運的選擇權在你手上，態度將決定今天的運勢走向。",
        work: "遇到挑戰請勇敢接下，這可能是你表現的轉機。",
        study: "多問問題，不要因為害羞而帶著疑惑過夜。",
        love: "主動出擊或是順其自然，全由你決定。",
        money: "如果有猶豫不決的消費，今天就先不要花錢。",
        conclusion: "命運就像黏土，想捏成什麼樣子全憑你自己的雙手。"
    },
    {
        title: "大凶退散 🛡️",
        desc: "雖然會有些小考驗，但你完全有能力輕鬆化解！",
        work: "特別注意溝通細節，避免信件或訊息傳遞發生誤會。",
        study: "容易分心，建議讀書時把手機放到另一個房間去。",
        love: "別鑽牛角尖，多給對方與自己一點信任空間。",
        money: "出門小心保管財物，檢查隨身物品避免遺失。",
        conclusion: "考驗是幫助成長的最佳肥料，跨過去你就更強大了。"
    },
    {
        title: "神秘吉 🔮",
        desc: "直覺特別靈敏，今天請相信你的第一印象與靈感。",
        work: "腦中突然閃現的靈感，可能會為團隊帶來大突破。",
        study: "平時累積的冷門知識可能會在今天派上大用場。",
        love: "一段不期而遇的緣分正在某處悄悄醞釀著。",
        money: "有機會發掘新的開源管道或賺錢點子。",
        conclusion: "相信你的直覺，它今天是你最好的指南針與護身符。"
    },
    {
        title: "努力吉 💪",
        desc: "沒有天上掉下來的餡餅，但你的汗水全都會變成黃金。",
        work: "越努力越幸運，多付出的心力絕對會被重要的人看見。",
        study: "今天適合攻克最難的科目，完成後的成就感無與倫比。",
        love: "為對方準備手作小禮物或貼心舉動，好感度會大加分。",
        money: "正財運佳，適合著手規劃長期的理財計畫。",
        conclusion: "天道酬勤，你流下的每一滴汗水現在都在閃閃發光。"
    },
    {
        title: "療癒吉 ☕",
        desc: "你需要放慢一下腳步了，今天是好好照顧自己的一天。",
        work: "別把所有責任都往身上攬，適當向同事求助。",
        study: "太累了就去睡一覺吧，大腦需要一點重組的時間。",
        love: "在愛別人之前，記得先好好擁抱並愛護自己。",
        money: "花點小錢買杯好咖啡或甜點犒賞自己是完全值得的。",
        conclusion: "請溫柔地對待這個世界，同時也要溫柔地對待你自己。"
    }
];

// 取得所有 DOM 元素
const elements = {
    divinationArea: document.getElementById('divination-area'),
    resultArea: document.getElementById('result-area'),
    crystalBall: document.getElementById('draw-btn'),
    startBtn: document.getElementById('draw-btn-text'),
    retryBtn: document.getElementById('retry-btn'),
    
    // 結果區塊元素
    resultTitle: document.getElementById('result-title'),
    resultDesc: document.getElementById('result-desc'),
    aspectWork: document.getElementById('aspect-work'),
    aspectStudy: document.getElementById('aspect-study'),
    aspectLove: document.getElementById('aspect-love'),
    aspectMoney: document.getElementById('aspect-money'),
    conclusion: document.getElementById('result-conclusion')
};

/**
 * 執行占卜流程
 */
function drawFortune() {
    // 1. 防止重複點擊並播放占卜狀態動畫
    elements.crystalBall.classList.add('shaking');
    elements.startBtn.disabled = true;
    elements.startBtn.textContent = '感應宇宙能量中...';

    // 2. 模擬占卜時間 (1.5秒)
    setTimeout(() => {
        elements.crystalBall.classList.remove('shaking');
        
        // 3. 取得隨機結果
        const randomIndex = Math.floor(Math.random() * fortunes.length);
        const result = fortunes[randomIndex];

        // 4. 填入資料到結果區塊
        elements.resultTitle.textContent = result.title;
        elements.resultDesc.textContent = result.desc;
        elements.aspectWork.textContent = result.work;
        elements.aspectStudy.textContent = result.study;
        elements.aspectLove.textContent = result.love;
        elements.aspectMoney.textContent = result.money;
        elements.conclusion.textContent = result.conclusion;

        // 5. 切換畫面顯示
        elements.divinationArea.classList.add('hidden');
        elements.resultArea.classList.remove('hidden');

        // 6. 恢復按鈕預設狀態，為下次占卜做準備
        elements.startBtn.disabled = false;
        elements.startBtn.textContent = '開始占卜';

    }, 1500); 
}

/**
 * 重設畫面，返回占卜首頁
 */
function resetFortune() {
    elements.resultArea.classList.add('hidden');
    elements.divinationArea.classList.remove('hidden');
}

// 綁定事件監聽器
elements.crystalBall.addEventListener('click', drawFortune);
elements.startBtn.addEventListener('click', drawFortune);
elements.retryBtn.addEventListener('click', resetFortune);
