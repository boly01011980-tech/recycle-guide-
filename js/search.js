
import { model } from "../firebase.js";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResult = document.getElementById("searchResult");

searchBtn.addEventListener("click", searchWaste);

async function searchWaste() {
    const item = searchInput.value.trim();

    if (!item) {
        searchResult.textContent = "請先輸入物品名稱！";
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "AI 正在分析中...";
    searchResult.textContent = "";

    try {
        const prompt = `
你是一位熟悉台灣垃圾分類與資源回收規定的 AI 助手。

請分析使用者輸入的物品：${item}

請遵守以下規則：
1. 使用繁體中文回答。
2. 說明物品材質、建議分類及處理方式。
3. 如果資訊不足或無法確定，請先詢問使用者，不要猜測。
4. 提醒使用者各縣市規定可能不同。
5. 不要捏造回收規定。

請用清楚、簡短的方式回答。
`;

        console.log("Bắt đầu gửi yêu cầu Gemini...");

const result = await model.generateContent(prompt);

console.log("Gemini result:", result);
console.log("Gemini result:", result);

const answer = result.response.text();
console.log("Gemini answer:", answer);

searchResult.textContent = answer;

       

    } catch (error) {
    console.error("Gemini error:", error);
    searchResult.textContent =
        "錯誤：" + (error?.message || String(error));
} finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "開始搜尋 ✨";
    }
}

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchWaste();
    }
});
const toggleSearch = document.getElementById("toggleSearch");
const miniSearch = document.getElementById("miniSearch");

toggleSearch.addEventListener("click", function () {
    miniSearch.hidden = !miniSearch.hidden;

    toggleSearch.textContent = miniSearch.hidden
        ? "開始尋寶 →"
        : "收起搜尋 ↑";
});