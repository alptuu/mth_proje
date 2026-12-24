# Tasarım gerekçesi

## Kimin için tasarladık?

İşKöprüsü **Akıllı Ön Eleme** prototipi, işe alım sürecinde farklı sorumlulukları ve farklı bilgi ihtiyaçları olan üç paydaş grubu için tasarlandı (Bölüm 1 ve Bölüm 8’deki açıklanabilirlik düzeyleriyle uyumlu olarak):

1. **İş arayan adaylar (E2, E6):** Teknik terim ve karmaşık puan matematiği görmeden, bir algoritma tarafından otomatik elenmediğinden emin olmak; hangi verilerinin değerlendirilip hangilerinin dışlandığını anlamak ve eksik/yanlış bilgi gördüğünde tek adımda düzeltme veya yeniden insan incelemesi istemek isteyen kişiler.
2. **İşverenler ve İK uzmanları (E3, E4, E5):** Yüksek başvuru hacmini yönetirken zaman kazanmak isteyen, ancak otomasyon yanlılığına düşmeden bir adayın neden önde olduğunu, hangi bilgisinin eksik olduğunu ve özet cümlelerinin aday kaydıyla uyuşup uyuşmadığını görüp gerekçeli insan kararı vermek zorunda olan uygulayıcılar (deployer).
3. **Yönetim, Risk ve Denetim rolleri (E7):** Cinsiyet ve yaş grubuna göre adillik metriklerini (erişimi kısıtlı denetim tablosundan), veri kalitesi ve kayma göstergelerini, insan geçersiz kılma (override) oranlarını ve gelen itirazları izleyerek gerektiğinde sistemi durdurma yetkisini kullanacak gözetim rolleri.

## En önemli üç tasarım kararı ve dayandıkları yönetişim kararı

### 1. Sabit kurallı skor ile yapay zekâ özetini ayırmak ve her özet cümlesine kaynak etiketi koymak (E4)
- **Tasarım kararı:** `aday.html` ekranında uygunluk skoru kırılımı (beceri/deneyim/dil çubukları), skora girmeyen veriler tablosu ve bulut dil modelinin ürettiği 5 cümlelik özet birbirinden ayrı kartlarda sunulur. Özet kartının başında halüsinasyon uyarısı bulunur ve her cümlenin beceri, süre ve dil iddiaları adayın kaydıyla karşılaştırılır. Etiket “doğrulandı” değil “kayıtla uyumlu” der, çünkü başka iddiaları tanıyamaz.
- **Yönetişim dayanağı (B4, B8):** Büyük dil modelleri özgeçmişte olmayan bir bilgiyi uydurabilir ve ürettikleri akıcı metin, skoru üreten gerçek neden değildir. Bu iki katmanın ayrıştırılması işverenin dil modeli çıktısını “kesin gerçek” sanmasını engeller ve AB Yapay Zeka Yasası Madde 13 şeffaflık yükümlülüğünü destekler.

### 2. Eksik veriyi sıfır saymamak ve ilk 50 dışını “henüz incelenmedi” havuzunda tutmak (E2, E3, E4, E6)
- **Tasarım kararı:** Özgeçmiş ayrıştırmasında okunamayan alanlar (`deneyimYil`, `diller`) sıfır yerine `null` tutulur, skor bilinen alanlardan hesaplanır ve `Bilgi eksik` uyarısıyla işaretlenir. İlk 50 dışındaki başvurular “daha düşük uygunluk” etiketiyle değil, erişilebilir `Henüz incelenmedi` tablosunda gösterilir. Aday ekranında (E6) eksik alanı olan başvurulara doğrudan düzeltme formunu açan bir kısayol sunulur.
- **Yönetişim dayanağı (B1, B3, B8):** Boş bir alanı sıfır saymak, özgeçmiş biçimi standart dışı olan veya belirli meslek/yaş gruplarındaki adayları sistematik olarak cezalandırır. İlk 50 dışını “düşük uygunluk” diye etiketlemek ise örtülü otomatik ret algısı doğurarak AB Yapay Zeka Yasası Madde 14 (insan gözetimi) ilkesini zedeler.

### 3. Adaya sade dilde “algoritma seni elemiyor” güvencesi ile iki kanallı itiraz ve veri düzeltme akışı sunmak (E6)
- **Tasarım kararı:** `itiraz.html` ekranı en üstte teknik terim içermeyen *“Beni bir algoritma mı eliyor?”* güvence kutusuyla açılır. Adaya başvuru durumu, değerlendirilen ve dışlanan bilgiler sade dille gösterilir. Form iki açık seçenek sunar: *“Sonucun yeniden incelenmesini istiyorum”* ve *“Bilgim yanlış veya eksik, düzeltmek istiyorum”*. Sürecin kime gittiği (**İnsan Denetimi Sorumlusu — R**), kimin hesap verdiği (**Ürün Müdürü — A**) ve yanıt süresi (**en geç 5 iş günü**) formun hemen üzerinde açıkça belirtilir.
- **Yönetişim dayanağı (B1, B5, B6, B8):** KVKK Madde 11 otomatik analiz sonucuna itiraz ve veri düzeltme hakkı tanır; AB Yapay Zeka Yasası Madde 14 anlamlı insan gözetimi ister. İtiraz ile veri düzeltmenin ayrılması, ayrıştırma kaynaklı kalite hatalarının doğrudan kaynağında yakalanmasını ve adayın güvenini sağlar. Düzeltmeyi insan onaylar; skor yeniden hesaplanır ve aday eski ile yeni bilgisini görür.

### Öne çıkardığımız iki fikir
- **Bir kelimenin bedeli (E7):** İlandaki “genç” ifadesi ölçüt olsaydı kurulun uygun bulduğu 37 adaydan 15'i hiç görülmeyecekti. Kart, ayrımcı ifadeyi yalnızca yasak bir kelime olarak değil, işverenin kaybı olarak anlatır. Yaş bilgisi kısıtlı tablodan geldiği için kart İK ekranında yer almaz (B7).
- **İkinci bakış (E3, E4, E5, E7):** İlk 50'nin dışından 3 aday kurayla seçilir ve skoru gösterilmeden incelenir. Böylece sıralamanın kaçırdığı adaylar düzenli olarak kontrol edilir (B7, geri besleme döngüsü).

## Vazgeçtiğimiz seçenekler

- **Sıralama ekranında en düşük skor filtresi:** Skor sınırı koymak, gizli bir otomatik eleme olurdu. Filtre yalnızca durum, bilgi, beceri, deneyim ve aday numarasına göre çalışır; gizlenen aday sayısı her zaman yazar.

- **Eşik altı otomatik eleme ve toplu ret düğmesi:** İşverenin tarama süresini daha da kısaltabilirdi, ancak yüksek riskli istihdam alanında insan incelemesi olmadan ret vermek hukuken (AB YZ Yasası md. 14, KVKK md. 11) ve etik olarak kabul edilemez bulunduğu için reddedildi.
- **Ayrımcı ifade içeren gerekçeyi engellemek:** Kelime arayan bir kontrol masum cümleleri de yakalar. Engellemek yerine uyarıyor ve uyarıyı kayda geçiriyoruz (E5).
- **Adaya sayısal skorunu ve diğer adaylar arasındaki sırasını göstermek:** E6 ekranında ham skor vermek adayda “beni sayısal eşik eledi” algısı yaratır ve anahtar kelime doldurma (gaming) riskini artırır. Bunun yerine sade durum açıklaması, değerlendirilen iş bilgileri ve insan incelemesi/düzeltme yolu tercih edildi.
- **Geçmiş 6 yıllık işveren tıklamalarıyla eğitilmiş kara kutu model ve “tarafsız işe alım” mesajı:** Geçmiş tıklamalar nesnel uygunluğu değil tarihsel işveren alışkanlıklarını öğrettiği, “tarafsız işe alım” ifadesi ise kanıtlanamadığı için hem mimariden hem arayüz metinlerinden çıkarıldı.
- **Adayın fotoğrafını, yaşını ve okul adını işveren listesinde göstermek:** Dolaylı ayrımcılık (proxy bias) riskini artırdığı için adaylar takma kimlikle (`A-001`) listelendi; okul adı yalnızca MDM standardizasyonu için tutuldu ve skora etkisi sıfır olarak sabitlendi.

## Kullanıcı testinden sonra ne değişti?

Ders dışından iki gerçek katılımcı ile 10’ar dakikalık görev tabanlı kullanıcı testi (`iz-a/kullanici-testi.md`) planlanmıştır. Test tamamlanıp bulgular kaydedildiğinde, prototipte yapılan gerçek arayüz düzeltmeleri ve karşılık gelen commit kayıtları bu bölüme eklenecektir.
