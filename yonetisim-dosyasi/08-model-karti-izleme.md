# 8. Model kartı, açıklanabilirlik ve izleme

## Model kartı (bir sayfa)

| Alan | İçerik |
|---|---|
| **Amaç** | Çok başvuru alan ilanlarda başvuruları şeffaf kurallarla sıralamak ve maskelenmiş özgeçmişten beş cümlelik özet üretmek. **Karar verici değil, karar destek aracıdır.** |
| **Kullanım dışı alanlar** | (1) İnsan onayı olmadan ret ya da eleme. (2) Kişilik, psikolojik durum ya da fotoğraf analizi. (3) Geçmiş tıklamalarla ya da işverenlerin kendi verisiyle eğitim. (4) “Tarafsız işe alım” iddiasıyla pazarlama. |
| **Veri** | **Kullanılan:** `beceriler`, `deneyimYil`, `diller` ve ilan gereksinimleri. **Dışlanan:** fotoğraf, doğum tarihi, medeni durum, askerlik, tıklama geçmişi, platform davranışı; okul ve şirket adı yalnızca raporlamada. **Prototip verisi** tümüyle sentetiktir. |
| **Metrikler** | **Skor:** sabit kural (beceri %60, deneyim %25, dil %15). **Adillik:** ayrımcı etki oranı ≥ 0,80 ve eşit fırsat farkı ≤ 0,10. **Özet:** kayıtla uyuşmayan cümle oranı ≤ %5. |
| **Sınırlamalar** | (1) Özet, skorun gerekçesi değildir ve özgeçmişte olmayan bilgi içerebilir. E4, cümlelerdeki beceri, süre ve dil iddialarını kayıtla karşılaştırır; “ekip yönetti” gibi başka iddiaları tanıyamaz, onları insan kontrol eder. (2) Eksik alan sıfır sayılmadığı için deneyimi bilinmeyen `A-003` üst sıraya çıkabilir; ekranda tek puan yerine “75–100” yazar ve adaydan teyit istenir. (3) Eski ya da serbest biçimli özgeçmişlerde okuma kalitesi düşebilir. |
| **Sahip ve sürüm** | `v1.0-governed` · Yüksek riskli (Ek III, istihdam) · **Model sahibi:** Ürün Müdürü · **Yanlılıkta durdurma yetkisi (A):** Risk ve Uyum Sorumlusu |

## Kime, hangi düzeyde açıklama?

| Kime? | Ne gösterilir? | Ne gösterilmez? | Ekran |
|---|---|---|---|
| **İşveren (kullanıcı)** | Faktör kırılımı, eşleşen ve bulunamayan beceriler, skora girmeyen bilgiler, belirsizlik uyarısı, özet cümlelerinin kayıtla karşılaştırması | Adayın demografik bilgileri | E4 |
| **Aday (etkilenen kişi)** | Yapay zeka kullanıldığı, kimsenin otomatik elenmediği, hangi bilgilere bakıldığı, kararın gerekçesi, itiraz ve düzeltme yolu | Sayısal skor, diğer adayların bilgileri | E6 |
| **Denetçi ve yönetim** | Gruplara göre adillik, veri kalitesi, kayma, geçersiz kılma ve itiraz sayıları | Tek tek adayların cinsiyeti ve yaşı | E7 |

## Kayma ve olay yönetimi

| Ne izleniyor? | Eşik | Ne sıklıkta? | Kim? | Ne yapar? |
|---|---|---|---|---|
| **Adillik** | Ayrımcı etki `< 0,80` | İlk 3 ay haftalık, sonra aylık | **Risk ve Uyum (A)**, Ürün Müdürü'nün ekibi (R) | İnceleme başlatır: ilan metni, ayrıştırma ve ağırlıklar kontrol edilir. |
| | Eşit fırsat farkı `> 0,10` | | | Sıralamayı durdurur, elle incelemeye geçilir. Neden giderilmeden açılmaz. |
| **Girdi dağılımı** | PSI `> 0,20` ya da eksik alan `> %15` | Haftalık | Veri sahibi (A), Gözetmen ve Veri Platformu Mühendisliği (R) | Ayrıştırma hattını ve okul sözlüğünü denetler; etkilenen adaylar işaretlenir. |
| **Geçersiz kılma oranı** | `> %30` ya da sürekli tek yönde | İki haftada bir | Ürün Müdürü (A), İnsan Denetimi Sorumlusu (R) | Gerekçeleri inceler; kural değişikliği B5'teki koşula bağlıdır. |
| **İkinci bakış** (E3) | En az bir aday görüşmeye çağrılırsa | İki haftada bir | Ürün Müdürü (A), İnsan Denetimi Sorumlusu (R) | Adayın neden geride kaldığını araştırır. |
| **Özet hatası** | Uyuşmayan cümle `> %5` ya da bildirim | Haftalık örneklem | Ürün Müdürü (A), Veri Platformu Mühendisliği (R) | İstemi sıkılaştırır; sürerse özeti kapatır. |
| **Maskeleme sızıntısı** | Tek olay | Gerçek zamanlı | **Risk ve Uyum (A)**, Bilgi Güvenliği ve Hukuk (R) | Bulut bağlantısını keser, olay kaydı açar, silme teyidi alır, 72 saatlik KVKK bildirimini değerlendirir. |

## Neyi yapmayacağız ve neden?

- **Özeti “skorun gerekçesi” gibi sunmayacağız.** Dil modeli gerçek nedeni değil, akla yatkın bir metni yazar. İkisi E4'te ayrı kartlardadır.
- **Modeli canlı tıklamalardan öğrenir hâle getirmeyeceğiz.** Önyargı denetimsiz büyür.
- **Düzeltilen adayda eski özeti göstermeyeceğiz.** Artık yanlış olan bir bilgiye dayanır.

## Varsayımlarımız

- Eğitilmiş bir modele geçilirse bu kart ve eşikler yeniden yazılır, Risk ve Uyum'un olumlu görüşü alınır.
- Bilgisi eksik adaylar aynı listede uyarıyla gösterilir; ayrı bir sekmeye alınmaları ileride değerlendirilebilir.
- Adillik yalnızca en az 30 başvurulu ilanlarda raporlanır ve ilanlar birleştirilmez: herkesin ilk 50'ye girdiği küçük ilanlar oranı olduğundan iyi gösterirdi.
