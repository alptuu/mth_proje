# 6. Gizlilik, güvenlik ve KVKK

## Kişisel ve özel nitelikli veriler

Özel nitelikli veriyi belirlerken KVKK md. 6'daki sınırlı listeyi esas aldık: ırk ve etnik köken, siyasi düşünce, felsefi inanç, din, mezhep ve diğer inançlar, kılık kıyafet, dernek, vakıf ya da sendika üyeliği, sağlık, cinsel hayat, ceza mahkûmiyeti ve güvenlik tedbirleri, biyometrik ve genetik veriler. Bir verinin ayrımcılık riski taşıması onu özel nitelikli yapmaz; bu iki soruyu ayrı tuttuk.

| Veri | Kişisel mi? | Özel nitelikli mi (md. 6)? | Not |
|---|---|---|---|
| **Ad, soyad, e-posta, telefon** | Evet | Hayır | Kimliği doğrudan belirler. Skora girmez; bulut dil modeline gitmeden önce maskelenir. |
| **Fotoğraf** | Evet | Hayır (bu kullanımda) | Kimlik doğrulama amacıyla işlenmediği için biyometrik veri sayılmaz. Ama ırk, etnik köken, yaş, cinsiyet ve kimi inanç göstergeleri çıkarılabilir; bu yüzden hiç işlenmez, ayrıştırma sırasında atılır. |
| **Doğum tarihi, medeni durum, askerlik durumu** | Evet | **Hayır** | md. 6 listesinde yer almaz. Yine de skora girmez: askerlik cinsiyetin, doğum tarihi yaşın dolaylı göstergesidir (B7). |
| **Özgeçmiş serbest metni** | Evet | **Evet, içerebilir** | Asıl risk burada. Aday kendi yazdığı metinde sağlık durumu ve engellilik, sendika ya da dernek üyeliği, din, siyasi düşünce veya adli sicil bilgisi verebilir. Hiçbiri sorulmaz, ama gelebilir. |
| **Okul ve şirket adları** | Evet | Hayır | Tek başına kimlik vermez; birkaç alanla birleşince adayı belirlenebilir kılar. Gelir düzeyi ve çevre bilgisi taşıyabildiği için skora girmez (B2). |
| **Cinsiyet ve yaş grubu (denetim tablosu)** | Evet | **Hayır** | Cinsiyet md. 6 listesinde değildir; cinsel hayat verisiyle karıştırılmamalıdır. Yalnızca adillik ölçümü için, erişimi kısıtlı ayrı tabloda tutulur (B7, E7). |
| **Karar, gerekçe, itiraz ve düzeltme kayıtları** | Evet | Hayır, ama gerekçe **içerebilir** | Adayla ilişkilendirilebilir ve değiştirilemez biçimde saklanır (B8). Düzeltmede eski değer de durur. Gerekçe serbest metin olduğu için işveren sağlık ya da üyelik bilgisi yazabilir; E5 bu ifadelerde uyarır. |

Platform davranış verisi (giriş sıklığı, başvuru hızı) kişisel veridir, ama B2'de hiç kullanılmamaya karar verildiği için bu bölümün kapsamı dışındadır: işlenmeyen veri için önlem tasarlanmaz.

## Teknik önlemler

Üç yöntemi birbirinin yerine kullanmıyoruz. **Maskeleme** veriyi görünmez kılar, kayıt yerinde durur. **Takma adlandırma** kimliği ayrı bir anahtara taşır; geri dönülebilir olduğu için veri hâlâ kişisel veridir. **Anonimleştirme** geri dönüşü imkânsız kılar; ancak o zaman KVKK kapsamı dışına çıkar.

| Veri | Yöntem | Neden bu yöntem? |
|---|---|---|
| Ad, soyad, e-posta, telefon, adres | **Maskeleme** (bulut dil modeline giden metinde) | Özet üretmek için bu alanlara gerek yok. Maskeleme başarısız olursa özet üretilmez; skor ondan bağımsız çalışır (B2). Platformda kayıt kendi yerinde durmaya devam eder, çünkü işveren çağırdığı adaya ulaşabilmelidir. |
| Aday kimliği (işlem ve kayıt katmanlarında) | **Takma adlandırma** (`aday_id`) | Skor motoru, karar kaydı ve soyağacı kimlik bilmeden çalışabilir. Geri dönülebilir olması gerekir: aday itiraz ettiğinde ya da silme istediğinde kaydı bulmalıyız. |
| Cinsiyet ve yaş grubu | **Takma adlandırma + erişim kısıtı** | Yanlılığı ölçmek için bu veriye ihtiyacımız var (H9 s7 paradoksu). Anonimleştirilirse gruplara göre ölçüm yapılamaz; o yüzden ayrı tabloda, `aday_id` üzerinden, yalnızca Risk ve Uyum rolüne açık tutulur. |
| Özgeçmiş serbest metnindeki özel nitelikli ifadeler | **Ayıklama (silme)** | Maskelemek yetmez: sağlık ya da üyelik bilgisi için hukuki dayanağımız yok (md. 6/3). Silver katmanına geçerken ayıklanır, ayıklanan bölümün yalnızca türü loglanır, içeriği değil. |
| Fotoğraf, doğum tarihi, medeni durum, askerlik | **Hiç almama (veri minimizasyonu)** | En güvenli veri, toplanmayan veridir. Ayrıştırmada atılır, Silver'a hiç geçmez. |
| İzleme panelindeki metrikler (E7) | **Anonimleştirme (toplulaştırma)** | Panel grup oranlarını gösterir, kişi göstermez. Grup boyu 20'nin altındaysa oran gizlenir; küçük gruplarda toplu sayı bile kişiyi ele verebilir. |

**Ham katman (Bronze) ayrıca korunur:** Özgeçmiş dosyalarının aslı burada durur ve maskelenmemiştir. Bu katmana hiçbir işveren, hiçbir ürün ekibi üyesi erişemez; yalnızca ayrıştırma işi okuma yetkisiyle girer, erişimler loglanır.

## Erişim modeli: RBAC temeli, ABAC eki

Yalnızca RBAC yetmiyor. 25 bin işveren var ve her biri "işveren" rolünde; rol tek başına *hangi* adayı görebileceğini söylemez. Bu yüzden **rol tabanlı erişimi öznitelik kurallarıyla sınırlandırıyoruz.**

| Rol | Neye erişir? | Öznitelik kuralı (ABAC) |
|---|---|---|
| İşveren / İK kullanıcısı | Maskelenmiş aday kaydı, skor, faktör kırılımı, özet | Yalnızca kendi şirketinin açtığı ilana başvurmuş adaylar. İletişim bilgisi, ancak "görüşmeye çağır" kararı verildikten sonra açılır. |
| İnsan Denetimi Sorumlusu | İtiraz dosyası, karar kaydı, adayın kendi verisi; düzeltmeyi yalnızca bu rol onaylar | Yalnızca kendisine atanmış açık itirazlar, itiraz kapandıktan sonra erişim düşer. |
| Risk ve Uyum Sorumlusu | Denetim tablosu (cinsiyet, yaş grubu), adillik metrikleri | Yalnızca toplulaştırılmış görünüm; tek bir adayın cinsiyetini sorgulayamaz. |
| Veri Mühendisliği (emanetçi) | Bronze ve Silver katmanı, hatlar | Üretim verisinde okuma; içeriği ekranda görüntüleme yetkisi yok, iş çalıştırma yetkisi var. |
| Ürün Müdürü (model sahibi) | Toplu metrikler, model kaydı, karar istatistikleri | Tek tek aday kaydına erişimi yok. |
| Aday | Kendi verisi, kendi kararı, kendi itirazı | `aday_id` eşleşmesi. |

Her erişim kaydedilir; denetim tablosuna yapılan her sorgu ayrıca Risk ve Uyum'un aylık raporunda görünür.

## Hukuki dayanak, aydınlatma ve bulut API'sine aktarım

**Hukuki dayanak.** Adayın başvurusunun işverene iletilmesi ve inceleme sırasının düzenlenmesi, adayın platformla kurduğu üyelik ilişkisinin ifası için gereklidir (KVKK md. 5/2-c). Skorlama ve özetleme bunun ötesine geçen bir işleme olduğundan, bu iki işlem için **meşru menfaat** (md. 5/2-f) dayanağına ve yazılı bir denge testine bağlanır: işverenin binlerce başvuruyu okuyamaması gerçek bir menfaattir, ama adayın görünürlüğünü kaybetmemesi için otomatik eleme yapılmaması, itiraz yolunun açık olması ve kararın insanda kalması şarttır (B1). Denge testi bu güvenceler olmadan geçmez.

**Özel nitelikli veride dayanağımız yok, bu yüzden işlemiyoruz.** md. 6/3 açık rıza ya da sayılı istisnalar arar; ön eleme bu istisnalara girmez. Açık rıza almayı da seçmiyoruz: rıza hizmetin şartı hâline gelirse özgür iradeye dayanmaz. Çözüm izin almak değil, veriyi hiç tutmamaktır.

**Adillik ölçümü için cinsiyet ve yaş.** Bunlar özel nitelikli değildir; dayanak meşru menfaattir ve amacı adayın lehinedir: ayrımcılığı ölçmek. AB Yapay Zeka Yasası md. 10/5 de yüksek riskli sistemlerde yanlılık tespiti için sıkı güvencelerle veri işlenmesine izin verir. Güvencemiz: ayrı tablo, kısıtlı erişim, skor motoruna kapalı, yalnızca toplulaştırılmış çıktı.

**Yurt dışına aktarım (md. 9).** Özet üreten dil modeli bir bulut sağlayıcısının API'sidir ve sunucusu yurt dışındaysa aktarım rejimi devreye girer. Üç şartımız var: (1) API'ye yalnızca maskelenmiş metin gider, (2) sağlayıcı KVKK anlamında **veri işleyendir**, giden veriyi kendi model eğitiminde kullanmayacağı ve saklamayacağı sözleşmeye yazılır, (3) aktarım Kurul'un yeterlilik kararı, standart sözleşme ya da taahhütname yollarından birine dayanır. Üçü de sağlanamazsa Türkiye bölgesinde barındırılan bir model kullanılır ya da özet özelliği açılmaz.

**Aydınlatma (md. 10).** Başvuru ekranında (E2) katmanlı aydınlatma yapılır: önce kısa ve sade bir özet (hangi veri, hangi amaç, ne kadar süre, kime aktarılıyor, hangi haklar), ardından ayrıntılı metne bağlantı. "Okudum" kutusu bir bilgilendirme teyididir, **açık rıza değildir**; ikisi aynı kutuda toplanmaz. Aday ayrıca sıralamanın yapay zeka desteğiyle oluştuğunu ve kararı bir insanın verdiğini aynı ekranda görür (AI Act md. 50).

**Saklama.** Karar, gerekçe, itiraz ve düzeltme kayıtları, itiraz hakkının kullanılabilmesi ve denetim için **24 ay** saklanır (AI Act md. 26 en az 6 ay ister; itiraz ve uyuşmazlık süreleri için bunu uzun tuttuk). Ham özgeçmiş dosyası aday profilini sildiğinde silinir. Lakehouse sürümlü olduğu için silme işi yalnızca güncel tabloyu değil, eski sürümleri ve denetim tablosundaki satırı da kapsar (B2'de bedeli yazıldı); silme talebi kapandığında hangi katmanlardan silindiği kayda geçer.

## Neyi yapmayacağız ve neden?

- **Açık rızayı hizmetin şartı yapmayacağız.** Başvurabilmek için rıza vermek zorunda kalan adayın rızası özgür değildir; bu yüzden işlemelerimizi rızaya değil, sözleşme ve meşru menfaate dayandırıyoruz.
- **Takma adlı veriye "anonim" demeyeceğiz.** `aday_id` ile tutulan veri geri dönülebilir, dolayısıyla hâlâ kişisel veridir ve tüm KVKK yükümlülükleri geçerlidir. Bu ikisinin karıştırılması, veriyi korumasız bırakan en sık hatadır.
- **İşverene maskesiz iletişim bilgisini baştan vermeyeceğiz.** Sıralamayı incelemek için ada ve telefona gerek yok; bunlar ancak "görüşmeye çağır" kararından sonra açılır. Böylece karar, kimlikten bağımsız bilgiyle verilir.
- **Özel nitelikli ifadeleri "belki sonra lazım olur" diye saklamayacağız.** Dayanağı olmayan veri, ileride bir amaç bulunursa da hukuka uygun hâle gelmez.
- **Erişim loglarını kapatmayacağız, performans gerekçesiyle bile.** Kim neye baktığını gösteremeyen bir sistem, ihlali de gösteremez.

## Varsayımlarımız

- Bulut dil modeli sağlayıcısının sunucularının yurt dışında olduğunu varsaydık; vaka metni konumu belirtmiyor. Türkiye'de barındırılan bir sağlayıcı seçilirse md. 9 şartları düşer, maskeleme yükümlülüğü düşmez.
- Maskeleme aracının (örneğin Presidio benzeri bir bileşen) Türkçe metinde ad, telefon ve adres için yeterli başarımı sağladığını, başarımın ölçülüp izlendiğini (E7) varsaydık. Ölçülen başarım kabul eşiğinin altına düşerse özet özelliği durdurulur.
- Adayın platforma üyelik sırasında bir aydınlatma metni onayladığını, ancak bu metnin yapay zeka destekli sıralama ve özetleme amacını kapsamadığını varsaydık; amaç yeni olduğu için aydınlatma yenilenir.
- Denetim tablosundaki cinsiyet ve yaş grubu bilgisinin adayın isteğe bağlı beyanından geldiğini, beyan etmeyen adayın ölçümden çıkarılmayıp "beyan yok" grubunda izlendiğini varsaydık.
- 24 aylık saklama süresi grubumuzun kararıdır; vaka metninde süre verilmemiştir. Hukuk müşavirliği uyuşmazlık zamanaşımına göre bu süreyi uzatabilir.
