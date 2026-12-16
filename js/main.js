const searchSection = document.getElementById("search-section");

// Tất cả link trỏ tới #search-section (thẻ card 02 + menu "智慧搜尋")
document.querySelectorAll('a[href="#search-section"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    searchSection.classList.add("show");
    searchSection.scrollIntoView({ behavior: "smooth" });
    document.getElementById("searchInput").focus();
  });
});