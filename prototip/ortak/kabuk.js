// Her ekranda ortak olan parçalar: üst menü, yapay zeka bildirimi ve küçük yardımcılar.
const EKRANLAR = [
  { id: "E2", dosya: "basvuru.html", ad: "Başvuru", rol: "Aday" },
  { id: "E6", dosya: "itiraz.html", ad: "Başvurum ve itiraz", rol: "Aday" },
  { id: "E3", dosya: "siralama.html", ad: "Sıralama", rol: "İşveren" },
  { id: "E4", dosya: "aday.html", ad: "Neden bu skor?", rol: "İşveren" },
  { id: "E5", dosya: "karar.html", ad: "Karar", rol: "İşveren" },
  { id: "E7", dosya: "izleme.html", ad: "İzleme paneli", rol: "Yönetim" },
];

// Rolün kısa adı (stil.css rengi buna göre seçer) ve simgesi
const ROLLER = {
  Aday: { kod: "aday", simge: "👤" },
  İşveren: { kod: "isveren", simge: "💼" },
  Yönetim: { kod: "yonetim", simge: "📊" },
};

const KARAR_ADLARI = {
  gorusme: "Görüşmeye çağrıldı",
  beklet: "Değerlendirme sürüyor",
  olumsuz: "Olumsuz",
};

// Aday kaydındaki bir değeri okunur yazar: null “bilinmiyor”, sayı “5 yıl”, liste “SQL, Excel”
function degerYaz(deger) {
  if (deger === null) return "bilinmiyor";
  if (Array.isArray(deger)) return deger.join(", ") || "yok";
  return `${deger} yıl`;
}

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
  select.innerHTML = VERI.ilanlar
    .map((ilan) => {
      const secenekler = ilanAdaylari(ilan.id)
        .map((a) => `<option ${a.id === secili ? "selected" : ""}>${kacir(a.id)}</option>`)
        .join("");
      return `<optgroup label="${kacir(ilan.baslik)}">${secenekler}</optgroup>`;
    })
    .join("");
  select.onchange = () => (location.search = "?aday=" + encodeURIComponent(select.value));
  return adayBul(secili) || tumAdaylar()[0];
}

// Adresteki ilan (?ilan=ILN-02); yoksa ilk ilan.
function secilenIlan() {
  return ilanBul(adresten("ilan")) || VERI.ilanlar[0];
}

// İlan seçme kutusunu doldurur; seçim değişince sayfayı ?ilan=... ile yeniden açar.
function ilanSecici(select) {
  const secili = secilenIlan();
  select.innerHTML = VERI.ilanlar
    .map((i) => `<option value="${i.id}" ${i === secili ? "selected" : ""}>${kacir(i.baslik)}</option>`)
    .join("");
  select.onchange = () => (location.search = "?ilan=" + select.value);
  return secili;
}

(function kabukKur() {
  const buEkran = document.body.dataset.ekran;
  // Menü yalnızca içinde bulunulan rolü gösterir. Bu bir erişim kısıtlaması değildir;
  // gerçek üründe Bölüm 6'daki erişim modeli uygulanır.
  const buRol = EKRANLAR.find((e) => e.id === buEkran)?.rol; // giriş ekranında boş
  document.body.dataset.rol = ROLLER[buRol]?.kod || "giris";
  if (buRol) document.title = `${buRol}: ${document.title}`;

  const menu = Object.keys(ROLLER)
    .filter((rol) => rol === buRol)
    .map((rol) => {
      const baglar = EKRANLAR.filter((e) => e.rol === rol)
        .map((e) => `<a href="${e.dosya}" ${e.id === buEkran ? 'aria-current="page"' : ""}>${e.ad}</a>`)
        .join("");
      return `<div class="menu-grup"><span class="rol-etiketi"><span aria-hidden="true">${ROLLER[rol].simge}</span> ${rol} görünümü</span>${baglar}<a href="index.html">Görünüm değiştir</a></div>`;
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
