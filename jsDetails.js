const publicKey = "3c3a931820e9d35fb0db0c1e2d34d372";
const privateKey = "e109f30072e00510d6cf06ca0a2efe6cb5bcb3cb";

const ts = Date.now().toString();
const hash = CryptoJS.MD5(ts + privateKey + publicKey).toString();

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");
const type = urlParams.get("type") || "characters";

fetch(`https://gateway.marvel.com/v1/public/${type}/${id}?ts=${ts}&apikey=${publicKey}&hash=${hash}`)
  .then(res => res.json())
  .then(data => {
    const item = data.data.results[0];
    const img = `${item.thumbnail.path}.${item.thumbnail.extension}`;
    const name = item.name || item.title;
    const desc = item.description || "Описание отсутствует";

    const details = document.getElementById("details");
    details.innerHTML = `
      <img src="${img}" alt="${name}" class="rounded-xl mb-4 w-80">
      <h2 class="text-3xl font-bold text-red-600 mb-4">${name}</h2>
      <p class="text-lg">${desc}</p>
    `;
  })
  .catch(err => console.error(err));
