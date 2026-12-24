// Sahte (mock) model: sabit kurallarla uygunluk skoru hesaplar. Eğitilmiş bir model yoktur.
// Kullanılan alanlar: beceriler, deneyimYil, diller.
// Bilerek kullanılmayanlar: okul adı, tıklama geçmişi, platform davranışı, demografik alanlar.

const AGIRLIK = { beceri: 60, deneyim: 25, dil: 15 };
const ILK_LISTE = 50; // İşverenin ilk listede gördüğü aday sayısı

function skorHesapla(aday, ilan) {
  const faktorler = [];
  const eksikler = [];

  const eslesen = ilan.beceriler.filter((b) => aday.beceriler.includes(b));
  faktorler.push({
    ad: "Beceri eşleşmesi",
    puan: (AGIRLIK.beceri * eslesen.length) / ilan.beceriler.length,
    enFazla: AGIRLIK.beceri,
    aciklama: `${ilan.beceriler.length} beceriden ${eslesen.length} tanesi eşleşti`,
  });

  if (aday.deneyimYil === null) {
    eksikler.push("Deneyim süresi");
  } else {
    faktorler.push({
      ad: "Deneyim süresi",
      puan: AGIRLIK.deneyim * Math.min(aday.deneyimYil / ilan.enAzDeneyim, 1),
      enFazla: AGIRLIK.deneyim,
      aciklama: `${aday.deneyimYil} yıl (ilan en az ${ilan.enAzDeneyim} yıl istiyor)`,
    });
  }

  if (aday.diller === null) {
    eksikler.push("Dil bilgisi");
  } else {
    const biliyor = aday.diller.includes(ilan.dil);
    faktorler.push({
      ad: "Dil bilgisi",
      puan: biliyor ? AGIRLIK.dil : 0,
      enFazla: AGIRLIK.dil,
      aciklama: biliyor ? `${ilan.dil} belirtilmiş` : `${ilan.dil} belirtilmemiş`,
    });
  }

  // Eksik alan sıfır sayılmaz: skor yalnızca bilinen faktörler üzerinden 100'e ölçeklenir.
  const toplam = faktorler.reduce((t, f) => t + f.puan, 0);
  const olabilecek = faktorler.reduce((t, f) => t + f.enFazla, 0);

  return {
    skor: Math.round((100 * toplam) / olabilecek),
    faktorler,
    eksikler,
    belirsiz: eksikler.length > 0,
  };
}

// Adayları skora göre sıralar. Her öğe: { aday, sonuc }
function sirala(adaylar, ilan) {
  return adaylar
    .map((aday) => ({ aday, sonuc: skorHesapla(aday, ilan) }))
    .sort((a, b) => b.sonuc.skor - a.sonuc.skor || a.aday.id.localeCompare(b.aday.id));
}
