const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `characters.html?search=${query}`;
  }
});
