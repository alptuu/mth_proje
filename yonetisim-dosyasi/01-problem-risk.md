# 1. Problem, kullanıcılar ve risk sınıfı

## Hangi karar, kimler etkileniyor?

İşKöprüsü’nün **Akıllı Ön Eleme** özelliği, yoğun başvuru alan iş ilanlarında işverenlere karar desteği sunmak için tasarlanmıştır. Sistem, başvuruları ilan gereksinimlerine (beceri %60, deneyim %25, dil %15) göre sabit kurallarla önceliklendirir ve kişisel verileri maskelenmiş özgeçmiş metinlerinden 5 cümlelik özet üretir. **Sistem hiçbir adayı otomatik olarak elemez ve işe alım kararı vermez;** yalnızca işverenin inceleme sırasını düzenler. İlk 50 sıralaması dışındaki başvurular “daha düşük uygunluk” olarak değil, erişilebilir bir **“henüz incelenmedi”** havuzunda tutulur.

| Kişi ya da grup | Nasıl etkileniyor? | En kötü sonuç |
|---|---|---|
| **İş arayan adaylar** | Başvurularının öncelik sırası belirlenir; maskeli özgeçmişlerinden özet üretilir ve insan incelemesine sunulur. | İlan gereksinimlerini karşılamasına rağmen özgeçmiş formatı, ayrıştırma hatası veya özet halüsinasyonu nedeniyle görünürlüğünü kaybetmesi ve mülakat fırsatını kaçırması. |
| **Eksik/eski verili veya az temsil edilen aday grupları** | Deneyim veya dil alanı ayrıştırılamayan (`null`), özgeçmişi eski olan ya da dolaylı değişkenlerden (askerlik, okul adı, kariyer boşluğu, yaş) etkilenebilecek adaylar farklı biçimde sıralanma riski taşır. | Eksik alanın sıfır sayılması ya da dolaylı yanlılık nedeniyle belirli cinsiyet, yaş veya meslek gruplarının sistematik olarak mülakat fırsatından dışlanması (ayrımcı etki). |
| **İşverenler ve İK uzmanları** | Başvuru sıralamasını, faktör kırılımını ve 5 cümlelik özeti görerek nihai işe alım kararını verirler. | **Otomasyon yanlılığı** nedeniyle skoru ve özeti sorgulamadan onaylamaları; hatalı bir özet cümlesine dayanarak nitelikli adayı reddetmeleri veya 6701 sayılı Kanun / KVKK kapsamında hukuki sorumlulukla karşılaşmaları. |
| **İşKöprüsü platform yönetimi ve ürün ekibi** | Sistemi geliştirir, yayımlar, izler ve işverenlerle adaylara karşı güvenilirlik yükümlülüğü taşır. | Yanlılık, gizlilik ihlali (maskesiz veri aktarımı) veya kanıtlanamayan “tarafsız işe alım” iddiası nedeniyle düzenleyici yaptırım, itibar kaybı ve sistemin durdurulması. |

## AB Yapay Zeka Yasası'na göre risk sınıfı ve gerekçesi

Akıllı Ön Eleme sistemi, **AB Yapay Zeka Yasası (Tüzük 2024/1689) Madde 6 ve Ek III, bent 4(a)** (“İstihdam, çalışan yönetimi ve serbest mesleğe erişim: iş başvurularının taranması, filtrelenmesi ve adayların değerlendirilmesi”) kapsamında **Yüksek Riskli** yapay zeka sistemidir.

- **Neden yüksek riskli?** Risk sınıfını kullanılan tekniğin karmaşıklığı değil, **kullanım amacı ve temel haklara etkisi** belirler. İlk sürümde sabit kurallı skorlama ve maskeli bulut dil modeli (özetleme) kullanılsa dahi, çıktılar bireylerin çalışma hakkına ve istihdama erişimine doğrudan etki ettiği için sistem “sadece bir sıralama puanı” sayılarak minimal risk altına indirilemez.
- **Kapsam ve yerel mevzuat bağlantısı:** İşKöprüsü’nün çıktılarının AB’deki bir işveren veya aday için kullanılması hâlinde AB Yapay Zeka Yasası doğrudan uygulanır (md. 2). Türkiye’de ise **6698 sayılı KVKK Madde 11** (münhasıran otomatik sistemlerle analiz sonucu aleyhe çıkan sonuca itiraz hakkı), **KVKK Etken Yapay Zekâ Sistemlerine İlişkin Rehber (Mart 2026)** (insan gözetimi, izlenebilirlik ve rol dağılımı) ile **6701 sayılı TİHEK Kanunu** (istihdamda ayrımcılık yasağı) yüksek risk yönetişimiyle paralel yükümlülükler doğurur.

### Sağlayıcı ve uygulayıcı sorumluluk ayrımı

AB Yapay Zeka Yasası ve kurum içi yönetişim açısından **İşKöprüsü** ile sistemi kullanan **işveren şirketlerin** sorumlulukları ayrıdır:

| Hukuki rol | Kim? | Temel yükümlülükler |
|---|---|---|
| **Sağlayıcı (Provider)** | **İşKöprüsü** | Yaşam döngüsü boyunca risk yönetimi (md. 9), veri yönetişimi ve yanlılık denetimi (md. 10), teknik dokümantasyon ve model kartı (md. 11), otomatik karar/olay kayıt altyapısı (md. 12), şeffaflık ve kullanım talimatları (md. 13), insan gözetimi tasarım arayüzleri (md. 14), doğruluk/güvenlik (md. 15), piyasa sonrası izleme (md. 72) ve ciddi olay bildirimi (md. 73). KVKK kapsamında kendi platform süreçlerinde veri sorumlusu; özgeçmiş metnini özetleyen bulut dil modeli sağlayıcısı ise **veri işleyen** konumundadır. |
| **Uygulayıcı (Deployer)** | **İşveren şirketler (İK ekipleri)** | Sistemi kullanım talimatlarına uygun ve yalnızca karar desteği olarak kullanmak (md. 26), yetkin personel ile anlamlı insan gözetimi sağlamak, otomasyon yanlılığına düşmeden her karara gerekçe yazmak, karar ve itiraz kayıtlarını en az **6 ay** saklamak (md. 26), ilanda ayrımcı ifade kullanmamak ve adayları yapay zeka kullanımı hakkında bilgilendirmek (md. 50 ve KVKK md. 10–11). |

## İnsan gözetimi nerede ve nasıl devreye giriyor?

AB Yapay Zeka Yasası Madde 14 gereği insan gözetimi sonradan eklenen biçimsel bir onay kutusu değil, ürün akışının her kritik eşiğine yerleştirilmiş denetim mekanizmalarıdır:

1. **Otomatik elemesiz önceliklendirme (E3 — Sıralama):** Sistem hiçbir adayı reddetmez. İlk 50 dışındaki adaylar “henüz incelenmedi” havuzunda tutulur; işveren dilediği zaman bu listeye geçip aday inceleyebilir. Eksik alanı olan adaylar belirsizlik uyarısıyla, eski özgeçmişler tazelik uyarısıyla işaretlenir.
2. **Şeffaf faktör ve kaynak incelemesi (E4 — Neden bu skor?):** İşveren, skoru oluşturan faktör çubuklarını, skora bilinçli olarak girmeyen alanları (okul adı, yaş, cinsiyet, askerlik, tıklama geçmişi) ve skordan bağımsız üretilen 5 cümlelik özetin her cümlesi için kayıtla karşılaştırma etiketini inceler.
3. **Zorunlu gerekçeli insan kararı ve geçersiz kılma (E5 — Karar):** Görüşmeye çağırma, bekletme veya olumsuz kararını yalnızca insan (işveren/İK yetkilisi) verir. İşveren yapay zeka skoruna katılmadığında skoru **geçersiz kılma (override)** seçeneğini işaretleyip gerekçe yazarak kararını kayıt altına alır; karar anındaki skor ve gerekçe değiştirilemez günlükte saklanır. Gerekçede yaş, cinsiyet ya da medeni durum gibi bir ifade geçerse sistem uyarır; yine de kaydedilirse uyarı karar geçmişine işlenir.
4. **Aday itirazı ve veri düzeltme mekanizması (E6 — Başvurum ve itiraz):** Aday, kararın bir insan tarafından verildiğini ve gerekçesini sade dille görür; isterse **yeniden insan incelemesi** talep edebilir veya **“Bilgim yanlış, düzeltmek istiyorum”** akışıyla eksik/hatalı ayrıştırılan verisinin düzeltilmesini isteyebilir. Bilgiyi belgeyle karşılaştırıp onaylayan bir insandır; onaydan sonra skor yeniden hesaplanır (E5). İtirazları inceleyen sorumlu rol (**R**) **İnsan Denetimi Sorumlusu**, sonuç ve yanıt süresinden hesap veren (**A**) **Ürün Müdürü (Model Sahibi)** olup yanıt süresi en fazla **5 iş günü (SLA ≤ 5 iş günü)** olarak tanımlanmıştır (B4, B5 ve B8 ile tutarlı).
5. **Bağımsız izleme ve acil durdurma (E7 — İzleme paneli):** Ayrımcı etki oranı **0,80**'in altına düşerse inceleme başlar. Eşit fırsat farkı **0,10**'u aşarsa yapay zeka sıralaması, PII maskeleme sızıntısı yaşanırsa bulut API bağlantısı durdurulur (Bölüm 7 ve 8). Durdurma yetkisi (**A**), ürün takvim baskısından bağımsız olarak **Risk ve Uyum Sorumlusu**ndadır. Durdurma düğmesi prototipte yoktur, gerçek üründe izleme ekranında yer alacaktır.

## Neyi yapmayacağız ve neden?

- **Otomatik aday eleme veya eşik altı otomatik ret yapmayacağız:** Yüksek riskli istihdam kararlarında insan incelemesi olmadan ret vermek AB Yapay Zeka Yasası Madde 14’e ve KVKK Madde 11’e aykırıdır; ayrıştırma veya veri eksikliği hatasını telafisiz hak kaybına dönüştürür.
- **Ürünü “yapay zeka ile tarafsız işe alım” sloganıyla pazarlamayacağız:** Hiçbir puanlama veya dil modeli mutlak tarafsızlık garanti edemez; kanıtlanamayan bu iddia kullanıcıda sahte güven (otomasyon yanlılığı) ve düzenleyici risk doğurur.
- **Video mülakat yüz analizi, duygu tanıma veya kişilik tahmini eklemeyeceğiz:** İş yerinde duygu tanıma AB Yapay Zeka Yasası Madde 5 kapsamında **kabul edilemez (yasaklı)** risk sınıfındadır; bilimsel geçerliliği olmayan özellikler sisteme alınmaz.
- **İlk 50 dışındaki adayları “daha düşük uygunluk” etiketiyle göstermeyeceğiz:** Bu etiket işverende örtülü ret algısı yaratır; bunun yerine “henüz incelenmedi” havuzu kullanılır.
- **Geçmiş 6 yıllık tıklamaları ve işverenlerin kendi ham verisini ilk sürümde modele sokmayacağız:** Geçmiş tıklamalar nesnel yetkinliği değil tarihsel önyargıları öğretir; işverenlerin doğrulanmamış ham verisi ise yanlılık ve KVKK amaç sınırı riski taşır.

## Varsayımlarımız

- İşKöprüsü’nün öncelikli pazarı Türkiye olmakla birlikte, AB’de yerleşik işverenlerin veya AB’deki adayların platformu kullanma ihtimali ve küresel iyi uygulama standardı nedeniyle AB Yapay Zeka Yasası Ek III yükümlülükleri tasarım temeli olarak kabul edilmiştir.
- Hukuki madde atıfları (AB Yapay Zeka Yasası, KVKK, 6701 sayılı Kanun) yönetişim tasarımı için yönlendirme amaçlıdır; canlıya geçiş öncesinde Kurum Hukuk Müşavirliği tarafından nihai hukuki uyum onayı alınacaktır.
- İlk sürümde eğitilmiş bir makine öğrenmesi modeli yerine şeffaf sabit kurallı skorlama ve maskeli bulut dil modeli (özet) kullanılmaktadır; gelecekte eğitilmiş bir modele geçilirse risk değerlendirmesi, uygunluk değerlendirmesi ve temel haklar etki değerlendirmesi (md. 27) sıfırdan yenilenecektir.
- Aday itiraz yanıt süresi (5 iş günü) ve rol dağılımı (R: İnsan Denetimi Sorumlusu, A: Ürün Müdürü; durdurma A: Risk ve Uyum Sorumlusu) tüm yönetişim bölümleri (B4, B5, B8) ve prototip ekranları (E5, E6, E7) arasında ortak karar olarak sabitlenmiştir.
