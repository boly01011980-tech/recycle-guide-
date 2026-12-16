const translations = {
    "zh-Hant": {
        page_title: "智慧回收指南 | Recycle Guide",
        site_title: "♻️ 智慧回收指南",
        site_subtitle: "讓垃圾分類變得簡單!",
        search_heading: "你想丟什麼垃圾?",
        search_placeholder: "輸入物品名稱，例如:寶特瓶",
        search_btn: "搜尋",
        results_heading: "回收分類結果",
        results_default: "請輸入物品名稱開始搜尋。",
        quiz_heading: "垃圾分類小測驗",
        quiz_desc: "準備好測驗你的回收知識了嗎?",
        quiz_btn: "開始測驗",
    },
    "en": {
        page_title: "Smart Recycling Guide | Recycle Guide",
        site_title: "♻️ Smart Recycling Guide",
        site_subtitle: "Making waste sorting simple!",
        search_heading: "What waste do you want to throw away?",
        search_placeholder: "Enter the item name, e.g., PET bottle",
        search_btn: "Search",
        results_heading: "Recycling Results",
        results_default: "Please enter an item name to start searching.",
        quiz_heading: "Waste Sorting Quiz",
        quiz_desc: "Ready to test your recycling knowledge?",
        quiz_btn: "Start Quiz",
    },
    "vi": {
        page_title: "Hướng Dẫn Phân Loại Rác Thông Minh | Recycle Guide",
        site_title: "♻️ Hướng Dẫn Phân Loại Rác Thông Minh",
        site_subtitle: "Giúp việc phân loại rác trở nên đơn giản!",
        search_heading: "Bạn muốn vứt loại rác nào?",
        search_placeholder: "Nhập tên vật phẩm, ví dụ: Chai nhựa PET",
        search_btn: "Tìm kiếm",
        results_heading: "Kết Quả Phân Loại Tái Chế",
        result_default: "Vui lòng nhập tên vật phẩm để bắt đầu tìm kiếm.",
        quiz_heading: "Trò Chơi Trắc Nghiệm Phân Loại Rác",
        quiz_desc: "Bạn đã sẵn sàng kiểm tra kiến thức tái chế của mình chưa?",
        quiz_btn: "Bắt đầu trắc nghiệm"
    }
};

window.currentLanguage = "zh-Hant";

function applyLanguage(lang) {
    const dict = translations[lang] || translations["zh-Hant"];
    window.currentLang = lang;

    if(dict.page_title){
        document.title = dict.page_title;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if(dict[key] !== undefined) {
            el.textContent = dict[key];
        }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if(dict[key] !== undefined) {
            el.setAttribute("placeholder", dict[key]);
        }
    });

    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    localStorage.setItem("selectedLang", lang);
}

window.applyLanguage = applyLanguage;

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.dataset.lang);
        });
    });

    const savedLang = localStorage.getItem("selectedLang") || "zh-Hant";
    applyLanguage(savedLang);
});
