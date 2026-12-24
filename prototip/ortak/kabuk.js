// Her ekranda ortak olan parçalar: üst menü, yapay zeka bildirimi ve küçük yardımcılar.
const EKRANLAR = [
  { id: "E2", dosya: "basvuru.html", ad: "Başvuru", rol: "Aday" },
  { id: "E6", dosya: "itiraz.html", ad: "Başvurum ve itiraz", rol: "Aday" },
  { id: "E3", dosya: "siralama.html", ad: "Sıralama", rol: "İşveren" },
  { id: "E4", dosya: "aday.html", ad: "Neden bu skor?", rol: "İşveren" },
  { id: "E5", dosya: "karar.html", ad: "Karar", rol: "İşveren" },
  { id: "E7", dosya: "izleme.html", ad: "İzleme paneli", rol: "Yönetim" },
];

const KARAR_ADLARI = {
  gorusme: "Görüşmeye çağrıldı",
  beklet: "Değerlendirme sürüyor",
  olumsuz: "Olumsuz",
};

// Kullanıcının yazdığı metni HTML'e koymadan önce bundan geçir.
function kacir(metin) {
  const kutu = document.createElement("div");
  kutu.textContent = metin ?? "";
  return kutu.innerHTML.replaceAll('"', "&quot;");
}

function adresten(ad) {
  return new URLSearchParams(location.search).get(ad);
}

function tarihYaz(iso) {
  return new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

// Aday seçme kutusunu doldurur; seçim değişince sayfayı ?aday=... ile yeniden açar.
function adaySecici(select) {
  const secili = adresten("aday") || tumAdaylar()[0].id;
  select.innerHTML = tumAdaylar()
    .map((a) => `<option ${a.id === secili ? "selected" : ""}>${kacir(a.id)}</option>`)
    .join("");
  select.onchange = () => (location.search = "?aday=" + encodeURIComponent(select.value));
  return adayBul(secili) || tumAdaylar()[0];
}

(function kabukKur() {
  const buEkran = document.body.dataset.ekran;
  const roller = ["Aday", "İşveren", "Yönetim"];
  // Menü yalnızca içinde bulunulan rolü gösterir. Bu bir erişim kısıtlaması değildir;
  // gerçek üründe Bölüm 6'daki erişim modeli uygulanır.
  const buRol = EKRANLAR.find((e) => e.id === buEkran)?.rol; // giriş ekranında boş
  const menu = roller
    .filter((rol) => rol === buRol)
    .map((rol) => {
      const baglar = EKRANLAR.filter((e) => e.rol === rol)
        .map((e) => `<a href="${e.dosya}" ${e.id === buEkran ? 'aria-current="page"' : ""}>${e.ad}</a>`)
        .join("");
      return `<div class="menu-grup"><span>${rol} görünümü</span>${baglar}<a href="index.html">Görünüm değiştir</a></div>`;
    })
    .join("");

  const ust = document.createElement("header");
  ust.className = "ust";
  ust.innerHTML = `<a class="marka" href="index.html">İşKöprüsü <small>Akıllı Ön Eleme</small></a>${menu && `<nav aria-label="Ekranlar">${menu}</nav>`}`;

  // Yönetişim öğesi 1: yapay zeka bildirimi (bütün ekranlarda)
  const bildirim = document.createElement("p");
  bildirim.className = "yz-bildirim";
  bildirim.innerHTML =
    "<strong>Yapay zeka kullanılıyor.</strong> Skor ve özet yanılabilir; başvuru hakkındaki kararı her zaman bir insan verir.";

  document.body.prepend(ust, bildirim);
})();
