const QUIZ_UI = {
  "zh-Hant": {
    backHome: "← 返回首頁",
    badge: "題庫 50 題・隨機出題",
    title: "環保知識挑戰站",
    subtitle: "點擊下方選項按鈕作答，系統會立刻告訴你對錯與正確分類原因！",
    options: ["一般垃圾", "資源回收", "廚餘"],
    progress: (curr, total) => `第 ${curr} / ${total} 題`,
    scoreLive: (score) => `目前答對：${score} 題`,
    correctTag: "✓ 答對了",
    wrongTag: "✕ 答錯囉",
    answerTag: "✓ 正確答案",
    explanationPrefix: "💡 分類小解析：",
    nextBtn: "下一題 →",
    viewResultBtn: "查看總成績 🎉",
    scoreUnit: "分",
    resultDetail: (total, score, msg) =>
      `共 ${total} 題，你答對了 <strong>${score}</strong> 題！<br>${msg}`,
    restartBtn: "再挑戰一次（抽新題目）",
    backHomeBtn: "返回首頁",
    ranks: {
      master: ["🏆 滿分分類大師", "太神啦！10 題全對，連最容易搞混的魔王題都難不倒你！"],
      pro: ["🌿 環保分類小達人", "非常厲害！你對台灣垃圾分類已經相當熟悉了！"],
      helper: ["♻️ 合格回收小幫手", "順利及格過關！再玩一局挑戰更高分吧！"],
      trainee: ["🌱 環保見習生", "台灣垃圾分類有很多小細節，再多挑戰幾次就能全部記起來！"]
    }
  },
  en: {
    backHome: "← Back to Home",
    badge: "50 Questions · Random Quiz",
    title: "Eco Quiz Challenge",
    subtitle: "Tap an option below to answer — you'll see right away if you're correct and why!",
    options: ["General Waste", "Recyclables", "Food Waste"],
    progress: (curr, total) => `Question ${curr} / ${total}`,
    scoreLive: (score) => `Correct: ${score}`,
    correctTag: "✓ Correct!",
    wrongTag: "✕ Wrong",
    answerTag: "✓ Correct Answer",
    explanationPrefix: "💡 Explanation: ",
    nextBtn: "Next →",
    viewResultBtn: "View Results 🎉",
    scoreUnit: "pts",
    resultDetail: (total, score, msg) =>
      `You got <strong>${score}</strong> out of ${total} right!<br>${msg}`,
    restartBtn: "Play Again (New Questions)",
    backHomeBtn: "Back to Home",
    ranks: {
      master: ["🏆 Sorting Master", "Amazing! 10/10 — even the trickiest questions couldn't stump you!"],
      pro: ["🌿 Eco Sorting Pro", "Awesome job! You know Taiwan's waste sorting rules very well!"],
      helper: ["♻️ Recycling Helper", "You passed! Play another round to aim for a higher score!"],
      trainee: ["🌱 Eco Trainee", "Waste sorting has lots of small details — try again to master them all!"]
    }
  },
  vi: {
    backHome: "← Về trang chủ",
    badge: "50 câu hỏi · Ngẫu nhiên",
    title: "Thử thách kiến thức xanh",
    subtitle: "Chọn đáp án bên dưới, hệ thống sẽ báo đúng/sai và giải thích ngay!",
    options: ["Rác thường", "Rác tái chế", "Rác thực phẩm"],
    progress: (curr, total) => `Câu ${curr} / ${total}`,
    scoreLive: (score) => `Đúng: ${score}`,
    correctTag: "✓ Chính xác!",
    wrongTag: "✕ Chưa đúng",
    answerTag: "✓ Đáp án đúng",
    explanationPrefix: "💡 Giải thích: ",
    nextBtn: "Câu tiếp →",
    viewResultBtn: "Xem kết quả 🎉",
    scoreUnit: "điểm",
    resultDetail: (total, score, msg) =>
      `Bạn đã trả lời đúng <strong>${score}</strong> / ${total} câu!<br>${msg}`,
    restartBtn: "Thử lại (Câu hỏi mới)",
    backHomeBtn: "Về trang chủ",
    ranks: {
      master: ["🏆 Bậc thầy phân loại", "Quá đỉnh! Đúng 10/10 — không câu nào làm khó được bạn!"],
      pro: ["🌿 Cao thủ phân loại xanh", "Rất giỏi! Bạn đã nắm rất vững quy định phân loại rác!"],
      helper: ["♻️ Trợ thủ tái chế", "Đã vượt qua! Chơi thêm lượt nữa để đạt điểm cao hơn nhé!"],
      trainee: ["🌱 Thực tập sinh xanh", "Phân loại rác có nhiều chi tiết nhỏ, thử lại vài lần là nhớ hết ngay!"]
    }
  }
};

function getQuizLang() {
  const saved =
    localStorage.getItem("selectedLang") ||
    window.currentLanguage ||
    window.currentLang ||
    "zh-Hant";
  return QUIZ_UI[saved] ? saved : "zh-Hant";
}
const quizData = [
  {
    question: "喝完的手搖飲塑膠杯（已沖洗乾淨），應該丟哪一類？",
    question_en: "Where should a rinsed plastic bubble tea cup go?",
    question_vi: "Ly nhựa trà sữa đã rửa sạch nên bỏ vào loại nào?",
    answer: 1,
    explanation: "塑膠飲料杯屬於塑膠容器類，沖洗乾淨後可資源回收。",
    explanation_en: "Plastic beverage cups are plastic containers and can be recycled once rinsed.",
    explanation_vi: "Ly nhựa thuộc nhóm hộp nhựa, có thể tái chế sau khi rửa sạch."
  },
  {
    question: "手搖飲杯口撕下來的「塑膠封膜」，應該丟哪一類？",
    question_en: "Where should the peeled plastic sealing film from a drink cup go?",
    question_vi: "Màng nhựa niêm phong miệng ly trà sữa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "封膜材質薄且常沾黏膠水、體積小，一般列為一般垃圾。",
    explanation_en: "Sealing film is thin, small, and often has glue residue, so it goes in general waste.",
    explanation_vi: "Màng ép mỏng, nhỏ và thường dính keo nên bỏ vào rác thường."
  },
  {
    question: "喝珍珠奶茶用的塑膠吸管，應該丟哪一類？",
    question_en: "Where should a plastic bubble tea straw go?",
    question_vi: "Ống hút nhựa uống trà sữa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "塑膠吸管體積過小，回收廠分選設備無法篩選，應丟入一般垃圾。",
    explanation_en: "Plastic straws are too small for sorting machines and belong in general waste.",
    explanation_vi: "Ống hút nhựa quá nhỏ, máy phân loại không xử lý được nên bỏ vào rác thường."
  },
  {
    question: "吃剩的雞骨頭、豬大骨，應該丟哪一類？",
    question_en: "Where should leftover chicken bones or large pork bones go?",
    question_vi: "Xương gà hoặc xương heo lớn còn thừa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "大骨頭質地堅硬不易分解，會損壞廚餘處理設備，需丟一般垃圾。",
    explanation_en: "Large bones are hard to break down and can damage food waste equipment, so put them in general waste.",
    explanation_vi: "Xương lớn cứng, khó phân hủy và làm hỏng máy xử lý rác thực phẩm nên bỏ rác thường."
  },
  {
    question: "吃完蛤蜊、蚵仔剩下的硬殼，應該丟哪一類？",
    question_en: "Where should clam or oyster shells go after eating?",
    question_vi: "Vỏ nghêu, vỏ hàu sau khi ăn nên bỏ vào loại nào?",
    answer: 0,
    explanation: "貝殼類屬於硬質廢棄物，會刮傷破碎機具，應丟入一般垃圾。",
    explanation_en: "Shells are hard waste that can scratch shredders, so dispose of them as general waste.",
    explanation_vi: "Vỏ sò ốc là rác cứng dễ làm xước máy nghiền nên bỏ vào rác thường."
  },
  {
    question: "啃完的玉米芯與厚重的榴槤殼，應該丟哪一類？",
    question_en: "Where should eaten corn cobs and heavy durian husks go?",
    question_vi: "Cùi bắp đã ăn và vỏ sầu riêng dày nên bỏ vào loại nào?",
    answer: 0,
    explanation: "粗纖維果核與硬殼不易腐熟分解，多數縣市規定丟一般垃圾。",
    explanation_en: "Fibrous cores and thick husks compost poorly, so most cities require general waste.",
    explanation_vi: "Cùi xơ và vỏ cứng khó ủ phân, đa số địa phương quy định bỏ rác thường."
  },
  {
    question: "擦過嘴巴的衛生紙、面紙，應該丟哪一類？",
    question_en: "Where should used toilet paper or facial tissues go?",
    question_vi: "Giấy vệ sinh hoặc khăn giấy đã lau miệng nên bỏ vào loại nào?",
    answer: 0,
    explanation: "衛生紙遇水即碎且有衛生疑慮，不可與廢紙混合回收。",
    explanation_en: "Tissues disintegrate in water and pose hygiene concerns, so do not recycle with paper.",
    explanation_vi: "Giấy lau dễ rã khi gặp nước và có yếu tố vệ sinh nên không tái chế cùng giấy."
  },
  {
    question: "超商結帳拿到的「電子發票證明聯」（感熱紙），應該丟哪一類？",
    question_en: "Where should a thermal-paper convenience store e-invoice receipt go?",
    question_vi: "Hóa đơn điện tử giấy nhiệt ở cửa hàng tiện lợi nên bỏ vào loại nào?",
    answer: 0,
    explanation: "電子發票為感熱紙，表面含有化學顯色塗層，不可投入紙類回收。",
    explanation_en: "Thermal receipts have chemical coatings and cannot be recycled as paper.",
    explanation_vi: "Hóa đơn giấy nhiệt có lớp phủ hóa chất nên không bỏ vào tái chế giấy."
  },
  {
    question: "傳統長條形的「紙本統一發票」，應該丟哪一類？",
    question_en: "Where should traditional long paper uniform invoices go?",
    question_vi: "Hóa đơn giấy truyền thống dạng dài nên bỏ vào loại nào?",
    answer: 1,
    explanation: "傳統長條紙本發票為一般紙張材質，可作為廢紙類資源回收。",
    explanation_en: "Traditional paper invoices are standard paper and can be recycled as waste paper.",
    explanation_vi: "Hóa đơn giấy truyền thống là giấy thường nên có thể tái chế cùng giấy vụn."
  },
  {
    question: "削下來的香蕉皮、橘子皮與蘋果核，應該丟哪一類？",
    question_en: "Where should banana peels, orange peels, and apple cores go?",
    question_vi: "Vỏ chuối, vỏ cam và lõi táo gọt ra nên bỏ vào loại nào?",
    answer: 2,
    explanation: "一般果皮與果核屬於可分解有機物，應投入廚餘回收。",
    explanation_en: "Fruit peels and cores are biodegradable organics and belong in food waste.",
    explanation_vi: "Vỏ và lõi trái cây là hữu cơ dễ phân hủy nên bỏ vào rác thực phẩm."
  },
  {
    question: "泡過的茶葉渣與濾掛式咖啡倒出的咖啡渣，應該丟哪一類？",
    question_en: "Where should steeped tea leaves and dumped drip-coffee grounds go?",
    question_vi: "Bã trà đã pha và bã cà phê lọc nên bỏ vào loại nào?",
    answer: 2,
    explanation: "茶葉渣與咖啡渣可製成堆肥，屬於廚餘類（濾掛紙袋本身則丟一般垃圾）。",
    explanation_en: "Tea leaves and coffee grounds can be composted as food waste (filter bags go in general waste).",
    explanation_vi: "Bã trà và bã cà phê có thể ủ phân (túi lọc bỏ rác thường)."
  },
  {
    question: "過期發霉的麵包與吃剩的白飯，應該丟哪一類？",
    question_en: "Where should expired moldy bread and leftover cooked rice go?",
    question_vi: "Bánh mì mốc hết hạn và cơm nguội còn thừa nên bỏ vào loại nào?",
    answer: 2,
    explanation: "過期食品與剩飯皆為食物殘渣，去除包裝後應丟入廚餘。",
    explanation_en: "Expired food and leftover rice are food scraps; remove packaging and put in food waste.",
    explanation_vi: "Thực phẩm hết hạn và cơm thừa là rác thực phẩm, bỏ bao bì rồi cho vào nhóm này."
  },
  {
    question: "吃完並用水沖洗乾淨的「紙製便當盒」，應該丟哪一類？",
    question_en: "Where should a rinsed paper lunch box go?",
    question_vi: "Hộp cơm giấy đã ăn xong và rửa sạch nên bỏ vào loại nào?",
    answer: 1,
    explanation: "只要去除殘渣並洗淨油垢，紙餐盒屬於「紙容器類」資源回收。",
    explanation_en: "Once food scraps and grease are rinsed off, paper lunch boxes are recyclable paper containers.",
    explanation_vi: "Sau khi gạt hết thức ăn và rửa sạch dầu mỡ, hộp cơm giấy thuộc nhóm tái chế."
  },
  {
    question: "沾滿紅油與菜渣、完全沒有清洗的紙餐盒，應該丟哪一類？",
    question_en: "Where should an unrinsed paper lunch box covered in oil and scraps go?",
    question_vi: "Hộp cơm giấy dính đầy dầu đỏ và thức ăn chưa rửa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "嚴重油汙且未清理的紙容器無法再生處理，只能丟入一般垃圾。",
    explanation_en: "Heavily soiled, unrinsed paper containers cannot be recycled and go in general waste.",
    explanation_vi: "Hộp giấy bám nhiều dầu mỡ chưa vệ sinh không thể tái chế nên bỏ rác thường."
  },
  {
    question: "裝鹽酥雞、油條的「防油紙袋」，應該丟哪一類？",
    question_en: "Where should greaseproof paper bags from fried chicken or youtiao go?",
    question_vi: "Túi giấy chống dầu đựng gà rán hoặc quẩy nên bỏ vào loại nào?",
    answer: 0,
    explanation: "防油紙袋內層有塑膠淋膜且沾滿油脂，無法紙類回收，應丟一般垃圾。",
    explanation_en: "Greaseproof bags have plastic linings and oil residue, so they go in general waste.",
    explanation_vi: "Túi giấy chống dầu có lớp tráng nhựa và dính dầu nên bỏ vào rác thường."
  },
  {
    question: "網購收到的乾淨瓦楞紙箱（已拆開壓平），應該丟哪一類？",
    question_en: "Where should clean, flattened corrugated cardboard shipping boxes go?",
    question_vi: "Thùng carton sạch đã tháo và ép phẳng nên bỏ vào loại nào?",
    answer: 1,
    explanation: "瓦楞紙箱屬於廢紙類資源回收，拆開壓平更方便清潔人員清運。",
    explanation_en: "Cardboard boxes are recyclable waste paper; flattening them makes collection easier.",
    explanation_vi: "Thùng carton là giấy tái chế, tháo ra ép phẳng sẽ tiện thu gom hơn."
  },
  {
    question: "從網購紙箱上撕下來的「透明膠帶」與「宅配託運單」，應該丟哪一類？",
    question_en: "Where should peeled clear packing tape and shipping labels go?",
    question_vi: "Băng keo trong và phiếu vận đơn bóc từ thùng hàng nên bỏ vào loại nào?",
    answer: 0,
    explanation: "膠帶為黏膠塑膠、託運單多為感熱貼紙，兩者皆不可回收。",
    explanation_en: "Packing tape is adhesive plastic and shipping labels are mostly thermal stickers; neither is recyclable.",
    explanation_vi: "Băng keo và nhãn vận đơn nhiệt đều không thể tái chế nên bỏ rác thường."
  },
  {
    question: "網購包裹裡乾淨的「氣泡布（泡泡紙）」，應該丟哪一類？",
    question_en: "Where should clean bubble wrap from a parcel go?",
    question_vi: "Màng xốp hơi sạch trong kiện hàng nên bỏ vào loại nào?",
    answer: 1,
    explanation: "乾淨無髒汙的氣泡布屬於可回收塑膠材質，壓平洩氣後可交給資源回收。",
    explanation_en: "Clean bubble wrap is recyclable plastic; deflate and recycle it.",
    explanation_vi: "Màng xốp hơi sạch là nhựa tái chế, xẹp khí rồi đem tái chế."
  },
  {
    question: "乾淨、無油漬且可透光的塑膠提袋，應該丟哪一類？",
    question_en: "Where should clean, oil-free, translucent plastic carry bags go?",
    question_vi: "Túi xách nhựa sạch, không dính dầu và hơi trong nên bỏ vào loại nào?",
    answer: 1,
    explanation: "單一材質、乾淨無油汙的塑膠袋可集結後交給資源回收。",
    explanation_en: "Clean, oil-free single-material plastic bags can be bundled for recycling.",
    explanation_vi: "Túi nhựa một lớp, sạch và không dính dầu có thể gom lại tái chế."
  },
  {
    question: "吃完洋芋片的「鋁箔夾層包裝袋」，應該丟哪一類？",
    question_en: "Where should empty foil-lined potato chip bags go?",
    question_vi: "Bao bì khoai tây chiên có lớp lót bạc nên bỏ vào loại nào?",
    answer: 0,
    explanation: "零食袋內層為塑膠與鋁箔複合材質，難以分離再生，應丟一般垃圾。",
    explanation_en: "Chip bags are multi-layer plastic and foil laminates that are hard to separate, so use general waste.",
    explanation_vi: "Bao bim là màng ghép nhựa và nhôm khó tách lớp nên bỏ rác thường."
  },
  {
    question: "喝完的鋁箔包飲料（如麥香紅茶，已壓扁），應該丟哪一類？",
    question_en: "Where should a flattened foil-pack drink carton go?",
    question_vi: "Hộp giấy bạc uống xong đã ép dẹp nên bỏ vào loại nào?",
    answer: 1,
    explanation: "鋁箔包屬於紙容器類資源回收，吸管與塑膠套需先取下丟一般垃圾。",
    explanation_en: "Foil-pack cartons are recyclable paper containers; remove straws and sleeves first.",
    explanation_vi: "Hộp giấy bạc thuộc nhóm tái chế, tháo ống hút và màng bọc bỏ rác thường trước."
  },
  {
    question: "喝完的寶特瓶（已沖洗並壓扁），應該丟哪一類？",
    question_en: "Where should a rinsed and flattened PET bottle go?",
    question_vi: "Chai nhựa PET đã tráng sạch và ép dẹp nên bỏ vào loại nào?",
    answer: 1,
    explanation: "寶特瓶為 PET 塑膠容器，沖洗壓扁後可資源回收。",
    explanation_en: "PET bottles are recyclable plastic containers once rinsed and flattened.",
    explanation_vi: "Chai PET là nhựa tái chế sau khi rửa sạch và ép dẹp."
  },
  {
    question: "寶特瓶上的「塑膠瓶蓋」與「外包裝塑膠膜」，應該丟哪一類？",
    question_en: "Where should PET bottle caps and outer plastic shrink sleeves go?",
    question_vi: "Nắp nhựa và màng co bên ngoài chai PET nên bỏ vào loại nào?",
    answer: 1,
    explanation: "瓶蓋（PP/PE）與外包裝膜（PVC/OPS）皆為可回收塑膠材質。",
    explanation_en: "Caps (PP/PE) and outer films (PVC/OPS) are both recyclable plastics.",
    explanation_vi: "Nắp chai và màng bọc ngoài đều là nhựa có thể tái chế."
  },
  {
    question: "喝完的汽水鋁罐與洗淨的鮪魚鐵罐，應該丟哪一類？",
    question_en: "Where should empty aluminum soda cans and rinsed tuna tins go?",
    question_vi: "Lon nhôm nước ngọt và hộp thiếc cá ngừ đã rửa nên bỏ vào loại nào?",
    answer: 1,
    explanation: "鐵罐與鋁罐屬於金屬容器類，沖洗後可資源回收。",
    explanation_en: "Aluminum and tin cans are metal containers and can be recycled after rinsing.",
    explanation_vi: "Lon nhôm và hộp thiếc là bao bì kim loại nên đem tái chế sau khi rửa."
  },
  {
    question: "喝完的玻璃飲料瓶與用完的醬油玻璃瓶，應該丟哪一類？",
    question_en: "Where should empty glass drink and soy sauce bottles go?",
    question_vi: "Chai thủy tinh nước giải khát và chai nước tương rỗng nên bỏ vào loại nào?",
    answer: 1,
    explanation: "玻璃容器清洗後可資源回收，建議與其他回收物分開裝袋防破。",
    explanation_en: "Glass bottles are recyclable after rinsing; bag separately to prevent breakage.",
    explanation_vi: "Chai thủy tinh rửa sạch có thể tái chế, nên bỏ riêng túi để tránh vỡ."
  }
];
quizData.push(
  {
    question: "不小心打破的玻璃杯或陶瓷碗盤，應該丟哪一類？",
    question_en: "Where should broken glass cups or ceramic plates go?",
    question_vi: "Ly thủy tinh hoặc chén đĩa gốm sứ bị vỡ nên bỏ vào loại nào?",
    answer: 0,
    explanation: "陶瓷與強化玻璃熔點不同無法與一般玻璃瓶混燒，請用報紙包好標示後丟一般垃圾。",
    explanation_en: "Ceramics and tempered glass melt differently from bottles; wrap and label them for general waste.",
    explanation_vi: "Gốm sứ và thủy tinh cường lực không tái chế chung với chai thủy tinh; bọc kỹ rồi bỏ rác thường."
  },
  {
    question: "整理衣櫃清出來的「乾淨、無破損舊外衣褲」，應該丟哪一類？",
    question_en: "Where should clean, undamaged secondhand outerwear go?",
    question_vi: "Quần áo khoác cũ sạch sẽ, không rách nên bỏ vào loại nào?",
    answer: 1,
    explanation: "乾淨可穿的外衣褲可投入合法舊衣回收箱或交給資源回收車。",
    explanation_en: "Clean, wearable outerwear can go into authorized clothing bins or recycling trucks.",
    explanation_vi: "Quần áo ngoài còn sạch, dùng được có thể bỏ thùng thu gom đồ cũ hoặc xe tái chế."
  },
  {
    question: "穿過的舊內衣褲、襪子與破損髒汙的抹布，應該丟哪一類？",
    question_en: "Where should used underwear, socks, and torn/dirty rags go?",
    question_vi: "Đồ lót cũ, tất và khăn lau rách bẩn nên bỏ vào loại nào?",
    answer: 0,
    explanation: "基於衛生與再利用考量，貼身衣物、襪子與破損布料不納入舊衣回收，應丟一般垃圾。",
    explanation_en: "For hygiene reasons, underwear, socks, and torn rags are excluded from clothing recycling.",
    explanation_vi: "Vì lý do vệ sinh, đồ lót, tất và vải rách không thuộc nhóm tái chế đồ cũ nên bỏ rác thường."
  },
  {
    question: "不再需要的絨毛娃娃、枕頭與棉被，應該丟哪一類？",
    question_en: "Where should unwanted plush toys, pillows, and quilts go?",
    question_vi: "Thú nhồi bông, gối và chăn mền không dùng nữa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "填充物與寢具不屬於舊衣回收項目，一般尺寸裝入垃圾袋丟一般垃圾即可。",
    explanation_en: "Stuffed items and bedding aren't clothing recycling; bag standard sizes as general waste.",
    explanation_vi: "Thú nhồi bông và chăn gối không thuộc tái chế quần áo, kích thước thường bỏ rác thường."
  },
  {
    question: "乾淨無油漬的白色保麗龍生鮮托盤或防撞材，應該丟哪一類？",
    question_en: "Where should clean, grease-free white EPS foam trays or cushioning go?",
    question_vi: "Khay xốp trắng hoặc mút chèn sạch, không dính dầu nên bỏ vào loại nào?",
    answer: 1,
    explanation: "乾淨的發泡聚苯乙烯（保麗龍）可資源回收，需單獨打包避免碎裂飛散。",
    explanation_en: "Clean EPS foam can be recycled; bag it separately so pieces don't scatter.",
    explanation_vi: "Xốp EPS sạch có thể tái chế, nên gói riêng để tránh vỡ vụn bay lung tung."
  },
  {
    question: "沾滿油漬與醬汁、難以洗淨的保麗龍湯碗，應該丟哪一類？",
    question_en: "Where should greasy, sauce-stained foam soup bowls that won't clean go?",
    question_vi: "Tô xốp dính đầy dầu mỡ và nước sốt khó rửa sạch nên bỏ vào loại nào?",
    answer: 0,
    explanation: "油汙滲入孔隙的保麗龍無法再生利用，應丟入一般垃圾。",
    explanation_en: "Foam soaked with oil and sauce cannot be recycled and belongs in general waste.",
    explanation_vi: "Xốp thấm dầu mỡ không thể tái chế nên bỏ vào rác thường."
  },
  {
    question: "用完的乾電池與手錶鈕扣電池，應該丟哪一類？",
    question_en: "Where should spent dry-cell batteries and watch button cells go?",
    question_vi: "Pin khô đã dùng hết và pin cúc áo đồng hồ nên bỏ vào loại nào?",
    answer: 1,
    explanation: "廢電池含重金屬且受擠壓易起火，必須單獨交給超商或資源回收車。",
    explanation_en: "Batteries contain heavy metals and can ignite if crushed; recycle them at stores or trucks.",
    explanation_vi: "Pin chứa kim loại nặng và dễ cháy khi bị nén nên giao cho điểm thu hồi hoặc xe tái chế."
  },
  {
    question: "膨脹或壞掉的「行動電源」，應該丟哪一類？",
    question_en: "Where should a swollen or broken power bank go?",
    question_vi: "Sạc dự phòng bị phồng hoặc hỏng nên bỏ vào loại nào?",
    answer: 1,
    explanation: "行動電源內含鋰電池，絕對不可丟一般垃圾車壓縮，需交給資源回收車或超商回收。",
    explanation_en: "Power banks contain lithium batteries—never crush them in general waste; recycle them.",
    explanation_vi: "Sạc dự phòng có pin lithium, tuyệt đối không bỏ xe rác thường mà phải đem tái chế."
  },
  {
    question: "壞掉的日光燈管與 LED 燈泡，應該丟哪一類？",
    question_en: "Where should broken fluorescent tubes and LED bulbs go?",
    question_vi: "Đèn tuýp và bóng LED hỏng nên bỏ vào loại nào?",
    answer: 1,
    explanation: "廢照明光源屬於公告應回收項目，請用紙套包好防破後交給回收人員。",
    explanation_en: "Waste lighting is regulated for recycling; sleeve it to prevent breakage before handoff.",
    explanation_vi: "Đèn chiếu sáng hỏng thuộc danh mục tái chế, bọc giấy chống vỡ rồi giao cho điểm thu hồi."
  },
  {
    question: "過期不再使用的「一般感冒藥丸與藥水」，應該丟哪一類？",
    question_en: "Where should expired household cold pills and liquid medicine go?",
    question_vi: "Thuốc cảm viên và siro hết hạn không dùng nữa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "一般家用藥物切勿沖入馬桶，應將藥水倒入夾鏈袋以茶葉渣吸附後連同藥丸丟一般垃圾。",
    explanation_en: "Never flush medicine; absorb liquids in a zip bag with tea leaves/coffee grounds and trash with pills.",
    explanation_vi: "Không đổ thuốc xuống bồn cầu; thấm dung dịch bằng bã trà/giấy rồi bỏ cùng thuốc vào rác thường."
  },
  {
    question: "烤肉用完且已完全澆熄冷卻的木炭灰燼，應該丟哪一類？",
    question_en: "Where should completely extinguished, cooled charcoal ash from BBQ go?",
    question_vi: "Tro than nướng đã dập tắt và nguội hoàn toàn nên bỏ vào loại nào?",
    answer: 0,
    explanation: "冷卻後的木炭灰燼屬於不可回收廢棄物，確認無火苗後裝袋丟一般垃圾。",
    explanation_en: "Cooled charcoal ash is non-recyclable; confirm no embers and bag it as general waste.",
    explanation_vi: "Tro than đã nguội hẳn không tái chế được, kiểm tra hết tàn lửa rồi bỏ rác thường."
  },
  {
    question: "打蛋料理剩下的「雞蛋殼」，應該丟哪一類？",
    question_en: "Where should leftover eggshells from cooking go?",
    question_vi: "Vỏ trứng còn lại sau khi nấu ăn nên bỏ vào loại nào?",
    answer: 2,
    explanation: "蛋殼富含鈣質且易粉碎分解，多數縣市列為堆肥廚餘回收。",
    explanation_en: "Eggshells are calcium-rich and crush easily, so most cities accept them as compostable food waste.",
    explanation_vi: "Vỏ trứng giàu canxi và dễ nghiền nhỏ, đa số địa phương xếp vào rác thực phẩm ủ phân."
  },
  {
    question: "吃剩的火鍋湯底與食物殘渣，應該丟哪一類？",
    question_en: "Where should leftover hotpot broth and food scraps go?",
    question_vi: "Nước lẩu thừa và thức ăn còn lại nên bỏ vào loại nào?",
    answer: 2,
    explanation: "食物殘渣屬於廚餘，丟棄前建議先瀝除過多湯水再倒入廚餘桶。",
    explanation_en: "Food scraps belong in food waste; drain excess liquid before putting them in the bin.",
    explanation_vi: "Thức ăn thừa thuộc rác thực phẩm, nên chắt bớt nước trước khi đổ vào thùng."
  },
  {
    question: "過期的奶粉、麵粉與未受潮的五穀雜糧，應該丟哪一類？",
    question_en: "Where should expired milk powder, flour, and dry grains go?",
    question_vi: "Sữa bột, bột mì hết hạn và ngũ cốc khô nên bỏ vào loại nào?",
    answer: 2,
    explanation: "過期粉類與穀物屬於可堆肥廚餘，拆封倒出內容物後，外包裝再依材質分類。",
    explanation_en: "Expired powders and grains are compostable food waste; empty them and sort packaging separately.",
    explanation_vi: "Bột và ngũ cốc hết hạn là rác thực phẩm ủ phân; đổ ruột ra rồi phân loại bao bì riêng."
  },
  {
    question: "用完的卡式爐小瓦斯罐（已確認完全排空），應該丟哪一類？",
    question_en: "Where should an emptied portable butane stove canister go?",
    question_vi: "Bình gas mini bếp du lịch đã xả hết nên bỏ vào loại nào?",
    answer: 1,
    explanation: "高壓容器屬於資源回收，需在通風處確認無殘留氣體並單獨交給回收人員。",
    explanation_en: "Pressurized canisters are recyclable once vented outdoors and confirmed empty.",
    explanation_vi: "Bình khí nén thuộc nhóm tái chế, cần xả hết ở nơi thoáng gió rồi giao riêng cho thu gom."
  },
  {
    question: "已經擠乾淨的「牙膏塑膠軟管」，應該丟哪一類？",
    question_en: "Where should a squeezed-empty plastic toothpaste tube go?",
    question_vi: "Tuýp kem đánh răng nhựa đã nặn sạch nên bỏ vào loại nào?",
    answer: 1,
    explanation: "牙膏軟管屬於塑膠容器類，將內容物擠淨後可交給資源回收。",
    explanation_en: "Toothpaste tubes are plastic containers and can be recycled once squeezed empty.",
    explanation_vi: "Tuýp kem đánh răng là bao bì nhựa, nặn sạch rồi có thể đem tái chế."
  },
  {
    question: "刷毛已經開花、淘汰不用的「牙刷」，應該丟哪一類？",
    question_en: "Where should a frayed, discarded toothbrush go?",
    question_vi: "Bàn chải đánh răng xơ lông đã bỏ nên bỏ vào loại nào?",
    answer: 0,
    explanation: "牙刷刷頭與刷柄為複合材質且體積小，一般列為一般垃圾。",
    explanation_en: "Toothbrushes are small mixed-material items and usually go in general waste.",
    explanation_vi: "Bàn chải có kích thước nhỏ và ghép nhiều vật liệu nên thường bỏ rác thường."
  },
  {
    question: "隱形眼鏡的「PP 塑膠空盒」（已撕除上層鋁箔封膜），應該丟哪一類？",
    question_en: "Where should empty PP contact lens blister cases go after peeling the foil?",
    question_vi: "Vỉ nhựa PP đựng kính áp tròng đã bóc màng nhôm nên bỏ vào loại nào?",
    answer: 1,
    explanation: "撕除鋁箔膜後的塑膠空盒為單一 PP 材質，可作為塑膠容器回收。",
    explanation_en: "Without the foil lid, the empty case is single-material PP and can be recycled.",
    explanation_vi: "Sau khi bóc lớp nhôm, vỉ nhựa PP đơn chất có thể đem tái chế."
  },
  {
    question: "戴完取下的「拋棄式隱形眼鏡片」，應該丟哪一類？",
    question_en: "Where should used disposable contact lenses go?",
    question_vi: "Kính áp tròng dùng một lần đã tháo nên bỏ vào loại nào?",
    answer: 0,
    explanation: "隱形眼鏡片為水膠或矽水膠聚合物，不可沖入馬桶，應丟入一般垃圾。",
    explanation_en: "Contact lenses are hydrogel polymers—do not flush them; put them in general waste.",
    explanation_vi: "Kính áp tròng là polymer hydrogel, không xả bồn cầu mà bỏ vào rác thường."
  },
  {
    question: "餅乾與海苔包裝袋裡附的「乾燥劑與脫氧劑」，應該丟哪一類？",
    question_en: "Where should desiccant and oxygen-absorber packets from snacks go?",
    question_vi: "Gói hút ẩm và hút oxy trong bánh/rong biển nên bỏ vào loại nào?",
    answer: 0,
    explanation: "乾燥劑與脫氧劑不可回收也不屬於廚餘，直接丟入一般垃圾即可。",
    explanation_en: "Desiccants and oxygen absorbers are neither recyclable nor food waste; use general waste.",
    explanation_vi: "Gói hút ẩm và hút oxy không tái chế cũng không phải rác thực phẩm nên bỏ rác thường."
  },
  {
    question: "看過的報紙、雜誌與影印紙（無塑膠封套），應該丟哪一類？",
    question_en: "Where should read newspapers, magazines, and printer paper (no plastic sleeves) go?",
    question_vi: "Báo, tạp chí và giấy in đã đọc (không bọc nhựa) nên bỏ vào loại nào?",
    answer: 1,
    explanation: "純紙類製品皆可捆綁或裝袋後交給廢紙類資源回收。",
    explanation_en: "Plain paper products can be bundled or bagged for waste-paper recycling.",
    explanation_vi: "Giấy thuần túy có thể buộc hoặc cho vào túi để tái chế giấy vụn."
  },
  {
    question: "經過「塑膠護貝」的獎狀或菜單，應該丟哪一類？",
    question_en: "Where should plastic-laminated certificates or menus go?",
    question_vi: "Giấy khen hoặc thực đơn đã ép nhựa nên bỏ vào loại nào?",
    answer: 0,
    explanation: "護貝紙因塑膠膜與紙張緊密熱壓無法分離，散漿時會造成困擾，應丟一般垃圾。",
    explanation_en: "Laminated sheets cannot be separated during pulping and belong in general waste.",
    explanation_vi: "Giấy ép nhựa khó tách lớp khi đánh bột nên bỏ vào rác thường."
  },
  {
    question: "骨架斷掉、壞掉不能修的「雨傘」，應該丟哪一類？",
    question_en: "Where should a broken, irreparable umbrella go?",
    question_vi: "Ô/dù gãy khung, hỏng không sửa được nên bỏ vào loại nào?",
    answer: 1,
    explanation: "雨傘的金屬傘骨可回收再利用，可拆下傘布丟一般垃圾，或整支交給資源回收車分類。",
    explanation_en: "Umbrella frames contain recyclable metal; detach fabric for general waste or hand over per local rules.",
    explanation_vi: "Khung ô có kim loại tái chế được; có thể tháo vải bỏ rác thường hoặc giao theo hướng dẫn địa phương."
  },
  {
    question: "清理貓砂盆鏟出來的「結塊貓砂與寵物排泄物」，應該丟哪一類？",
    question_en: "Where should clumped cat litter and pet waste scooped from a litter box go?",
    question_vi: "Cát mèo vón cục và chất thải thú cưng xúc ra nên bỏ vào loại nào?",
    answer: 0,
    explanation: "寵物排泄物與一般貓砂不可投入廚餘桶，應裝袋丟入一般垃圾。",
    explanation_en: "Pet waste and standard cat litter do not go in food waste; bag them for general waste.",
    explanation_vi: "Chất thải thú cưng và cát mèo thường không bỏ rác thực phẩm, hãy cho túi và bỏ rác thường."
  },
  {
    question: "摔過受損或過期淘汰的「機車安全帽」，應該丟哪一類？",
    question_en: "Where should a damaged or expired motorcycle helmet go?",
    question_vi: "Mũ bảo hiểm xe máy bị rơi hỏng hoặc hết hạn nên bỏ vào loại nào?",
    answer: 1,
    explanation: "安全帽外殼為複合塑膠材質，多數縣市可直接交給資源回收車回收。",
    explanation_en: "Helmet shells are composite plastics and can be recycled directly in most cities.",
    explanation_vi: "Vỏ mũ bảo hiểm là nhựa composite, đa số địa phương nhận tái chế trực tiếp."
  }
);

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

function hasQuizDom() {
  return Boolean(
    progressTextEl &&
    scoreLiveEl &&
    progressFillEl &&
    gameBoxEl &&
    questionTextEl &&
    optionsContainerEl &&
    feedbackBoxEl &&
    nextBtnEl &&
    resultEl
  );
}


function normalizeText(text) {
  if (typeof text !== "string") return text;
  return text.normalize("NFC");
}

function getLocalizedText(item, field, lang) {
  if (lang === "en" && item[`${field}_en`]) {
    return normalizeText(item[`${field}_en`]);
  }

  if (lang === "vi" && item[`${field}_vi`]) {
    return normalizeText(item[`${field}_vi`]);
  }

  return normalizeText(item[field]);
}


function getRandomQuestions(allQuestions, count = 10) {
  const copy = [...allQuestions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function startQuiz() {
  if (!hasQuizDom()) return;
  currentQuiz = getRandomQuestions(quizData, 10);
  currentIndex = 0;
  scoreCount = 0;
  resultEl.style.display = "none";
  gameBoxEl.style.display = "block";
  showQuestion();
}

function showQuestion() {
  if (!hasQuizDom()) return;
  hasAnswered = false;
  const lang = getQuizLang();
  const ui = QUIZ_UI[lang];
  const item = currentQuiz[currentIndex];
  const letters = ["A", "B", "C"];

  progressTextEl.textContent = ui.progress(currentIndex + 1, currentQuiz.length);
  scoreLiveEl.textContent = ui.scoreLive(scoreCount);
  progressFillEl.style.width = `${((currentIndex + 1) / currentQuiz.length) * 100}%`;

  questionTextEl.textContent = `${currentIndex + 1}. ${getLocalizedText(item, "question", lang)}`;
  optionsContainerEl.innerHTML = "";
  feedbackBoxEl.style.display = "none";
  nextBtnEl.style.display = "none";

  ui.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `
      <span class="choice-left">
        <span class="choice-letter">${letters[idx]}</span>
      <span>${normalizeText(optText)}</span>      

      <span class="status-tag"></span>
    `;
    btn.addEventListener("click", () => selectOption(idx, btn));
    optionsContainerEl.appendChild(btn);
  });
}

function selectOption(selectedIndex, clickedBtn) {
  if (hasAnswered || !hasQuizDom()) return;
  hasAnswered = true;

  const lang = getQuizLang();
  const ui = QUIZ_UI[lang];
  const item = currentQuiz[currentIndex];
  const allBtns = optionsContainerEl.querySelectorAll(".choice-btn");

  allBtns.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === item.answer) {
    scoreCount++;
    clickedBtn.classList.add("correct");
    clickedBtn.querySelector(".status-tag").textContent = ui.correctTag;
    scoreLiveEl.textContent = ui.scoreLive(scoreCount);
  } else {
    clickedBtn.classList.add("wrong");
    clickedBtn.querySelector(".status-tag").textContent = ui.wrongTag;

    const correctBtn = allBtns[item.answer];
    if (correctBtn) {
      correctBtn.classList.add("correct");
      correctBtn.querySelector(".status-tag").textContent = ui.answerTag;
    }
  }

  feedbackBoxEl.innerHTML = `
  <strong>${normalizeText(ui.explanationPrefix)}</strong>
  ${getLocalizedText(item, "explanation", lang)}
`;
  feedbackBoxEl.style.display = "block";

  nextBtnEl.textContent =
    currentIndex === currentQuiz.length - 1 ? ui.viewResultBtn : ui.nextBtn;
  nextBtnEl.style.display = "inline-block";
}

function handleNext() {
  currentIndex++;
  if (currentIndex < currentQuiz.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  if (!hasQuizDom()) return;
  const lang = getQuizLang();
  const ui = QUIZ_UI[lang];
  gameBoxEl.style.display = "none";
  const finalScore = Math.round((scoreCount / currentQuiz.length) * 100);

  let [rankTitle, message] = ui.ranks.trainee;
  if (finalScore === 100) {
    [rankTitle, message] = ui.ranks.master;
  } else if (finalScore >= 80) {
    [rankTitle, message] = ui.ranks.pro;
  } else if (finalScore >= 60) {
    [rankTitle, message] = ui.ranks.helper;
  }

  resultEl.innerHTML = `
    <div class="result-rank">${rankTitle}</div>
    <div class="result-score">${finalScore} ${ui.scoreUnit}</div>
    <p class="result-detail">${ui.resultDetail(currentQuiz.length, scoreCount, message)}</p>
    <div class="result-btns">
      <button type="button" id="restart-btn" class="action-btn">${ui.restartBtn}</button>
      <a href="index.html" class="secondary-btn">${ui.backHomeBtn}</a>
    </div>
  `;
  resultEl.style.display = "block";

  const restartBtn = document.getElementById("restart-btn");
  if (restartBtn) {
    restartBtn.addEventListener("click", startQuiz);
  }
}

function applyQuizPageI18n() {
  const lang = getQuizLang();
  const ui = QUIZ_UI[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-quiz-i18n]").forEach((el) => {
    const key = el.getAttribute("data-quiz-i18n");
    if (typeof ui[key] === "string") {
      el.textContent = ui[key];
    }
  });
}


window.addEventListener("languageChanged", () => {
  applyQuizPageI18n();
  if (!hasQuizDom()) return;
  if (resultEl.style.display === "block") {
    showResult();
  } else if (currentQuiz.length > 0 && !hasAnswered) {
    showQuestion();
  }
});

applyQuizPageI18n();
if (hasQuizDom()) {
  nextBtnEl.addEventListener("click", handleNext);
  startQuiz();
}