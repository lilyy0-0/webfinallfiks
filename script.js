// JavaScript hanya untuk mengisi, membuka, dan menutup pop-up profil.
const dialog = document.querySelector("#profil-ukm");
const cards = document.querySelector(".cards");
const initials = document.querySelector("#profil-inisial");
const photo = document.querySelector("#profil-foto");
photo.addEventListener("error", () => {
  photo.hidden = true;
  initials.hidden = false;
});
const category = document.querySelector("#profil-kategori");
const title = document.querySelector("#profil-nama");
const description = document.querySelector("#profil-deskripsi");
let opener;
let theme;

cards.addEventListener("click", (event) => {
  const button = event.target.closest(".profile-button");
  if (!button || dialog.open) return;

  const card = button.closest(".card");
  theme = [...card.classList].find((name) => name.startsWith("card-"));
  if (theme) dialog.classList.add(theme);

  const art = card.querySelector(".card-art");
  initials.textContent =
    art.dataset.mark ?? art.querySelector("span")?.textContent.trim() ?? "";
  const cardImage = art.querySelector("img");
  const photoSrc = card.dataset.foto || cardImage?.getAttribute("src");

  if (photoSrc) {
    photo.alt = card.dataset.foto
      ? `Foto kegiatan ${card.querySelector("h3").textContent.trim()}`
      : cardImage.alt;
    photo.src = photoSrc;
    photo.hidden = false;
    initials.hidden = true;
  } else {
    photo.hidden = true;
    photo.removeAttribute("src");
    photo.alt = "";
    initials.hidden = false;
  }
  category.textContent = card.querySelector(".category").textContent.trim();
  title.textContent = card.querySelector("h3").textContent.trim();
  description.textContent =
    card.dataset.deskripsi?.trim() ||
    card.querySelector(".description").textContent.trim();
  opener = button;
  dialog.showModal();
});

dialog.addEventListener("close", () => {
  if (theme) dialog.classList.remove(theme);
  opener?.focus();
  opener = undefined;
});

const formCari = document.querySelector("#form-cari");
const inputCari = document.querySelector("#cari-ukm");
const direktori = document.querySelector("#organisasi");
const kartuUKM = direktori.querySelectorAll(".card");
const filterKategori = direktori.querySelector(".filters");

const pesanHasil = document.createElement("p");
pesanHasil.setAttribute("role", "status");
pesanHasil.style.marginTop = "16px";
const daftarHasil = direktori.querySelector(".cards");
daftarHasil.before(pesanHasil);

function cariUKM() {
  const kataKunci = inputCari.value.trim().toLowerCase();
  const kategori = filterKategori.querySelector("input:checked").value;
  let jumlahHasil = 0;

  kartuUKM.forEach((kartu) => {
    const teks = kartu.querySelector(".card-body").textContent.toLowerCase();

    const cocokTeks = teks.includes(kataKunci);
    const cocokKategori =
      kategori === "semua" || kartu.dataset.kategori === kategori;

    kartu.hidden = !(cocokTeks && cocokKategori);

    if (!kartu.hidden) {
      jumlahHasil++;
    }
  });

  pesanHasil.textContent =
    jumlahHasil === 0 ? "Tidak ada UKM yang cocok dengan pencarian ini." : "";

  const tujuan =
    jumlahHasil > 0 ? [...kartuUKM].find((kartu) => !kartu.hidden) : pesanHasil;

  requestAnimationFrame(() => {
    tujuan.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}

// Menjalankan pencarian ketika Enter atau tombol Cari ditekan
formCari.addEventListener("submit", (event) => {
  event.preventDefault();
  cariUKM();
});

filterKategori.addEventListener("change", () => {
  cariUKM();
});

const tombolSemua = document.querySelector("#tampilkan-semua");
const daftarUKM = document.querySelector(".mengenal-list");

tombolSemua.addEventListener("click", () => {
  daftarUKM.classList.toggle("tampilkan-semua");

  const terbuka = daftarUKM.classList.contains("tampilkan-semua");

  tombolSemua.innerHTML = terbuka
    ? "Tampilkan Lebih Sedikit <span>↑</span>"
    : "Jelajahi Semua UKM <span>→</span>";
});
