# 7. Eğitim verisi, etiketleme ve yanlılık

## Etiket tanımı ve taşıyabileceği hatalar

İlk sürümde eğitilmiş bir model yok: skor, ağırlıkları insanın belirlediği sabit bir kuraldır (beceri %60, deneyim %25, dil %15). Bu, etiket sorusunu ortadan kaldırmaz, yalnızca yerini değiştirir. **Sabit kuralda etiket, ağırlıkları seçen kişinin "iyi aday" tanımıdır** ve yazılı değilse kimse onu sorgulayamaz. Bu yüzden ağırlıklar model kartına yazılır (B8), ilan bazında değiştirilemez ve Risk ve Uyum'un yazılı olumlu görüşü olmadan değiştirilemez (B5).

Veri bilimcinin önerdiği etiket — altı yıllık "mülakata çağır / ele" tıklamaları — **reddedildi.** Gerekçeleri:

| Etiket adayı | Ne ölçer? | Neden kullanmıyoruz? |
|---|---|---|
| **İşveren tıklaması (mülakata çağır / ele)** | İşverenin geçmiş tercihini | Uygunluğu değil alışkanlığı öğretir. "Ele" tıklamasının nedeni kontenjanın dolması, ilanın kapanması ya da adayın adının listede aşağıda kalması olabilir; etiket bu nedenleri ayırt edemez. Milyonlarca kayıt bu hatayı düzeltmez, istikrarlı hâle getirir. |
| İşe alınma | İşverenin nihai kararını | Tıklamanın tüm sorunlarını taşır, üstüne örneklem çok küçülür: başvuranların binde biri. |
| İşte altı ay kalma | Uyumu ve kalıcılığı | İşe alınmayan adayda hiç gözlenemez; yalnızca seçilmişler üzerinden öğrenilir (seçim yanlılığı). |
| **Bağımsız değerlendirme kurulunun uygunluk kararı** | İlanın niteliklerini karşılayıp karşılamadığını | **Seçtiğimiz referans.** Pahalı ve küçüktür, bu yüzden eğitim etiketi olarak değil, sistemin başarımını ve adilliğini ölçtüğümüz **doğruluk referansı** olarak kullanılır (prototipte `denetim.kurulUygun`). |

**Bu referansın kendi hataları:** Kurul da insandır; aynı özgeçmişi okuyan iki değerlendirici farklı karar verebilir. Bu yüzden her özgeçmiş iki değerlendiriciye gider, anlaşmazlık üçüncü kişiye taşınır ve değerlendiriciler adayın adını, fotoğrafını, okulunu görmez. Kurulun kararı da ölçülür: değerlendiriciler arası uyum düşerse metrik değil, önce kurul sorgulanır.

**Geri besleme döngüsü.** Sıralama, gelecekte hangi adayın görüleceğini belirler; görülmeyen aday "başarılı aday" verisinde hiç yer almaz (H9 s5). Bu yüzden ileride eğitilmiş bir modele geçilirse eğitim verisi yalnızca sistemin kendi ürettiği sıralamalardan beslenemez; kurul örneklemi bu döngüyü kıran bağımsız kaynaktır. Günlük kullanımda da **ikinci bakış** uygulanır: ilk 50'nin dışından kurayla seçilen 3 aday, skorları gösterilmeden incelenir (E3). Kura her uygun adayı yakalamaz; amaç garanti değil, düzenli kontroldür.

## Eksik ya da fazla temsil edilen gruplar

Dört milyon özgeçmiş "herkes" demek değildir. Aşağıdakiler, veri kalitesi testlerinin hepsinden geçtiği hâlde kimin eksik olduğunu gösteren farklardır (H3 s12 mantığı).

| Grup | Durum | Sonucu |
|---|---|---|
| **Taranmış PDF ya da eski Word özgeçmiş verenler** | Ayrıştırma başarısı düşük; beceri ve deneyim alanı boş kalır | Eksik alan yaş ve dijital okuryazarlıkla ilişkilidir; ayrıştırılamayan özgeçmiş sessizce düşük skor alırsa hata adaya fatura edilir |
| **Deneyim alanı boş olan adaylar** | Prototipte `deneyimYil: null` | Boşluğu sıfır saymıyoruz (B3). Ama bilinen alanlardan hesaplanan skor, eksik veriyi bazen avantaja çeviriyor: A-003 deneyimi bilinmeden ilk sırada. Bu da bir temsil sorunudur ve E3'te belirsizlik etiketiyle gösterilir |
| **Kariyer boşluğu olanlar** | Doğum izni, bakım yükümlülüğü, hastalık, askerlik | Deneyim süresi kesintiye uğrar; süreyi tek sayı olarak ölçen her kural bu grubu cezalandırır |
| **Platforma hiç giremeyenler** | Veride yok | En görünmez grup. Ölçemediğimiz için bu bölümde yalnızca sınır olarak yazıyoruz: sistem "iş arayanları" değil, "bu platformu kullanabilenleri" temsil eder |
| **Büyük şehir ve bilinen şirket geçmişi olanlar** | Fazla temsil | MDM eşleşmesi onların kayıtlarında daha başarılı; eşleşmeyen okul ve şirketler boş kalır |

Boş alanları olan kayıtları **silmiyoruz**: boşluk rastgele olmadığı için silmek bir grubu silmek olur. Eksiklik modellenir, gösterilir ve ölçülür.

## Dolaylı değişkenler

Cinsiyet kolonunu silmek yanlılığı silmez, yalnızca görünmez kılar (H9 s3). Aşağıdaki alanların hiçbiri skora girmez; girmemelerinin nedeni burada yazılıdır.

| Değişken | Neyi taşıyabilir? | Kararımız |
|---|---|---|
| **Askerlik durumu** | Cinsiyet | Skora girmez, özete girmez, ayrıştırmada atılır. Türkiye'de neredeyse birebir cinsiyete karşılık gelir |
| **Doğum tarihi, mezuniyet yılı** | Yaş | Skora girmez. Doğum tarihi silinse bile mezuniyet yılından yaş yeniden hesaplanabilir; bu yüzden ikisi de alınmaz |
| **Okul adı** | Gelir düzeyi, çevre, bazen cinsiyet ("kız lisesi") | Yalnızca MDM eşleştirmesinde kullanılır, puana dönüşmez (B2) |
| **Kariyer boşluğu** | Cinsiyet, sağlık | Boşluk ayrı bir ceza değildir; yalnızca toplam deneyim süresi sayılır, aradaki kesinti skora yansımaz |
| **Özgeçmiş formatı ve kaynağı** (taranmış PDF, eski Word, platform formu) | Yaş, dijital erişim | Skora girmez; yalnızca kalite metriği olarak izlenir. Ayrıştırma başarısı formata göre ölçülür |
| **Fotoğraf** | Irk, etnik köken, yaş, cinsiyet, inanç | Hiç işlenmez (B6) |
| **İlan metnindeki ifadeler** ("genç ve dinamik", "35 yaşını aşmamış", "bayan", "prezentabl", "askerliğini tamamlamış") | Yaş, cinsiyet, dış görünüş | Ölçüte çevrilmez. İlan taranır, işverene uyarı gösterilir (E3); ifade kaldırılmazsa ilan yapay zeka desteği olmadan yayımlanır |
| **Karar gerekçesindeki ifadeler** ("genç", "evli") | Yaş, cinsiyet, aile durumu | Yanlılık yalnızca skordan değil, kararı yazan insandan da gelir. E5 uyarır ve uyarıyı kayda geçirir; kelime aradığı için dolaylı ifadeleri kaçırabilir |
| **Platform davranışı** (giriş sıklığı, başvuru hızı) | Cihaz, internet erişimi, gelir | Hiç toplanmaz (B2) |

**Bir kelimenin bedeli:** ILN-01 ilanındaki "genç" ifadesi ölçüt olsaydı 35 yaş ve üstü 27 aday hiç görülmeyecekti; kurul bu kişilerin 15'ini uygun bulmuştu (E7, sentetik veri, "genç" 35 yaş altı varsayıldı).

**Paradoks:** Yanlılığı ölçmek için sildiğimiz bilgiye ihtiyacımız var. Çözüm, cinsiyet ve yaş grubunu skor motorunun okuyamadığı, erişimi kısıtlı ayrı bir denetim tablosunda tutmaktır (B6). AB Yapay Zeka Yasası md. 10/5 yüksek riskli sistemlerde bu amaçla veri işlenmesine sıkı güvencelerle izin verir.

## İzlenecek adillik metriği ve nedeni

İki metriği birlikte izliyoruz; biri sonucu, diğeri fırsatı ölçer (H9 s13, işe alım ön elemesi satırı).

| Metrik | Nasıl hesaplanır? | Eşik | Neden bu metrik? |
|---|---|---|---|
| **Ayrımcı etki oranı** | İlk 50 listesine girme oranı (grup) ÷ en yüksek orana sahip grubun oranı | **≥ 0,80** | İlk listeye girmek adayın gördüğü somut sonuçtur. Dört beşte bir kuralı, hukuki hüküm değil ama incelemeyi başlatan yaygın alarmdır |
| **Eşit fırsat farkı** | Kurulun uygun bulduğu adaylar içinde ilk listeye girenlerin oranı; gruplar arası fark | **≤ 0,10** | Asıl zarar, **işi yapabilecek** adayın görünmemesidir (haksız ret). Yalnızca sonuç eşitliğine bakmak, nitelikli adayların sistematik olarak kaçırıldığını gizler |

**Neden tek metrik değil?** Temel oranlar gruplar arasında farklıysa eşit sonuç ile eşit fırsatı aynı anda sağlamak matematiksel olarak mümkün değildir (H9 s12). Bu bir ödünleşmedir ve biz şöyle seçtik: ayrımcı etki oranı **alarm**, eşit fırsat farkı **karar** ölçütüdür. Ayrımcı etki 0,80'in altına düşerse inceleme başlar; eşit fırsat farkı 0,10'u aşarsa yapay zeka sıralaması durdurulur (A: Risk ve Uyum, B5 ve B8).

**Kırılımlar:** Cinsiyet ve yaş grubu ayrı ayrı ölçülür. Grup büyüklüğü 20'nin altındaysa oran gösterilmez, çünkü küçük grupta tek bir adayın yer değiştirmesi oranı uçurur ve toplu sayı bile kişiyi ele verebilir. İlan düzeyinde raporlama için en az 30 başvuru şartı B8'de tanımlıdır.

**Ölçüm sıklığı:** İlk üç ay haftalık, sonra aylık (B8). Yanlılık testi bir kez geçilen sınav değil, her sürümde ve düzenli aralıklarla tekrarlanan bir denetimdir (H9 s15).

## Neyi yapmayacağız ve neden?

- **Hassas özellikleri silip "artık tarafsız" demeyeceğiz.** Körlük adalet getirmez; cinsiyeti silen işe alım modeli de kadınları daha az seçmeye devam etmişti. Ölçmediğimiz yanlılığı yönetemeyiz.
- **Gruba özel eşik uygulamayacağız.** Teknik olarak farkı en hızlı kapatan yöntem budur, ama belirli bir gruba farklı eşik uygulamak Türkiye'de ve AB'de hukuken tartışmalıdır. Farkı eşikle gizlemek yerine kaynağında arıyoruz: ilan metni, ayrıştırma hatası, kural ağırlığı.
- **Tıklama geçmişini "veri çok" diye etiket yapmayacağız.** Yanlış şeyi ölçen bir etiket, örneklem büyüdükçe daha güvenilir görünür ama daha doğru olmaz.
- **Adillik testini canlıya almadan önce bir kez yapıp bitmiş saymayacağız.** Veri de ilanlar da değişir; tek seferlik test, geçtiği gün doğrudur.
- **Ürünü "tarafsız işe alım" diye pazarlamayacağız.** Ölçtüğümüz şey farkın eşiğin altında kalmasıdır, tarafsızlık değil. Kanıtlayamadığımız iddiayı yazmayız.

## Varsayımlarımız

- Bağımsız değerlendirme kurulunun, yılda birkaç kez seçilen bir örneklem üzerinde (ilan başına yaklaşık 100 başvuru) uygunluk kararı verdiğini varsaydık; vaka metninde böyle bir kurul yok, bütçesi ürün ekibinden ayrılmalıdır. Bu referans olmadan eşit fırsat farkı hesaplanamaz.
- Cinsiyet ve yaş grubu bilgisinin adayın isteğe bağlı beyanından geldiğini, beyan etmeyenlerin "beyan yok" grubunda ayrıca izlendiğini varsaydık. Beyan oranı düşerse ölçüm temsil gücünü kaybeder; bu durum izleme panelinde ayrı bir gösterge olarak takip edilir.
- 0,80 ve 0,10 eşikleri sırasıyla dört beşte bir kuralından ve grup farkı için seçtiğimiz kabul sınırından gelir; ikisi de hukuki zorunluluk değil, grubumuzun kararıdır ve Risk ve Uyum ilk üç ayın verisine bakarak sıkılaştırabilir.
- Cinsiyeti iki kategoride (K/E) ölçüyoruz, çünkü sentetik veri böyle üretildi. Gerçek üründe beyan alanı bunu zorunlu kılmamalı; "belirtmek istemiyorum" seçeneği ayrı bir grup olarak izlenmelidir.
- Etnik köken, din ve engellilik gibi özel nitelikli veriler hiç toplanmadığı için bu eksenlerde adillik ölçümü yapılamaz. Bunu bir sınır olarak kabul ediyoruz: ölçemediğimiz ekseni "sorun yok" diye raporlamıyoruz.
