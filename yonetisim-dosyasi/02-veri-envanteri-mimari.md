# 2. Veri envanteri ve mimari kararı

## Veri envanteri

Her kaynak için aynı soruyu sorduk: Bu veri adayın işe uygunluğunu mu gösteriyor, yoksa başka bir şeyi mi?

| Kaynak | Kullanılacak mı? | Hangi amaçla? | Gerekçe |
|---|---|---|---|
| **Özgeçmişler: beceri, deneyim, dil** | Evet | Uygunluk skoru; maskelenmiş metinden beş cümlelik özet | İlanın aradığı niteliklerle doğrudan karşılaştırılabilir. |
| **Özgeçmişler: fotoğraf, doğum tarihi, medeni durum, askerlik** | **Hayır** | Yok | İşe uygunluğu göstermez. Askerlik cinsiyeti, doğum tarihi yaşı ele verir. Skora ve özete girmeden ayıklanır. |
| **Geçmiş işe alım tıklamaları** (6 yıl) | **Hayır** | Yok | Uygunluğu değil, işverenlerin geçmiş tercihlerini gösterir. “Ele” tıklamasının nedeni kontenjanın dolması da olabilir. Kaydın çok olması bu sorunu gidermez, büyütür. |
| **İlan metinleri** | Evet, taramadan sonra | Aranan beceri, deneyim ve dil | Karşılaştırmanın öteki yarısıdır. “Genç ve dinamik”, “askerliğini tamamlamış” gibi ifadeler ölçüte çevrilmez; işveren uyarılır (E3). İlk metin (`hamMetin`) ve yayımlanan temiz metin (`temizMetin`) ayrı saklanır; ilk metni aday görmez. |
| **Platform davranış verisi** (giriş sıklığı, başvuru hızı) | **Hayır** | Yok | Yetkinliği ölçmez. Mobil ve web farklı kaydettiği için kullanılan cihaz da sonucu etkilerdi. |
| **Profil güncelleme tarihi** | Sınırlı | Yalnızca “Eski bilgi” uyarısı | Verinin tazeliğini gösterir, adayın niteliğini göstermez. Skora girmez. |
| **Okul ve şirket adları** | Sınırlı | Kayıt eşleştirme ve kalite ölçümü | Skora girmez: Okul adı gelir düzeyi ve çevre bilgisi taşıyabilir. |
| **İşverenlerin kendi işe alım verisi** | **Hayır** (ilk sürüm) | Yok | Hangi koşulda toplandığını ve adaylara ne söylendiğini bilmiyoruz. Tıklamalardaki yanlılık sorununu da taşır. |
| **Cinsiyet ve yaş grubu** | Yalnızca denetim | Adillik ölçümü (E7) | Ölçmeden yanlılığı göremeyiz. Ayrı ve erişimi kısıtlı tabloda durur; skor motoru okuyamaz. |

## Mimari seçim: ambar, göl, lakehouse, MDM

**Kararımız: Lakehouse ve ana veri yönetimi (MDM).** Seçimi, mimarinin yanıtlaması gereken üç soru belirledi:

1. **“Bu aday neden bu sıradaydı?”** Hukuk birimi, aday itiraz ettiğinde ne diyeceğini soruyor. Yanıt için karar günündeki özgeçmiş, ilan ve skor kuralının aynı sürümüne dönebilmeliyiz. Lakehouse tabloların geçmiş hâlini saklar.
2. **“Okunan bilgi özgeçmişin aslıyla aynı mı?”** PDF ve Word dosyaları ile onlardan çıkan tablo aynı yerde, birbirine bağlı durmalıdır.
3. **“Bu iki kayıt aynı okul ya da aynı kişi mi?”** Bunu depolama değil, MDM çözer.

| Seçenek | Kararımız | Neden? |
|---|---|---|
| Veri ambarı | Tek başına yetmez | Raporlama için uygundur, ama ham özgeçmiş dosyalarını tutmaya uygun değildir. |
| Veri gölü | Tek başına yetmez | Her dosyayı saklar, ama şema ve sürüm disiplini sunmaz. 4 milyon özgeçmiş kısa sürede denetlenemez hâle gelir. |
| **Lakehouse** | **Seçildi** | Dosyalar ve tablolar aynı platformda, sürümlü ve soyağacı izlenebilir biçimde durur. |
| **MDM** | **Seçildi** | Okul, şirket ve aday kayıtlarını tekilleştirir. |
| Vektör veritabanı, özellik deposu | Şimdilik gerekmiyor | Skor üç alanlı sabit bir kuraldır, özet de tek özgeçmişten üretilir. Eklemek yönetilecek yeni kişisel veri kopyaları demektir. |

**Veri üç katmandan geçer:** Ham dosyalar (Bronze, erişimi en kısıtlı katman) → ayrıştırılmış, maskelenmiş ve ana veriyle eşleştirilmiş kayıtlar (Silver) → skorun okuduğu `aday_basvuru_ozellik_seti` (Gold). Bulut dil modeline yalnızca maskelenmiş metin gider. Tam soyağacı Bölüm 4'tedir.

**Bedeli:** Sürüm saklamak silmeyi zorlaştırır. Aday verisinin silinmesini isterse kaydın eski sürümlerden de temizlenmesi gerekir; silme süreci bunu kapsamalıdır.

## Ana veri

| Ana veri | Neden? | Örnek |
|---|---|---|
| **Aday** | Aynı kişinin iki hesabı ilk 50'de iki yer kaplar; silme talebi yalnızca bir kopyaya ulaşabilir. | İki e-postayla açılmış iki profil tek `aday_id` altında birleşir. |
| **Okul** | Aynı okul farklı değerler olarak duruyor. | “ODTÜ”, “METU”, “Orta Doğu Teknik Üniv.” → Orta Doğu Teknik Üniversitesi |
| **Şirket** | Aynı işyeri farklı yazılınca deneyim süresi iki kez sayılabilir. | “ABC A.Ş.”, “ABC Anonim Şirketi” → tek `sirket_id` |

Adayın yazdığı değer silinmez; eşleşen değer yanında tutulur (`okulHam` ve `okul`). Eşleşmeyen okul boş bırakılır ve adayın skorunu etkilemez. Emin olunmayan aday eşleşmelerini gözetmen onaylar, çünkü iki farklı kişiyi birleştirmek mükerrer kayıttan daha ağır bir hatadır.

## Neyi yapmayacağız ve neden?

- **“Milyonlarca kaydımız var” diye tıklamaları etiket yapmayacağız.** Veri miktarı, yanlış şeyi ölçen bir etiketi düzeltmez.
- **Okul adını standartlaştırdıktan sonra skora eklemeyeceğiz.** Temiz veri, kullanılması gereken veri demek değildir.
- **Ham özgeçmişi bulut dil modeline göndermeyeceğiz.** Maskeleme çalışmıyorsa özet üretilmez; skor ondan bağımsız çalışmayı sürdürür.

## Varsayımlarımız

- İşKöprüsü'nde bugün lakehouse ve MDM yok; vaka metni mevcut altyapıyı belirtmiyor. Üç aylık hedef için ilk sürüm yalnızca seçilmiş ilanlarla ve bu bölümdeki kaynaklarla başlar.
- Özgeçmişlerin asıl dosyalarına erişilebiliyor.
- Cinsiyet ve yaş grubunun denetim amacıyla işlenmesinin hukuki dayanağı Bölüm 6'da ele alınır.
