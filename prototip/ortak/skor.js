// Sahte (mock) model: sabit kurallarla uygunluk skoru hesaplar. Eğitilmiş bir model yoktur.
// Kullanılan alanlar: beceriler, deneyimYil, diller.
// Bilerek kullanılmayanlar: okul adı, tıklama geçmişi, platform davranışı, demografik alanlar.

const AGIRLIK = { beceri: 60, deneyim: 25, dil: 15 };
const ILK_LISTE = 50; // İşverenin ilk listede gördüğü aday sayısı

// agirlik yalnızca E7'deki deneme için değişir; gerçek sıralama hep AGIRLIK kullanır.
function skorHesapla(aday, ilan, agirlik = AGIRLIK) {
  const faktorler = [];
  const eksikler = [];

  const eslesen = ilan.beceriler.filter((b) => aday.beceriler.includes(b));
  faktorler.push({
    ad: "Beceri eşleşmesi",
    puan: (agirlik.beceri * eslesen.length) / ilan.beceriler.length,
    enFazla: agirlik.beceri,
    aciklama: `${ilan.beceriler.length} beceriden ${eslesen.length} tanesi eşleşti`,
  });

  if (aday.deneyimYil === null) {
    eksikler.push("Deneyim süresi");
  } else {
    faktorler.push({
      ad: "Deneyim süresi",
      puan: agirlik.deneyim * Math.min(aday.deneyimYil / ilan.enAzDeneyim, 1),
      enFazla: agirlik.deneyim,
      aciklama: `${aday.deneyimYil} yıl (ilan en az ${ilan.enAzDeneyim} yıl istiyor)`,
    });
  }

  if (aday.diller === null) {
    eksikler.push("Dil bilgisi");
  } else {
    const biliyor = aday.diller.includes(ilan.dil);
    faktorler.push({
      ad: "Dil bilgisi",
      puan: biliyor ? agirlik.dil : 0,
      enFazla: agirlik.dil,
      aciklama: biliyor ? `${ilan.dil} belirtilmiş` : `${ilan.dil} belirtilmemiş`,
    });
  }

  // Eksik alan sıfır sayılmaz: skor yalnızca bilinen faktörler üzerinden 100'e ölçeklenir.
  const toplam = faktorler.reduce((t, f) => t + f.puan, 0);
  const olabilecek = faktorler.reduce((t, f) => t + f.enFazla, 0);

  // Bilinmeyen alanlar hiç puan getirmezse en düşük, tam puan getirirse en yüksek skor çıkar.
  const enCok = agirlik.beceri + agirlik.deneyim + agirlik.dil;

  return {
    skor: Math.round((100 * toplam) / olabilecek), // sıralamada kullanılır
    enDusuk: Math.round(toplam),
    enYuksek: Math.round(toplam + enCok - olabilecek),
    faktorler,
    eksikler,
    belirsiz: eksikler.length > 0,
  };
}

const IKINCI_BAKIS = 3; // İlk 50 dışından kurayla incelenen aday sayısı

// İkinci bakış kurası: sıra, aday numarasının sabit karışımından gelir. Rastgele görünür ama sayfa yenilenince değişmez.
function kuraNo(id) {
  let x = 2166136261;
  for (const harf of id) x = Math.imul(x ^ harf.charCodeAt(0), 16777619);
  x = Math.imul(x ^ (x >>> 15), 2246822507);
  return (x ^ (x >>> 13)) >>> 0;
}

function ikinciBakisAdaylari(adaylar, ilan) {
  return sirala(adaylar, ilan)
    .slice(ILK_LISTE)
    .map((s) => s.aday)
    .sort((a, b) => kuraNo(a.id) - kuraNo(b.id))
    .slice(0, IKINCI_BAKIS);
}

// Bilgisi eksik adayın sıra aralığı: eksik bilgi en iyi ve en kötü değeri alsaydı kaçıncı olurdu? Döner: [en iyi, en kötü]
function siraAraligi(aday, adaylar, ilan) {
  const yer = (deneyimYil, diller) => {
    const dolu = { ...aday, deneyimYil: aday.deneyimYil ?? deneyimYil, diller: aday.diller ?? diller };
    return sirala(adaylar.map((a) => (a.id === aday.id ? dolu : a)), ilan).findIndex((s) => s.aday.id === aday.id) + 1;
  };
  return [yer(ilan.enAzDeneyim, [ilan.dil]), yer(0, [])];
}

// Sıra aralığını yazı ve ince bir bantla gösterir.
function siraBandi([enIyi, enKotu], toplam) {
  return `<div class="sira-araligi">Sıra: ${enIyi}–${enKotu}<div class="bant" aria-hidden="true"><span style="margin-left:${(100 * (enIyi - 1)) / toplam}%;width:${(100 * (enKotu - enIyi + 1)) / toplam}%"></span></div></div>`;
}

// Ekranda gösterilecek skor: bilgi eksikse aralık ("75–100"), değilse tek puan.
function skorMetni(sonuc) {
  return sonuc.belirsiz ? `${sonuc.enDusuk}–${sonuc.enYuksek}` : String(sonuc.skor);
}

// Adayları skora göre sıralar. Her öğe: { aday, sonuc }
function sirala(adaylar, ilan, agirlik = AGIRLIK) {
  return adaylar
    .map((aday) => ({ aday, sonuc: skorHesapla(aday, ilan, agirlik) }))
    .sort((a, b) => b.sonuc.skor - a.sonuc.skor || a.aday.id.localeCompare(b.aday.id));
}
