// SENTETİK VERİ. Buradaki hiçbir kayıt gerçek bir kişiye ait değildir.
// JSON yerine JS dosyası: sayfa dosyaya çift tıklanarak açıldığında da çalışsın diye.
//
// TODO(Umut): aday sayısını 60'a çıkar (ilk 50 + "henüz incelenmedi" listesi görünsün).
//   Okul adlarında farklı yazımlar, eksik alanlar ve eski tarihli özgeçmişler bulunsun.
//   Nasıl üretildiğini README'deki "Sentetik veri" bölümüne yaz.

const VERI = {
  ilan: {
    id: "ILN-01",
    baslik: "Veri Analisti",
    beceriler: ["SQL", "Python", "Excel", "Power BI", "İstatistik"],
    enAzDeneyim: 3,
    dil: "İngilizce",
    hamMetin: "Genç ve dinamik ekibimize SQL ve Python bilen, en az 3 yıl deneyimli veri analisti arıyoruz.",
  },

  // deneyimYil: null = "bilinmiyor". Bilinmeyeni 0 yazmıyoruz; 0 "deneyimi yok" demektir.
  // okulHam: adayın yazdığı değer, okul: ana veriyle (MDM) eşleşmiş değer.
  adaylar: [
    { id: "A-001", beceriler: ["SQL", "Python", "Excel", "Power BI"], deneyimYil: 4, diller: ["İngilizce"], okulHam: "METU", okul: "Orta Doğu Teknik Üniversitesi", kaynak: "PDF özgeçmiş", guncelleme: "2026-12-02",
      // ozet: büyük dil modelinin üreteceği beş cümlenin sahte (mock) hâli.
      // TODO(Eren): diğer adaylar için de beş cümlelik özet yaz.
      ozet: [
        "Dört yıldır veri analizi alanında çalışıyor.",
        "SQL ve Python ile raporlama süreçleri kurmuş.",
        "Power BI ile yönetim panoları hazırlamış.",
        "İngilizce bildiğini belirtmiş.",
        "Özgeçmişte istatistik deneyimine dair bilgi bulunamadı.",
      ] },
    { id: "A-002", beceriler: ["SQL", "Excel"], deneyimYil: 6, diller: ["İngilizce", "Almanca"], okulHam: "Orta Doğu Teknik Üniv.", okul: "Orta Doğu Teknik Üniversitesi", kaynak: "Platform formu", guncelleme: "2026-11-20", ozet: null },
    { id: "A-003", beceriler: ["SQL", "Python", "İstatistik", "Excel", "Power BI"], deneyimYil: null, diller: ["İngilizce"], okulHam: "Ege Üni.", okul: "Ege Üniversitesi", kaynak: "Word özgeçmiş", guncelleme: "2026-12-10", ozet: null },
    { id: "A-004", beceriler: ["Excel"], deneyimYil: 1, diller: [], okulHam: "Fırat Üniversitesi", okul: "Fırat Üniversitesi", kaynak: "Platform formu", guncelleme: "2025-03-14", ozet: null },
    { id: "A-005", beceriler: ["Python", "İstatistik", "SQL"], deneyimYil: 2, diller: ["İngilizce"], okulHam: "ODTÜ", okul: "Orta Doğu Teknik Üniversitesi", kaynak: "PDF özgeçmiş", guncelleme: "2026-12-15", ozet: null },
    { id: "A-006", beceriler: ["SQL", "Power BI", "Excel"], deneyimYil: 9, diller: [], okulHam: "Çukurova Ünv.", okul: "Çukurova Üniversitesi", kaynak: "PDF özgeçmiş", guncelleme: "2024-08-01", ozet: null },
    { id: "A-007", beceriler: ["Python", "SQL", "Excel", "İstatistik"], deneyimYil: 5, diller: ["İngilizce"], okulHam: "Karadeniz Teknik", okul: "Karadeniz Teknik Üniversitesi", kaynak: "Word özgeçmiş", guncelleme: "2026-10-30", ozet: null },
    { id: "A-008", beceriler: ["Excel", "Power BI"], deneyimYil: null, diller: null, okulHam: "Meslek Yüksekokulu", okul: null, kaynak: "PDF özgeçmiş", guncelleme: "2026-09-05", ozet: null },
  ],

  // Denetim tablosu: yalnızca adillik ölçümü içindir, skor.js bu alanı OKUMAZ.
  // Gerçek üründe ayrı ve erişimi kısıtlı bir yerde durur. Yalnızca E7 kullanır.
  denetim: {
    "A-001": { cinsiyet: "K", yasGrubu: "25-34" },
    "A-002": { cinsiyet: "E", yasGrubu: "35-44" },
    "A-003": { cinsiyet: "K", yasGrubu: "25-34" },
    "A-004": { cinsiyet: "E", yasGrubu: "18-24" },
    "A-005": { cinsiyet: "K", yasGrubu: "18-24" },
    "A-006": { cinsiyet: "E", yasGrubu: "45-54" },
    "A-007": { cinsiyet: "E", yasGrubu: "25-34" },
    "A-008": { cinsiyet: "K", yasGrubu: "45-54" },
  },
};
