const publicKey = "3c3a931820e9d35fb0db0c1e2d34d372";
const privateKey = "e109f30072e00510d6cf06ca0a2efe6cb5bcb3cb";

const ts = Date.now().toString();
const hash = CryptoJS.MD5(ts + privateKey + publicKey).toString();

const urlParams = new URLSearchParams(window.location.search);
const search = urlParams.get("search");
const type = urlParams.get("type") || "characters";

let apiUrl = `https://gateway.marvel.com/v1/public/${type}?ts=${ts}&apikey=${publicKey}&hash=${hash}&limit=12`;

if (search) {
  apiUrl += `&nameStartsWith=${search}`;
}

fetch(apiUrl)
  .then(res => res.json())
  .then(data => {
    const cards = document.getElementById("cards");
    cards.innerHTML = "";

    data.data.results.forEach(item => {
      const img = `${item.thumbnail.path}.${item.thumbnail.extension}`;
      const name = item.name || item.title;
      const desc = item.description || "Описание отсутствует";

      const card = document.createElement("div");
      card.className = "bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-105 transition cursor-pointer";
      card.innerHTML = `
        <img src="${img}" alt="${name}" class="rounded-xl mb-3 h-64 w-full object-cover">
        <h2 class="text-xl font-bold mb-2">${name}</h2>
        <p class="text-sm text-gray-300">${desc.substring(0, 100)}...</p>
      `;
      card.addEventListener("click", () => {
        window.location.href = `details.html?id=${item.id}&type=${type}`;
      });

      cards.appendChild(card);
    });
  })
  .catch(err => console.error(err));
