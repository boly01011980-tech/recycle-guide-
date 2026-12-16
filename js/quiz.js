// 50 題台灣生活垃圾分類題庫（0: 一般垃圾, 1: 資源回收, 2: 廚餘）
const quizData = [
  {
    question: "喝完的手搖飲塑膠杯（已沖洗乾淨），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "塑膠飲料杯屬於塑膠容器類，沖洗乾淨後可資源回收。"
  },
  {
    question: "手搖飲杯口撕下來的「塑膠封膜」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "封膜材質薄且常沾黏膠水、體積小，一般列為一般垃圾。"
  },
  {
    question: "喝珍珠奶茶用的塑膠吸管，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "塑膠吸管體積過小，回收廠分選設備無法篩選，應丟入一般垃圾。"
  },
  {
    question: "吃剩的雞骨頭、豬大骨，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "大骨頭質地堅硬不易分解，會損壞廚餘處理設備，需丟一般垃圾。"
  },
  {
    question: "吃完蛤蜊、蚵仔剩下的硬殼，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "貝殼類屬於硬質廢棄物，會刮傷破碎機具，應丟入一般垃圾。"
  },
  {
    question: "啃完的玉米芯與厚重的榴槤殼，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "粗纖維果核與硬殼不易腐熟分解，多數縣市規定丟一般垃圾。"
  },
  {
    question: "擦過嘴巴的衛生紙、面紙，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "衛生紙遇水即碎且有衛生疑慮，不可與廢紙混合回收。"
  },
  {
    question: "超商結帳拿到的「電子發票證明聯」（感熱紙），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "電子發票為感熱紙，表面含有化學顯色塗層，不可投入紙類回收。"
  },
  {
    question: "傳統長條形的「紙本統一發票」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "傳統長條紙本發票為一般紙張材質，可作為廢紙類資源回收。"
  },
  {
    question: "削下來的香蕉皮、橘子皮與蘋果核，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 2,
    explanation: "一般果皮與果核屬於可分解有機物，應投入廚餘回收。"
  },
  {
    question: "泡過的茶葉渣與濾掛式咖啡倒出的咖啡渣，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 2,
    explanation: "茶葉渣與咖啡渣可製成堆肥，屬於廚餘類（濾掛紙袋本身則丟一般垃圾）。"
  },
  {
    question: "過期發霉的麵包與吃剩的白飯，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 2,
    explanation: "過期食品與剩飯皆為食物殘渣，去除包裝後應丟入廚餘。"
  },
  {
    question: "吃完並用水沖洗乾淨的「紙製便當盒」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "只要去除殘渣並洗淨油垢，紙餐盒屬於「紙容器類」資源回收。"
  },
  {
    question: "沾滿紅油與菜渣、完全沒有清洗的紙餐盒，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "嚴重油汙且未清理的紙容器無法再生處理，只能丟入一般垃圾。"
  },
  {
    question: "裝鹽酥雞、油條的「防油紙袋」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "防油紙袋內層有塑膠淋膜且沾滿油脂，無法紙類回收，應丟一般垃圾。"
  },
  {
    question: "網購收到的乾淨瓦楞紙箱（已拆開壓平），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "瓦楞紙箱屬於廢紙類資源回收，拆開壓平更方便清潔人員清運。"
  },
  {
    question: "從網購紙箱上撕下來的「透明膠帶」與「宅配託運單」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "膠帶為黏膠塑膠、託運單多為感熱貼紙，兩者皆不可回收。"
  },
  {
    question: "網購包裹裡乾淨的「氣泡布（泡泡紙）」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "乾淨無髒汙的氣泡布屬於可回收塑膠材質，壓平洩氣後可交給資源回收。"
  },
  {
    question: "乾淨、無油漬且可透光的塑膠提袋，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "單一材質、乾淨無油汙的塑膠袋可集結後交給資源回收。"
  },
  {
    question: "吃完洋芋片的「鋁箔夾層包裝袋」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "零食袋內層為塑膠與鋁箔複合材質，難以分離再生，應丟一般垃圾。"
  },
  {
    question: "喝完的鋁箔包飲料（如麥香紅茶，已壓扁），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "鋁箔包屬於紙容器類資源回收，吸管與塑膠套需先取下丟一般垃圾。"
  },
  {
    question: "喝完的寶特瓶（已沖洗並壓扁），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "寶特瓶為 PET 塑膠容器，沖洗壓扁後可資源回收。"
  },
  {
    question: "寶特瓶上的「塑膠瓶蓋」與「外包裝塑膠膜」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "瓶蓋（PP/PE）與外包裝膜（PVC/OPS）皆為可回收塑膠材質。"
  },
  {
    question: "喝完的汽水鋁罐與洗淨的鮪魚鐵罐，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "鐵罐與鋁罐屬於金屬容器類，沖洗後可資源回收。"
  },
  {
    question: "喝完的玻璃飲料瓶與用完的醬油玻璃瓶，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "玻璃容器清洗後可資源回收，建議與其他回收物分開裝袋防破。"
  },
  {
    question: "不小心打破的玻璃杯或陶瓷碗盤，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "陶瓷與強化玻璃熔點不同無法與一般玻璃瓶混燒，請用報紙包好標示後丟一般垃圾。"
  },
  {
    question: "整理衣櫃清出來的「乾淨、無破損舊外衣褲」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "乾淨可穿的外衣褲可投入合法舊衣回收箱或交給資源回收車。"
  },
  {
    question: "穿過的舊內衣褲、襪子與破損髒汙的抹布，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "基於衛生與再利用考量，貼身衣物、襪子與破損布料不納入舊衣回收，應丟一般垃圾。"
  },
  {
    question: "不再需要的絨毛娃娃、枕頭與棉被，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "填充物與寢具不屬於舊衣回收項目，一般尺寸裝入垃圾袋丟一般垃圾即可。"
  },
  {
    question: "乾淨無油漬的白色保麗龍生鮮托盤或防撞材，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "乾淨的發泡聚苯乙烯（保麗龍）可資源回收，需單獨打包避免碎裂飛散。"
  },
  {
    question: "沾滿油漬與醬汁、難以洗淨的保麗龍湯碗，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "油汙滲入孔隙的保麗龍無法再生利用，應丟入一般垃圾。"
  },
  {
    question: "用完的乾電池與手錶鈕扣電池，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "廢電池含重金屬且受擠壓易起火，必須單獨交給超商或資源回收車。"
  },
  {
    question: "膨脹或壞掉的「行動電源」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "行動電源內含鋰電池，絕對不可丟一般垃圾車壓縮，需交給資源回收車或超商回收。"
  },
  {
    question: "壞掉的日光燈管與 LED 燈泡，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "廢照明光源屬於公告應回收項目，請用紙套包好防破後交給回收人員。"
  },
  {
    question: "過期不再使用的「一般感冒藥丸與藥水」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "一般家用藥物切勿沖入馬桶，應將藥水倒入夾鏈袋以茶葉渣吸附後連同藥丸丟一般垃圾。"
  },
  {
    question: "烤肉用完且已完全澆熄冷卻的木炭灰燼，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "冷卻後的木炭灰燼屬於不可回收廢棄物，確認無火苗後裝袋丟一般垃圾。"
  },
  {
    question: "打蛋料理剩下的「雞蛋殼」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 2,
    explanation: "蛋殼富含鈣質且易粉碎分解，多數縣市列為堆肥廚餘回收。"
  },
  {
    question: "吃剩的火鍋湯底與食物殘渣，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 2,
    explanation: "食物殘渣屬於廚餘，丟棄前建議先瀝除過多湯水再倒入廚餘桶。"
  },
  {
    question: "過期的奶粉、麵粉與未受潮的五穀雜糧，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 2,
    explanation: "過期粉類與穀物屬於可堆肥廚餘，拆封倒出內容物後，外包裝再依材質分類。"
  },
  {
    question: "用完的卡式爐小瓦斯罐（已確認完全排空），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "高壓容器屬於資源回收，需在通風處確認無殘留氣體並單獨交給回收人員。"
  },
  {
    question: "已經擠乾淨的「牙膏塑膠軟管」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "牙膏軟管屬於塑膠容器類，將內容物擠淨後可交給資源回收。"
  },
  {
    question: "刷毛已經開花、淘汰不用的「牙刷」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "牙刷刷頭與刷柄為複合材質且體積小，一般列為一般垃圾。"
  },
  {
    question: "隱形眼鏡的「PP 塑膠空盒」（已撕除上層鋁箔封膜），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "撕除鋁箔膜後的塑膠空盒為單一 PP 材質，可作為塑膠容器回收。"
  },
  {
    question: "戴完取下的「拋棄式隱形眼鏡片」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "隱形眼鏡片為水膠或矽水膠聚合物，不可沖入馬桶，應丟入一般垃圾。"
  },
  {
    question: "餅乾與海苔包裝袋裡附的「乾燥劑與脫氧劑」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "乾燥劑與脫氧劑不可回收也不屬於廚餘，直接丟入一般垃圾即可。"
  },
  {
    question: "看過的報紙、雜誌與影印紙（無塑膠封套），應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "純紙類製品皆可捆綁或裝袋後交給廢紙類資源回收。"
  },
  {
    question: "經過「塑膠護貝」的獎狀或菜單，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "護貝紙因塑膠膜與紙張緊密熱壓無法分離，散漿時會造成困擾，應丟一般垃圾。"
  },
  {
    question: "骨架斷掉、壞掉不能修的「雨傘」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "雨傘的金屬傘骨可回收再利用，可拆下傘布丟一般垃圾，或整支交給資源回收車分類。"
  },
  {
    question: "清理貓砂盆鏟出來的「結塊貓砂與寵物排泄物」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 0,
    explanation: "寵物排泄物與一般貓砂不可投入廚餘桶，應裝袋丟入一般垃圾。"
  },
  {
    question: "摔過受損或過期淘汰的「機車安全帽」，應該丟哪一類？",
    options: ["一般垃圾", "資源回收", "廚餘"],
    answer: 1,
    explanation: "安全帽外殼為複合塑膠材質，多數縣市可直接交給資源回收車回收。"
  }
];

let currentQuiz = [];
let currentIndex = 0;
let scoreCount = 0;
let hasAnswered = false;

const progressTextEl = document.getElementById("progress-text");
const scoreLiveEl = document.getElementById("score-live");
const progressFillEl = document.getElementById("progress-fill");
const gameBoxEl = document.getElementById("quiz-game-box");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackBoxEl = document.getElementById("feedback-box");
const nextBtnEl = document.getElementById("next-btn");
const resultEl = document.getElementById("quiz-result");

// 隨機抽選 10 題
function getRandomQuestions(allQuestions, count = 10) {
  const copy = [...allQuestions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

// 開始新的一局測驗
function startQuiz() {
  currentQuiz = getRandomQuestions(quizData, 10);
  currentIndex = 0;
  scoreCount = 0;
  resultEl.style.display = "none";
  gameBoxEl.style.display = "block";
  showQuestion();
}

// 顯示目前這一題
function showQuestion() {
  hasAnswered = false;
  const item = currentQuiz[currentIndex];
  const letters = ["A", "B", "C"];

  // 更新上方題號、分數與進度條
  progressTextEl.textContent = `第 ${currentIndex + 1} / ${currentQuiz.length} 題`;
  scoreLiveEl.textContent = `目前答對：${scoreCount} 題`;
  progressFillEl.style.width = `${((currentIndex + 1) / currentQuiz.length) * 100}%`;

  questionTextEl.textContent = `${currentIndex + 1}. ${item.question}`;
  optionsContainerEl.innerHTML = "";
  feedbackBoxEl.style.display = "none";
  nextBtnEl.style.display = "none";

  // 產生大顆選擇題按鈕
  item.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `
      <span class="choice-left">
        <span class="choice-letter">${letters[idx]}</span>
        <span>${optText}</span>
      </span>
      <span class="status-tag"></span>
    `;
    btn.addEventListener("click", () => selectOption(idx, btn));
    optionsContainerEl.appendChild(btn);
  });
}

// 點選答案後即時批改
function selectOption(selectedIndex, clickedBtn) {
  if (hasAnswered) return;
  hasAnswered = true;

  const item = currentQuiz[currentIndex];
  const allBtns = optionsContainerEl.querySelectorAll(".choice-btn");

  // 鎖定所有按鈕避免重複點擊
  allBtns.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === item.answer) {
    scoreCount++;
    clickedBtn.classList.add("correct");
    clickedBtn.querySelector(".status-tag").textContent = "✓ 答對了";
    scoreLiveEl.textContent = `目前答對：${scoreCount} 題`;
  } else {
    clickedBtn.classList.add("wrong");
    clickedBtn.querySelector(".status-tag").textContent = "✕ 答錯囉";

    // 自動把正確選項亮綠燈
    const correctBtn = allBtns[item.answer];
    correctBtn.classList.add("correct");
    correctBtn.querySelector(".status-tag").textContent = "✓ 正確答案";
  }

  // 顯示小解析與下一題按鈕
  feedbackBoxEl.innerHTML = `<strong>💡 分類小解析：</strong>${item.explanation}`;
  feedbackBoxEl.style.display = "block";

  nextBtnEl.textContent =
    currentIndex === currentQuiz.length - 1 ? "查看總成績 🎉" : "下一題 →";
  nextBtnEl.style.display = "inline-block";
}

// 切換下一題或進入結算畫面
function handleNext() {
  currentIndex++;
  if (currentIndex < currentQuiz.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// 顯示最終成績
function showResult() {
  gameBoxEl.style.display = "none";
  const finalScore = Math.round((scoreCount / currentQuiz.length) * 100);

  let rankTitle = "🌱 環保見習生";
  let message = "台灣垃圾分類有很多小細節，再多挑戰幾次就能全部記起來！";

  if (finalScore === 100) {
    rankTitle = "🏆 滿分分類大師";
    message = "太神啦！10 題全對，連最容易搞混的魔王題都難不倒你！";
  } else if (finalScore >= 80) {
    rankTitle = "🌿 環保分類小達人";
    message = "非常厲害！你對台灣垃圾分類已經相當熟悉了！";
  } else if (finalScore >= 60) {
    rankTitle = "♻️ 合格回收小幫手";
    message = "順利及格過關！再玩一局挑戰更高分吧！";
  }

  resultEl.innerHTML = `
    <div class="result-rank">${rankTitle}</div>
    <div class="result-score">${finalScore} 分</div>
    <p class="result-detail">
      共 10 題，你答對了 <strong>${scoreCount}</strong> 題！<br>${message}
    </p>
    <div class="result-btns">
      <button type="button" id="restart-btn" class="action-btn">再挑戰一次（抽新題目）</button>
      <a href="index.html" class="secondary-btn">返回首頁</a>
    </div>
  `;
  resultEl.style.display = "block";

  document.getElementById("restart-btn").addEventListener("click", startQuiz);
}

nextBtnEl.addEventListener("click", handleNext);
startQuiz();
