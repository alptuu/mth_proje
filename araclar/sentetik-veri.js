// A-009 ile A-080 arasındaki sentetik adayları üretir. Çalıştırma: node araclar/sentetik-veri.js
// Çıktı prototip/ortak/veri.js içine yapıştırılır. İlk 8 aday elle yazıldı, burada üretilmez.
// Tohum sabittir: betik her çalıştığında aynı adayları verir.

let durum = 2026;
function rastgele() { // mulberry32: 0 ile 1 arasında tekrarlanabilir sayı
  durum = (durum + 0x6d2b79f5) | 0;
  let t = Math.imul(durum ^ (durum >>> 15), 1 | durum);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const tam = (enAz, enCok) => enAz + Math.floor(rastgele() * (enCok - enAz + 1));
const sec = (dizi) => dizi[tam(0, dizi.length - 1)];
const karistir = (dizi) => {
  const d = [...dizi];
  for (let i = d.length - 1; i > 0; i--) {
    const j = tam(0, i);
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
};
const tekrarla = (deger, adet) => Array(adet).fill(deger);

const BECERILER = ["SQL", "Python", "Excel", "Power BI", "İstatistik"];
const OKULLAR = {
  "Orta Doğu Teknik Üniversitesi": ["ODTÜ", "METU", "Orta Doğu Teknik Üniv."],
  "İstanbul Teknik Üniversitesi": ["İTÜ", "ITU", "İstanbul Teknik Üni."],
  "Ege Üniversitesi": ["Ege Üni.", "EGE ÜNİVERSİTESİ", "Ege Universitesi"],
  "Çukurova Üniversitesi": ["Çukurova Ünv.", "Cukurova Uni."],
  "Karadeniz Teknik Üniversitesi": ["KTÜ", "Karadeniz Teknik"],
  "Fırat Üniversitesi": ["Fırat Üniversitesi", "Firat Univ."],
  "Anadolu Üniversitesi": ["Anadolu Üni.", "Anadolu Üniversitesi (AÖF)"],
};
const ESLESMEYEN = ["Meslek Yüksekokulu", "Üniversite mezunu", "MYO Bilgisayar Prog."];

// Kotalar: 60 adayın toplamı 30 K / 30 E olur (ilk 8 aday 4 K / 4 E).
const cinsiyetler = karistir([...tekrarla("K", 26), ...tekrarla("E", 26)]);
const yaslar = karistir([
  ...tekrarla("18-24", 10), ...tekrarla("25-34", 18), ...tekrarla("35-44", 13),
  ...tekrarla("45-54", 7), ...tekrarla("55+", 4),
]);
const DENEYIM = { "18-24": [0, 3], "25-34": [1, 9], "35-44": [3, 16], "45-54": [5, 25], "55+": [8, 30] };

function tarih() { // %75 güncel (0-60 gün), %25 eski (120-800 gün)
  const gun = rastgele() < 0.75 ? tam(0, 60) : tam(120, 800);
  return new Date(Date.UTC(2026, 11, 23) - gun * 864e5).toISOString().slice(0, 10);
}

const adaylar = [];
const denetim = [];
for (let i = 0; i < 52; i++) {
  const id = "A-" + String(i + 9).padStart(3, "0");
  // Beceri ve dil, cinsiyete ve yaşa bakılmadan çekilir. Yalnızca deneyim yaşa bağlıdır.
  const beceriler = karistir(BECERILER).slice(0, tam(1, 5));
  const gercekDeneyim = tam(...DENEYIM[yaslar[i]]);
  const diller = rastgele() < 0.65 ? ["İngilizce"] : [];
  if (rastgele() < 0.15) diller.push("Almanca");

  const kaynak = sec(["PDF özgeçmiş", "PDF özgeçmiş", "Word özgeçmiş", "Platform formu"]);
  // Eksik alan yalnızca dosyadan okunan özgeçmişlerde oluşur (ayrıştırma hatası).
  const dosya = kaynak !== "Platform formu";
  const deneyimYil = dosya && rastgele() < 0.15 ? null : gercekDeneyim;
  const dilAlani = dosya && rastgele() < 0.08 ? null : diller;

  const okul = rastgele() < 0.08 ? null : sec(Object.keys(OKULLAR));
  const okulHam = okul ? sec(OKULLAR[okul]) : sec(ESLESMEYEN);

  // Kurul gerçek deneyimi bilir. Kural: en az 3 beceri ve 2 yıl; %10 olasılıkla kurul farklı karar verir.
  const kural = beceriler.length >= 3 && gercekDeneyim >= 2;
  const kurulUygun = rastgele() < 0.1 ? !kural : kural;

  adaylar.push({ id, beceriler, deneyimYil, diller: dilAlani, okulHam, okul, kaynak, guncelleme: tarih(), ozet: null });
  denetim.push([id, { cinsiyet: cinsiyetler[i], yasGrubu: yaslar[i], kurulUygun }]);
}

// ILN-02 ve ILN-03: 10'ar aday. İlk 60 aday değişmesin diye bu döngü yukarıdakinden SONRA çalışmalıdır.
// Küçük ilanlarda uyarılar kesin görünsün diye eksik ve eski kayıt sayısı sabittir: 2 eksik, 2 eski.
const YENI_ILANLAR = [
  { ilanId: "ILN-02", ilkNo: 61, enAzDeneyim: 1, dil: "Almanca", digerDil: "İngilizce",
    beceriler: ["Müşteri İletişimi", "Telefon Desteği", "CRM", "Excel", "Şikâyet Yönetimi"] },
  { ilanId: "ILN-03", ilkNo: 71, enAzDeneyim: 5, dil: "İngilizce", digerDil: "Almanca",
    beceriler: ["Stok Takibi", "SAP", "Excel", "Sevkiyat Planlama", "İş Güvenliği"] },
];
for (const ilan of YENI_ILANLAR) {
  const cinsiyet = karistir([...tekrarla("K", 5), ...tekrarla("E", 5)]);
  const yas = karistir([...tekrarla("18-24", 2), ...tekrarla("25-34", 3), ...tekrarla("35-44", 3), ...tekrarla("45-54", 2)]);
  const [deneyimsiz, dilsiz, ...kalan] = karistir([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const eskiler = kalan.slice(0, 2);
  for (let i = 0; i < 10; i++) {
    const id = "A-" + String(ilan.ilkNo + i).padStart(3, "0");
    const beceriler = karistir(ilan.beceriler).slice(0, tam(1, 5));
    const gercekDeneyim = tam(...DENEYIM[yas[i]]);
    const diller = rastgele() < 0.65 ? [ilan.dil] : [];
    if (rastgele() < 0.15) diller.push(ilan.digerDil);
    const eksik = i === deneyimsiz || i === dilsiz;
    const kaynak = sec(["PDF özgeçmiş", "Word özgeçmiş", ...(eksik ? [] : ["Platform formu"])]);
    const okul = rastgele() < 0.08 ? null : sec(Object.keys(OKULLAR));
    const okulHam = okul ? sec(OKULLAR[okul]) : sec(ESLESMEYEN);
    const gun = eskiler.includes(i) ? tam(120, 800) : tam(0, 60);
    const guncelleme = new Date(Date.UTC(2026, 11, 23) - gun * 864e5).toISOString().slice(0, 10);
    // Kurul kuralı: en az 3 beceri ve ilanın istediği deneyim; %10 olasılıkla farklı karar.
    const kural = beceriler.length >= 3 && gercekDeneyim >= ilan.enAzDeneyim;
    const kurulUygun = rastgele() < 0.1 ? !kural : kural;
    adaylar.push({ id, ilanId: ilan.ilanId, beceriler, deneyimYil: i === deneyimsiz ? null : gercekDeneyim,
      diller: i === dilsiz ? null : diller, okulHam, okul, kaynak, guncelleme, ozet: null });
    denetim.push([id, { cinsiyet: cinsiyet[i], yasGrubu: yas[i], kurulUygun }]);
  }
}

const yaz = (deger) =>
  Array.isArray(deger) ? "[" + deger.map(yaz).join(", ") + "]"
  : deger && typeof deger === "object" ? "{ " + Object.entries(deger).map(([k, v]) => `${k}: ${yaz(v)}`).join(", ") + " }"
  : JSON.stringify(deger);

console.log(adaylar.map((a) => "    " + yaz(a) + ",").join("\n"));
console.log("\n// denetim");
console.log(denetim.map(([id, d]) => `    "${id}": ${yaz(d)},`).join("\n"));
