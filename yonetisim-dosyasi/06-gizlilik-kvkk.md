# 6. Gizlilik, güvenlik ve KVKK

## Kişisel ve özel nitelikli veriler

Özel nitelikli veriyi KVKK md. 6'daki sınırlı listeye göre belirledik (sağlık, din, etnik köken, sendika üyeliği, biyometrik veri gibi). Bir verinin ayrımcılık riski taşıması onu özel nitelikli yapmaz; bu iki soruyu ayrı tuttuk.

| Veri | Kişisel mi? | Özel nitelikli mi? | Not |
|---|---|---|---|
| **Ad, e-posta, telefon** | Evet | Hayır | Skora girmez, buluta gitmeden önce maskelenir. |
| **Fotoğraf** | Evet | Hayır (bu kullanımda) | Kimlik doğrulamada kullanılmadığı için biyometrik sayılmaz. Yaş, köken ya da inanç hakkında ipucu verdiği için hiç işlenmez. |
| **Doğum tarihi, medeni durum, askerlik** | Evet | **Hayır** | Listede yoktur. Yaşın ve cinsiyetin dolaylı göstergesi oldukları için skora girmez (B7). |
| **Özgeçmiş serbest metni** | Evet | **Evet, içerebilir** | Asıl risk buradadır: aday sağlık, sendika, din ya da adli sicil bilgisi yazmış olabilir. |
| **Okul ve şirket adları** | Evet | Hayır | Diğer alanlarla birleşince kişiyi belirlenebilir kılar. |
| **Cinsiyet ve yaş grubu** | Evet | **Hayır** | Yalnızca adillik ölçümü için, erişimi kısıtlı ayrı tabloda durur. |
| **Karar, gerekçe, itiraz ve düzeltme kayıtları** | Evet | Hayır, ama gerekçe **içerebilir** | İşveren gerekçeye sağlık ya da üyelik bilgisi yazabilir; E5 bu ifadelerde uyarır. Düzeltmede eski değer de saklanır. |

## Teknik önlemler

**Maskeleme** veriyi gizler. **Takma adlandırma** kimliği ayrı bir anahtara taşır; geri dönülebildiği için veri hâlâ kişiseldir. **Anonimleştirme** geri dönüşü imkânsız kılar ve veriyi KVKK kapsamından çıkarır.

| Veri | Yöntem | Neden bu yöntem? |
|---|---|---|
| Ad, e-posta, telefon, adres | **Maskeleme** (buluta giden metinde) | Özet için gerekmez. Platformdaki kayıt durur, çünkü işveren çağırdığı adaya ulaşabilmelidir. |
| Aday kimliği | **Takma adlandırma** (`aday_id`) | Skor ve karar kaydı kimlik bilmeden çalışır; itiraz ya da silme talebinde kayıt bulunabilir. |
| Cinsiyet ve yaş grubu | **Takma adlandırma ve erişim kısıtı** | Anonimleştirilirse kayıtlar sonuçlarla eşleştirilemez ve adillik ölçülemez. |
| Serbest metindeki özel nitelikli ifadeler | **Ayıklama** | İşlemek için dayanağımız yok (md. 6/3). Yalnızca ayıklanan bilginin türü loglanır. |
| Fotoğraf, doğum tarihi, medeni durum, askerlik | **Hiç almama** | En güvenli veri, toplanmayan veridir. |
| İzleme panelindeki metrikler | **Toplulaştırma** | Panel kişi değil oran gösterir; 20'den küçük grupta oran gizlenir. |

Maskelenmemiş özgeçmiş dosyaları ham katmanda (Bronze) durur. Bu katmanı yalnızca ayrıştırma işi okur; işverenler ve ürün ekibi erişemez.

## Erişim modeli: RBAC temeli, ABAC eki

25 bin işverenin hepsi aynı roldedir; rol tek başına *hangi* adayın görülebileceğini söylemez. Bu yüzden role öznitelik kuralı ekliyoruz.

| Rol | Neye erişir? | Öznitelik kuralı |
|---|---|---|
| İşveren | Maskelenmiş kayıt, skor, özet | Yalnızca kendi ilanına başvuranlar. İletişim bilgisi “görüşmeye çağır” kararından sonra açılır. |
| İnsan Denetimi Sorumlusu | İtiraz dosyası, karar kaydı | Yalnızca atanmış açık itirazlar. Düzeltmeyi yalnızca bu rol onaylar. |
| Risk ve Uyum Sorumlusu | Denetim tablosu, adillik metrikleri | Yalnızca toplu görünüm; tek bir adayın cinsiyetini sorgulayamaz. |
| Veri mühendisliği (emanetçi) | Bronze ve Silver hatları | İşi çalıştırır, içeriği görüntüleyemez. |
| Ürün Müdürü (model sahibi) | Toplu metrikler, model kaydı | Tek tek aday kaydına erişemez. |
| Aday | Kendi verisi, kararı ve itirazı | `aday_id` eşleşmesi |

Her erişim loglanır; denetim tablosu sorguları Risk ve Uyum'un aylık raporunda yer alır.

## Hukuki dayanak, aydınlatma ve aktarım

- **Başvurunun iletilmesi:** Üyelik sözleşmesinin ifası (md. 5/2-c).
- **Skor ve özet:** Meşru menfaat (md. 5/2-f) ve yazılı denge testi. Test ancak otomatik eleme yoksa, itiraz yolu açıksa ve kararı insan veriyorsa geçer.
- **Adillik ölçümü:** Meşru menfaat. Amaç adayın lehinedir: ayrımcılığı ölçmek. Güvencesi ayrı tablo, kısıtlı erişim ve toplu çıktıdır.
- **Özel nitelikli veri:** Dayanağımız yok, bu yüzden işlemiyoruz.
- **Yurt dışına aktarım (md. 9):** Buluta yalnızca maskelenmiş metin gider. Sağlayıcı bu metni saklamaz ve eğitimde kullanmaz; bu, sözleşmeye yazılır. Aktarım yeterlilik kararı, standart sözleşme ya da taahhütnameye dayanır. Bu şartlar sağlanamazsa Türkiye'de barındırılan bir model kullanılır ya da özet açılmaz.
- **Aydınlatma (md. 10):** E2'de önce kısa özet, sonra ayrıntılı metin gösterilir. “Okudum” kutusu bilgilendirme teyididir, **açık rıza değildir**.
- **Saklama:** Karar, gerekçe, itiraz ve düzeltme kayıtları **24 ay** saklanır. Özgeçmiş, aday profilini silince silinir. Silme, eski sürümleri ve denetim tablosunu da kapsar.

## Neyi yapmayacağız ve neden?

- **Açık rızayı başvurunun şartı yapmayacağız.** Vermek zorunda kalınan rıza özgür iradeye dayanmaz.
- **Takma adlı veriye “anonim” demeyeceğiz.** Geri dönülebilir ve KVKK yükümlülükleri sürer.
- **İletişim bilgisini baştan açmayacağız.** Karar, kimlikten bağımsız bilgiyle verilmelidir.
- **Dayanağı olmayan veriyi “belki lazım olur” diye saklamayacağız.**

## Varsayımlarımız

- Bulut sağlayıcısının sunucuları yurt dışındadır; vaka metni konumu belirtmiyor.
- Maskeleme aracı Türkçe metinde yeterli başarımı sağlar. Ölçülen başarım eşiğin altına düşerse özet durdurulur (B3).
- Adayların üyelikte gördüğü aydınlatma metni yapay zeka ile sıralama ve özetlemeyi kapsamıyor; bu yüzden yenilenir.
- Cinsiyet ve yaş grubu isteğe bağlı beyandan gelir; beyan etmeyenler “beyan yok” grubunda izlenir.
- 24 aylık saklama süresi grubumuzun kararıdır; Hukuk birimi değiştirebilir.
