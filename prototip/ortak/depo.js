// Ekranlar arası kayıt. Sunucu yok; her şey bu tarayıcının localStorage alanında durur.
const ANAHTAR = "iskoprusu-v1";

function depoOku() {
  const bos = { basvurular: [], kararlar: [], itirazlar: [] };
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

// Hazır sentetik adaylar + E2 ekranından eklenen başvurular
function tumAdaylar() {
  return [...VERI.adaylar, ...depoOku().basvurular];
}

function adayBul(id) {
  return tumAdaylar().find((a) => a.id === id);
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
