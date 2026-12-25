// Ekranlar arası kayıt. Sunucu yok; her şey bu tarayıcının localStorage alanında durur.
// v2: eski demo başvuruları A-061'den başlıyordu ve yeni hazır adaylarla çakışırdı.
const ANAHTAR = "iskoprusu-v2";

function depoOku() {
  const bos = { basvurular: [], kararlar: [], itirazlar: [], duzeltmeler: [] };
  try {
    return { ...bos, ...JSON.parse(localStorage.getItem(ANAHTAR) || "{}") };
  } catch {
    return bos;
  }
}

function depoEkle(liste, kayit) {
  const depo = depoOku();
  depo[liste].push({ ...kayit, tarih: new Date().toISOString() });
  localStorage.setItem(ANAHTAR, JSON.stringify(depo));
}

function depoSifirla() {
  localStorage.removeItem(ANAHTAR);
}

// Hazır sentetik adaylar + E2 ekranından eklenen başvurular. Onaylanan düzeltmeler (E5) burada işlenir;
// böylece bütün ekranlar aynı güncel bilgiyi görür. İlk kayıt değişmez, eski değer düzeltme kaydında durur.
function tumAdaylar() {
  const depo = depoOku();
  return [...VERI.adaylar, ...depo.basvurular].map((aday) => {
    const duzeltmeler = depo.duzeltmeler.filter((d) => d.adayId === aday.id);
    if (!duzeltmeler.length) return aday;
    const yeniDegerler = Object.fromEntries(duzeltmeler.map((d) => [d.alan, d.yeni]));
    return { ...aday, ...yeniDegerler, ozet: null }; // özet eski bilgiye göre yazılmıştı, artık gösterilmez
  });
}

// Bir düzeltme talebi onaylandıysa onun kaydı
function talebinDuzeltmesi(itiraz) {
  return depoOku().duzeltmeler.find((d) => d.adayId === itiraz.adayId && d.talepTarihi === itiraz.tarih);
}

function adayBul(id) {
  return tumAdaylar().find((a) => a.id === id);
}

function ilanBul(id) {
  return VERI.ilanlar.find((i) => i.id === id);
}

function adayinIlani(aday) {
  return ilanBul(aday.ilanId || "ILN-01");
}

// İlanın ilk metninde geçen riskli ifadeler
function ilanIfadeleri(ilan) {
  const metin = ilan.hamMetin.toLocaleLowerCase("tr-TR");
  return VERI.riskliIfadeler.filter((r) => metin.includes(r.ara));
}

// Karar gerekçesinde ayrımcı olabilecek ifadeler. Döner: [{ konu, ifade }]
function gerekceIfadeleri(gerekce) {
  const metin = gerekce.toLocaleLowerCase("tr-TR");
  return VERI.gerekceIfadeleri.flatMap(({ konu, desen }) => [...metin.matchAll(desen)].map((e) => ({ konu, ifade: e[0] })));
}

// Özgeçmişin kaç gün önce güncellendiği (ölçüm gününe göre)
function yasGun(aday) {
  return Math.floor((new Date(VERI.olcumTarihi) - new Date(aday.guncelleme)) / 86400000);
}
const eskiMi = (aday) => yasGun(aday) > VERI.esikler.tazelikGun;

function ilanAdaylari(ilanId) {
  return tumAdaylar().filter((a) => adayinIlani(a).id === ilanId);
}

// Kurayla seçilen adayın skoru, ilk karar kaydedilene kadar İK ekranlarında gösterilmez.
// Adres yerine kuraya bakılır; böylece aday başka bir yoldan açılsa da skor görünmez.
function skorGizliMi(aday) {
  const ilan = adayinIlani(aday);
  return !sonKarar(aday.id) && ikinciBakisAdaylari(ilanAdaylari(ilan.id), ilan).some((a) => a.id === aday.id);
}

function yeniAdayNo() {
  const enBuyuk = Math.max(...tumAdaylar().map((a) => Number(a.id.slice(2))));
  return "A-" + String(enBuyuk + 1).padStart(3, "0");
}

// Kararlar silinmez, üst üste eklenir; geçerli olan en sonuncusudur.
function sonKarar(adayId) {
  return depoOku().kararlar.filter((k) => k.adayId === adayId).at(-1);
}

// Bir itirazı yanıtlayan karar: itirazdan sonra o aday için verilen ilk karar. Yoksa itiraz bekliyordur.
function itirazYaniti(itiraz) {
  return depoOku().kararlar.find((k) => k.adayId === itiraz.adayId && k.tarih > itiraz.tarih);
}

function bekleyenItirazlar(adayId) {
  return depoOku().itirazlar.filter((i) => i.adayId === adayId && !itirazYaniti(i));
}
