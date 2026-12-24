# 8. Model kartı, açıklanabilirlik ve izleme

## Model kartı (bir sayfa)

| Alan | İçerik |
|---|---|
| **Amaç** | Yüksek hacimli iş ilanlarında işverenlere karar desteği sağlamak: başvuruları ilan gereksinimlerine göre şeffaf kurallarla sıralamak ve maskelenmiş özgeçmiş metninden 5 cümlelik özet üretmek. **Sistem karar verici değil, insan gözetimli karar destek aracıdır.** |
| **Kullanım dışı alanlar** | (1) İnsan onayı olmaksızın **otomatik aday reddi** veya eleme. (2) Kişilik, psikolojik durum veya fotoğraf analizi. (3) Geçmiş 6 yıllık işveren tıklamalarıyla ya da işverenlerin kendi ham verisiyle otomatik yeniden eğitim. (4) Ürünün **“yapay zeka ile tarafsız işe alım”** sloganıyla pazarlanması (kanıtlanamayan iddia). |
| **Veri** | **Kullanılanlar:** Lakehouse Gold katmanındaki yapısal mesleki alanlar (`beceriler`, `deneyimYil`, `diller`) ve ilan gereksinimleri; MDM ile standartlaştırılmış `okul`/`sirket` alanları yalnızca raporlama içindir (skora girmez). **Dışlananlar:** Fotoğraf, doğum tarihi, medeni durum, askerlik durumu, 6 yıllık ham tıklamalar, platform davranış verisi (giriş sıklığı/hızı). **Prototip verisi:** %100 sentetik, gerçek kişi içermez. |
| **Metrikler** | **Skorlama yapısı:** Sabit kurallı deterministik model (eğitilmiş ML modeli yoktur; Beceri %60, Deneyim %25, Dil %15). **Özetleme:** Bulut LLM API (PII maskeli girdi, kayıtla karşılaştırma etiketiyle). **Adillik metrikleri:** Ayrımcı etki oranı (**≥ 0,80**, 4/5 kuralı) ve eşit fırsat farkı (**≤ 0,10**); erişimi kısıtlı denetim tablosu üzerinden ölçülür. |
| **Sınırlamalar** | (1) **Skor–özet ayrımı:** Dil modelinin ürettiği 5 cümlelik özet, sabit kurallı skoru hesaplayan mekanizma değildir; LLM özgeçmişte olmayan bir bilgiyi uydurabilir (halüsinasyon). Bu yüzden E4 ekranında her cümlenin beceri, süre ve dil iddiaları kayıtla karşılaştırılır. Etiket “ekip yönetti” gibi başka iddiaları tanıyamaz; onları insan kontrol eder. Adayın bilgisi düzeltilirse eski özet kaldırılır. (2) **Eksik alan ölçekleme riski:** Eksik alan sıfır sayılmayıp bilinen alanlardan ölçeklendiğinde, örneğin deneyimi bilinmeyen `A-003` adayı bilinen tüm becerileri eşleştiği için 100 puanla üst sıraya çıkabilir; bu durum E3 ve E4'te açık belirsizlik uyarısıyla işaretlenir, tek puan yerine “75–100” gibi bir aralık gösterilir ve karar öncesi adaydan teyit istenir. (3) Eski tarihli veya serbest formatlı PDF/Word özgeçmişlerde metin ayrıştırma kalitesi düşebilir. |
| **Sahip ve sürüm** | **Sürüm:** `v1.0-governed` (Sabit Kurallı Prototip + Maskeli LLM Özet) · **Risk Sınıfı:** AB Yapay Zeka Yasası Ek III · Yüksek Riskli (İstihdam) · **Model Sahibi:** Ürün Müdürü · **Yanlılık Nedeniyle Durdurma Yetkisi (A):** Risk ve Uyum Sorumlusu (Ürün Müdürü'nün 3 aylık takvim baskısıyla çıkar çatışmasını önlemek için ayrılmıştır). |

## Kime, hangi düzeyde açıklama?

Açıklanabilirlik tek tip değildir; her paydaşa yalnızca kararını veya hakkını kullanması için gereken düzeyde, gizlilik sınırları korunarak bilgi verilir.

| Kime? | Ne gösterilir? | Hangi ekranda? |
|---|---|---|
| **İşveren (kullanıcı)** | Sabit kurallı skorun faktör kırılımı (beceri/deneyim/dil çubukları ve en etkili 3 faktör), eşleşen ve metinde bulunmayan ilan becerileri, skora **girmeyen** alanların listesi ve gerekçesi, eksik alan varsa belirsizlik uyarısı, skordan bağımsız LLM özetinin her cümlesi için kayıtla karşılaştırma etiketi. *(Adayın demografik/kişisel bilgileri ve diğer adayların verileri gizlenir.)* | E4 (`aday.html`) |
| **Aday (etkilenen kişi)** | Başvuruda yapay zeka destekli ön eleme kullanıldığına dair açık bildirim, hiçbir adayın otomatik elenmediği güvencesi, başvurunun hangi nesnel ilan kriterlerine göre değerlendirildiğinin sade dille özeti, kişisel verilerinin bulut API öncesi maskelendiği bilgisi, insan incelemesi ve veri düzeltme itiraz akışı (sorumlu rol: İnsan Denetimi Sorumlusu; hesap veren: Ürün Müdürü; SLA: 5 iş günü). *(Ticari sır veya başka aday verisi paylaşılmaz.)* | E6 (`itiraz.html`) |
| **Denetçi / Yönetim** | Kısıtlı denetim tablosu üzerinden cinsiyet ve yaş grubuna göre ayrımcı etki oranı (≥ 0,80) ve eşit fırsat farkı, veri kalitesi metrikleri (eksik alan, eski özgeçmiş, MDM eşleşme), insan geçersiz kılma (override) ve itiraz oranları, veri/dağılım kayması göstergeleri ve acil durdurma kayıtları. | E7 (`izleme.html`) |

## Kayma ve olay yönetimi

| Ne izleniyor? | Eşik | Ne sıklıkta? | Kim müdahale eder? | Ne yapar? |
|---|---|---|---|---|
| **Adillik kayması** (Ayrımcı etki oranı & eşit fırsat farkı) | Ayrımcı etki `< 0,80` veya eşit fırsat farkı `> 0,10` | Haftalık (ilk 3 ay), sonra aylık | **Risk ve Uyum (A)**, Veri Bilimi & Ürün Müdürü (R) | **Ayrımcı etki `< 0,80` ise inceleme başlar:** kök neden (ilan metni, ayrıştırma hatası veya kural ağırlığı) aranır. **Eşit fırsat farkı `> 0,10` ise durdurma yetkisi devreye girer:** ilgili ilanda/genelde AI sıralaması kapatılarak manuel incelemeye geçilir; kök neden giderilmeden yeniden açılmaz (Bölüm 7). |
| **Girdi veri dağılımı kayması** (Beceri/deneyim dağılımı PSI ve eksik alan oranı) | PSI `> 0,20` veya eksik alan oranı `> %15` | Haftalık | Veri Gözetmeni (R), Veri Platformu Mühendisliği (R) | PDF/Word ayrıştırma hattı ve MDM sözlüğü denetlenir; etkilenen adaylar belirsizlik etiketiyle işaretlenir ve işverenlere teyit uyarısı gösterilir. |
| **İnsan geçersiz kılma (override) oranı** | Override oranı `> %30` veya sürekli tek yönlü sapma | İki haftada bir | Ürün Müdürü (A), İnsan Denetimi Sorumlusu (R) | İşverenlerin geçersiz kılma gerekçeleri incelenir; kural ağırlıkları veya ilan kriteri eşleştirme mantığı güncellenir (değişiklik RACI onayına tabidir). |
| **İkinci bakış** (ilk 50 dışından kurayla seçilen 3 adayın sonucu) | En az bir aday görüşmeye çağrılırsa | İki haftada bir | Ürün Müdürü (A), İnsan Denetimi Sorumlusu (R) | Adayın neden geride kaldığı incelenir ve sıralama kuralı gözden geçirilir (değişiklik RACI onayına tabidir). |
| **LLM özet halüsinasyon / kaynak uyuşmazlığı** | Doğrulanamayan cümle oranı `> %5` veya kullanıcı bildirimi | Haftalık örnekleme + anlık bildirim | Ürün Müdürü (A), Veri Mühendisliği (R) | Bulut LLM istemi (prompt) sıkılaştırılır; sorun sürerse özetleme modülü kapatılır ve yalnızca yapısal skor + ham özgeçmiş gösterilir. |
| **PII maskeleme sızıntısı / KVKK olayı** | Tek bir maskesiz kişisel veri aktarımı (`> 0` olay) | Gerçek zamanlı (API geçidi) | **Risk ve Uyum (A)**, Bilgi Güvenliği & Hukuk (R) | Bulut LLM API bağlantısı anında kesilir, olay kaydı açılır, bulut sağlayıcıdan silme teyidi alınır ve KVKK ihlal bildirim süreci (72 saat) değerlendirilir. |

## Neyi yapmayacağız ve neden?

- **Dil modelinin ürettiği özeti “skorun gerekçesi” gibi sunmayacağız:** Büyük dil modelleri skoru üreten gerçek faktörleri değil, akla yatkın görünen metinleri yazar (post-hoc gerekçelendirme riski). Skor kırılımı ve LLM özeti E4 ekranında bilinçli olarak ayrı panellerde ve uyarı notuyla sunulur.
- **Üç aylık lansman baskısıyla yanlılık durdurma yetkisini Ürün Müdürüne bırakmayacağız:** Takvim ve gelir hedefi olan Ürün Müdürü ile uyum hedefi arasında çıkar çatışması oluşur; durdurma yetkisi bağımsız olarak Risk ve Uyum'dadır.
- **Modeli kendi kendine öğrenen (online learning) biçimde canlı tıklamalara bağlamayacağız:** İşveren tıklamalarından otomatik güncelleme, önyargıların denetimsiz biçimde hızla büyümesine (feedback loop) yol açar.

## Varsayımlarımız

- İlk sürümde sabit kurallı skorlama kullanılır; ileride makine öğrenmesi modeline geçilirse bu model kartı ve eşikler sıfırdan güncellenerek Risk ve Uyum onayından geçirilir.
- Eksik alanlı adaylar (`A-003` örneği gibi) sıfır puanla cezalandırılmak yerine bilinen alanlardan ölçeklenip belirsizlik uyarısıyla işaretlenir; grup kararıyla istenirse ayrı bir “Eksik Bilgili Başvurular” sekmesine alınabilir.
- Denetçi panelindeki (E7) adillik hesaplamaları yalnızca en az 30 başvuruluk istatistiksel anlamlılık eşiğine ulaşan ilanlarda raporlanır; küçük örneklemlerde yanıltıcı alarm üretilmez. Panelde önce ilan seçilir ve ilanlar birleştirilmez: herkesin ilk 50'ye girdiği küçük ilanlar oranı yapay olarak iyileştirirdi.
