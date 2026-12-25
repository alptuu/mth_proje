# 7. Eğitim verisi, etiketleme ve yanlılık

## Etiket tanımı ve taşıyabileceği hatalar

İlk sürümde eğitilmiş model yok; skor, ağırlıklarını insanın belirlediği sabit bir kuraldır. Bu, etiket sorusunu ortadan kaldırmaz: **sabit kuralda etiket, ağırlıkları seçen kişinin “iyi aday” tanımıdır.** Bu yüzden ağırlıklar model kartında yazılıdır (B8), ilana göre değişmez ve Risk ve Uyum'un yazılı olumlu görüşü olmadan değiştirilemez (B5).

| Etiket adayı | Ne ölçer? | Kararımız |
|---|---|---|
| **İşveren tıklaması** (mülakata çağır / ele) | İşverenin geçmiş tercihini | **Reddedildi.** “Ele” tıklamasının nedeni kontenjanın dolması ya da adayın listede aşağıda kalması olabilir. Milyonlarca kayıt bu hatayı düzeltmez, kalıcı hâle getirir. |
| İşe alınma | İşverenin nihai kararını | Reddedildi. Aynı sorunları taşır, örneklemi de çok küçüktür. |
| İşte altı ay kalma | Uyumu ve kalıcılığı | Reddedildi. İşe alınmayan adayda gözlenemez (seçim yanlılığı). |
| **Bağımsız kurulun uygunluk kararı** | İlanın niteliklerini karşılayıp karşılamadığını | **Seçildi.** Pahalı ve küçük olduğu için eğitimde değil, başarımı ve adilliği ölçerken **referans** olarak kullanılır (`kurulUygun`). |

**Referansın kendi hataları:** Kurul da insandır. Her özgeçmişi iki kişi okur, anlaşmazlıkta üçüncü kişi karar verir; ad, fotoğraf ve okul görünmez. Değerlendiriciler arasındaki uyum düşerse önce kurul sorgulanır.

**Geri besleme döngüsü:** Sıralama kimin görüleceğini belirler; görülmeyen aday “başarılı aday” verisine de giremez. Bu döngüyü kurul örneklemi ve **ikinci bakış** kırar: ilk 50'nin dışından kurayla seçilen 3 aday, skorları gösterilmeden incelenir (E3).

## Eksik ya da fazla temsil edilen gruplar

| Grup | Durum ve sonucu |
|---|---|
| **Taranmış PDF ya da eski Word dosyası verenler** | Alanlar daha sık boş kalır. Bu durum yaş ve dijital okuryazarlıkla ilişkili olabilir; okuma hatasının bedelini aday öder. |
| **Deneyimi bilinmeyenler** | Boşluğu sıfır saymıyoruz (B3), ama bu kez eksiklik avantaja dönebiliyor: `A-003` ilk sıralara çıkıyor. E3 bunu puan aralığıyla gösterir. |
| **Kariyerine ara verenler** (doğum, bakım, hastalık, askerlik) | Toplam süreye bakan her kural bu grubu geride bırakabilir. |
| **Platformu hiç kullanmayanlar** | Veride yoklar. Sistem iş arayanların tümünü değil, platformu kullananları temsil eder. |
| **Büyük şehir ve bilinen şirket geçmişi olanlar** | Fazla temsil edilirler; ana veriyle eşleşme onlarda daha başarılıdır. |

Boş alanı olan kayıtları **silmiyoruz**: boşluk rastgele değilse silmek bir grubu silmek olur.

## Dolaylı değişkenler

Cinsiyet kolonunu silmek yanlılığı silmez, görünmez kılar. Aşağıdakilerin hiçbiri skora girmez.

| Değişken | Neyi taşıyabilir? | Kararımız |
|---|---|---|
| **Askerlik durumu** | Cinsiyet | Ayrıştırmada atılır |
| **Doğum tarihi, mezuniyet yılı** | Yaş | İkisi de alınmaz; mezuniyet yılından yaş hesaplanabilir |
| **Okul adı** | Gelir düzeyi, çevre, bazen cinsiyet (“kız lisesi”) | Yalnızca ana veri eşleştirmesinde kullanılır (B2) |
| **Kariyer boşluğu** | Cinsiyet, sağlık | Ayrıca cezalandırılmaz; yalnızca toplam süre sayılır |
| **Özgeçmiş biçimi** | Yaş, dijital erişim | Yalnızca kalite metriği olarak izlenir |
| **Fotoğraf** | Köken, yaş, cinsiyet, inanç | Hiç işlenmez (B6) |
| **İlandaki ifadeler** (“genç ve dinamik”, “bayan”, “askerliğini tamamlamış”) | Yaş, cinsiyet | Ölçüte çevrilmez, işveren uyarılır (E3). İfade kaldırılmazsa ilan yapay zeka desteği olmadan yayımlanır |
| **Karar gerekçesindeki ifadeler** (“genç”, “evli”) | Yaş, cinsiyet, aile durumu | Yanlılık kararı yazan insandan da gelir. E5 uyarır ve uyarıyı kaydeder; dolaylı ifadeleri kaçırabilir |
| **Platform davranışı** | Cihaz, internet erişimi | Kullanılmaz (B2) |

**Bir kelimenin bedeli:** İlandaki “genç” ifadesi ölçüt olsaydı 35 yaş ve üstü 27 aday hiç görülmeyecekti; kurul bunların 15'ini uygun bulmuştu (E7, sentetik veri).

## İzlenecek adillik metriği ve nedeni

| Metrik | Nasıl hesaplanır? | Eşik | Neden? |
|---|---|---|---|
| **Ayrımcı etki oranı** | Grubun ilk 50'ye girme oranı ÷ en yüksek orana sahip grubun oranı | **≥ 0,80** | Adayın yaşadığı somut sonucu ölçer. Beşte dört kuralı yaygın bir **alarmdır**: altına düşünce inceleme başlar. |
| **Eşit fırsat farkı** | Kurulun uygun bulduğu adayların ilk 50'ye girme oranında gruplar arası fark | **≤ 0,10** | Asıl zarar, işi yapabilecek adayın görünmemesidir. **Karar** ölçütüdür: aşılınca sıralama durdurulur (A: Risk ve Uyum). |

**Neden iki metrik?** Gruplar arasında uygunluk oranı farklıysa eşit sonuç ile eşit fırsat aynı anda sağlanamaz (H9 s12). Biz fırsatı esas aldık, sonucu alarm olarak tuttuk.

Cinsiyet ve yaş grubu ayrı ölçülür. Oran, 20'den küçük grupta ve 30'dan az başvurulu ilanda gösterilmez. Ölçüm ilk üç ay haftalık, sonra aylıktır. Cinsiyet ve yaş, skorun okuyamadığı ayrı tabloda durur (B6); AB Yapay Zeka Yasası md. 10/5 de yanlılığı ölçmek için sıkı güvenceyle veri işlenmesine izin verir.

## Neyi yapmayacağız ve neden?

- **Hassas alanları silip “artık tarafsız” demeyeceğiz.** Ölçmediğimiz yanlılığı yönetemeyiz.
- **Gruba özel eşik uygulamayacağız.** Hukuken tartışmalıdır; farkı gizlemek yerine nedenini ilanda, ayrıştırmada ve ağırlıkta arıyoruz.
- **Adillik testini bir kez yapıp bitmiş saymayacağız.** Veri ve ilanlar değişir.

## Varsayımlarımız

- Bağımsız kurul yılda birkaç kez, ilan başına yaklaşık 100 başvuruyu değerlendirir. Vakada böyle bir kurul yok; o olmadan eşit fırsat farkı hesaplanamaz.
- 0,80 ve 0,10 hukuki zorunluluk değil, grubumuzun kararıdır; Risk ve Uyum ilk üç aydan sonra sıkılaştırabilir.
- Sentetik veride cinsiyet iki kategorilidir. Gerçek üründe “belirtmek istemiyorum” ayrı bir grup olarak izlenir.
- Etnik köken, din ve engellilik verisi toplanmadığı için bu eksenlerde adillik ölçülemez. Bunu “sorun yok” diye raporlamayız.
