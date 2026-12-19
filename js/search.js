import { model } from "../firebase.js";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResult = document.getElementById("searchResult");

const SEARCH_I18N = {
    "zh-Hant": {
        emptyInput: "請先輸入物品名稱！",
        analyzing: "AI 正在分析中...",
        searchBtn: "開始搜尋 ✨",
        openBtn: "開始尋寶 →",
        closeBtn: "收起搜尋 ↑",
        errorPrefix: "錯誤：",
        promptLangRule: "1. 使用繁體中文回答。",
        promptNoteRule: "4. 提醒使用者各縣市規定可能不同。"
    },
    "en": {
        emptyInput: "Please enter an item name first!",
        analyzing: "AI is analyzing...",
        searchBtn: "Search ✨",
        openBtn: "Start Search →",
        closeBtn: "Collapse Search ↑",
        errorPrefix: "Error: ",
        promptLangRule: "1. Reply strictly in English. Do NOT include Chinese translations or parenthetical Chinese terms.",
        promptNoteRule: "4. Remind the user that local recycling rules may vary by city/county."
    },
    "vi": {
        emptyInput: "Vui lòng nhập tên vật phẩm trước!",
        analyzing: "AI đang phân tích...",
        searchBtn: "Tìm kiếm ✨",
        openBtn: "Bắt đầu tìm →",
        closeBtn: "Thu gọn tìm kiếm ↑",
        errorPrefix: "Lỗi: ",
        promptLangRule: "1. Trả lời hoàn toàn bằng tiếng Việt. Không kèm bản dịch hoặc ngoặc đơn tiếng Trung.",
        promptNoteRule: "4. Nhắc người dùng rằng quy định phân loại có thể khác nhau tùy địa phương."
    }
};

function getCurrentLang() {
    const saved =
        localStorage.getItem("selectedLang") ||
        window.currentLanguage ||
        window.currentLang ||
        "zh-Hant";
    return SEARCH_I18N[saved] ? saved : "zh-Hant";
}

function formatAiAnswer(text) {
    const escaped = String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    return escaped
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/\r?\n/g, "<br>");
}

if (searchBtn) {
    searchBtn.addEventListener("click", searchWaste);
}

async function searchWaste() {
    const lang = getCurrentLang();
    const t = SEARCH_I18N[lang];
    const item = searchInput ? searchInput.value.trim() : "";

    if (!item) {
        if (searchResult) searchResult.textContent = t.emptyInput;
        return;
    }

    if (searchBtn) {
        searchBtn.disabled = true;
        searchBtn.textContent = t.analyzing;
    }
    if (searchResult) {
        searchResult.textContent = "";
    }

    try {
        const prompt = `
你是一位熟悉台灣垃圾分類與資源回收規定的 AI 助手。

請分析使用者輸入的物品：${item}

請遵守以下規則：
${t.promptLangRule}
2. 說明物品材質、建議分類及處理方式。
3. 如果資訊不足或無法確定，請先詢問使用者，不要猜測。
${t.promptNoteRule}
5. 不要捏造回收規定。

請用清楚、簡短的方式回答。
`;

        console.log("Bắt đầu gửi yêu cầu Gemini...", { lang });
        const result = await model.generateContent(prompt);
        console.log("Gemini result:", result);
        const answer = result.response.text();
        console.log("Gemini answer:", answer);

        if (searchResult) {
            searchResult.innerHTML = formatAiAnswer(answer);
        }
    } catch (error) {
        console.error("Gemini error:", error);
        if (searchResult) {
            searchResult.textContent = t.errorPrefix + (error?.message || String(error));
        }
    } finally {
        if (searchBtn) {
            searchBtn.disabled = false;
            searchBtn.textContent = t.searchBtn;
        }
    }
}

if (searchInput) {
    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            searchWaste();
        }
    });
}

const toggleSearch = document.getElementById("toggleSearch");
const miniSearch = document.getElementById("miniSearch");

function syncToggleSearchText() {
    if (!toggleSearch || !miniSearch) return;
    const t = SEARCH_I18N[getCurrentLang()];
    toggleSearch.textContent = miniSearch.hidden ? t.openBtn : t.closeBtn;
}

if (toggleSearch && miniSearch) {
    syncToggleSearchText();

    toggleSearch.addEventListener("click", function () {
        miniSearch.hidden = !miniSearch.hidden;
        syncToggleSearchText();
    });

    window.addEventListener("languageChanged", syncToggleSearchText);
}