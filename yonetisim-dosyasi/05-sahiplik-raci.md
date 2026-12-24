# 5. Sahiplik ve RACI

## Roller

| Rol | İşKöprüsü'nde kim? | Neye karar verir? |
|---|---|---|
| **Veri sahibi** | İşe Alım Ürün Direktörü | Aday verisinin hangi amaçla kullanılacağına, kalite eşiklerine ve kimin erişeceğine |
| **Veri gözetmeni** | Aday Verisi Gözetmeni | Tanımların ve kalite kurallarının günlük uygulamasına; eşleşmeyen okul ve aday kayıtlarına |
| **Veri emanetçisi** | Veri Platformu Mühendisliği Lideri | Verinin nasıl saklanacağına ve korunacağına; hangi amaçla kullanılacağına değil |
| **Model sahibi** | Ürün Müdürü | Skor kuralına, özet özelliğine ve sürümlere; sistemin çıktısından hesap verir |
| **Risk ve Uyum Sorumlusu** | Ürün ekibinden bağımsız, doğrudan üst yönetime bağlı | Adillik eşiklerine ve sıralamanın durdurulmasına |
| **İnsan Denetimi Sorumlusu** | İtirazları inceleyen, ilk kararda yer almamış uzman | İtiraz edilen başvurunun yeni kararına |
| **Hukuk birimi** | Hukuk ve KVKK'dan sorumlu ekip | Karar vermez; hukuki dayanağın yeterli olup olmadığına görüş bildirir |

Veri bilimciler model sahibinin ekibindedir: skor kuralını yazar ve test ederler, ama sonucundan hesap vermezler. **İşveren** matriste yer almaz, çünkü İşKöprüsü'nün iç rolü değildir. Başvuru hakkındaki ilk kararı ve gerekçesini o yazar (E5).

## RACI matrisi

R = işi yapan, A = hesap veren, C = görüşü alınan, I = bilgilendirilen. **C\*** = görüşü ön koşul olan: olumlu görüşü yazılı olarak alınmadan iş ilerlemez.

| Faaliyet | Veri sahibi | Gözetmen | Emanetçi | Model sahibi | Risk ve Uyum | Hukuk | İnsan Denetimi |
|---|---|---|---|---|---|---|---|
| **Skor ağırlığını değiştirme** | C | I | I | A/R | C\* | - | C |
| **Adillik eşiğini değiştirme** | I | - | - | R | A | C | I |
| **Veri kalitesi eşiğini değiştirme** | A | R | R | C | C | - | - |
| **Modeli canlıya alma** | I | C | R | A | C\* | C\* | I |
| **Yanlılık nedeniyle durdurma ve yeniden açma** | I | I | R | R | A | I | I |
| **Aday itirazını yanıtlama** | - | C | - | A | I | C | R |
| **Yeniden eğitim ya da model değiştirme** | C | C | R | A/R | C\* | C | I |
| **Yeni veri kaynağı ekleme** | A | R | R | C | C\* | C\* | - |
| **Erişim talebini onaylama** | A | C | R | - | I | C | - |

Tartışmaya en açık dört kararımızın gerekçesi:

- **Skor ağırlığı ile adillik eşiği ayrı satırlardadır.** Ağırlığı değiştiren kişi, o değişikliğin adil olup olmadığını ölçen eşiği de değiştirebilseydi, testi geçmek için eşiği gevşetebilirdi.
- **Durdurmada hesap veren Risk ve Uyum'dur.** Ürün Müdürü'nün üç aylık takvim hedefi vardır. Teknik kapatmayı emanetçi, kök nedenin düzeltilmesini model sahibinin ekibi yapar. Durdurmak için kimsenin görüşü beklenmez.
- **İtirazda inceleyen ile hesap veren ayrıdır.** İnsan Denetimi Sorumlusu yeni kararı verir. Ürün Müdürü yanıtın 5 iş günü içinde çıkmasından ve tekrarlayan hataların giderilmesinden hesap verir. Tek tek aday kayıtlarını göremediği için (B6) karara karışamaz.
- **Denetim tablosuna erişimi de veri sahibi onaylar.** Tabloyu kullanan Risk ve Uyum kendi erişimini kendisi onaylayamaz; veri sahibi ise erişimi onaylar ama tablonun içeriğini göremez.

## Öngörülen çatışmalar ve çözüm yolu

| Çatışma | Kim ne istiyor? | Nasıl çözülür? |
|---|---|---|
| **Takvim ve adillik testi** | Ürün Müdürü üç ayda canlıya geçmek istiyor. Risk ve Uyum önce adillik testini bekliyor. | Test geçilmeden canlıya alınmaz. Takvim sıkışırsa testin kapsamı değil, ürünün kapsamı daralır: yalnızca testi geçen ilanlarla başlanır. |
| **Çok veri ve doğru veri** | Veri bilimci geçmiş tıklamaları, bazı işverenler kendi verilerini eklemek istiyor. Veri sahibi de bu işverenlere satış yapıyor. | Veri sahibi hesap verir, ama tek başına “evet” diyemez: Hukuk'un ve Risk ve Uyum'un olumlu görüşü ön koşuldur. İlk sürümde ikisi de eklenmez (B2). |
| **Satış ve durdurma** | Özellik ücretli pakette satılıyor; durdurmak gelir kaybettirir. | Durdurma hemen uygulanır, karşı görüş sonra dinlenir. Görüşme sürerken sıralama kapalı kalır ve işveren başvuruları elle inceler. |
| **İşveren ve aday** | İşveren kararının değişmesini istemeyebilir, aday yeniden inceleme istiyor. | İtirazı ilk kararı veren kişi incelemez. Yeni karar eskisini silmez; ikisi de rol ve gerekçesiyle kayıtta kalır (E5, E6). |

**Uzlaşma olmazsa** konu şu sırayla ilerler: (1) Gözetmen sorunu ve iki görüşü yazıya döker. (2) İlgili sahipler 2 iş günü içinde uzlaşmaya çalışır. (3) Veri Yönetişim Kurulu karar verir ve karar kayda geçer. (4) Üst yönetime yalnızca bütçe ya da strateji gerektiren konular gider.

## Neyi yapmayacağız ve neden?

- **Bir satıra iki hesap veren yazmayacağız.** İki kişi hesap veriyorsa, sorun çıktığında ikisi de diğerini gösterebilir.
- **Durdurma yetkisini Ürün Müdürü'ne vermeyeceğiz.** Durdurmanın bedelini kendi hedefiyle ödeyecek kişi, kararı geciktirme eğiliminde olur.
- **“Algoritma öyle hesapladı” yanıtını kabul etmeyeceğiz.** Skor kuralından model sahibi, başvuru kararından onu veren insan hesap verir.
- **Her işi Risk ve Uyum'a onaylatmayacağız.** Ön koşulu yalnızca adayların sırasını ya da verisini etkileyen dört faaliyete koyduk; her satıra koysaydık darboğaz oluşurdu.

## Varsayımlarımız

- Vaka metni yalnızca Ürün Müdürü'nü, veri bilimciyi ve Hukuk birimini anıyor. Diğer rolleri biz tanımladık; küçük bir ekipte bir kişi birden fazla rol üstlenebilir. Risk ve Uyum ile Ürün Müdürü rolleri birleştirilemez.
- İnsan Denetimi Sorumlusu İşKöprüsü'nde çalışır. İşverenler, itiraz edilen başvurunun bu rol tarafından yeniden karara bağlanmasını paket sözleşmesinde kabul eder.
- Veri Yönetişim Kurulu veri sahibi, model sahibi, Risk ve Uyum ile Hukuk'tan oluşur; başkanı ürün ekibinden seçilmez. Kurul ve 2 iş günlük uzlaşma süresi bizim önerimizdir.
- Maskeleme sızıntısı gibi güvenlik olaylarındaki roller Bölüm 8'deki olay planında tanımlıdır.
