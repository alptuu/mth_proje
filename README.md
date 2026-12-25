# İşKöprüsü: Akıllı Ön Eleme

Yapay Zeka için Veri Yönetişimi ve Etik Çerçeveler dersi dönem projesi (2026-27 Güz). **Vaka B · İz A.**
Ekip: Alptuğ, Umut, Eren, Bilgisu, Berya.

Başvuruları önceliklendiren, nedenini gösteren ve kararı insana bırakan bir işe alım aracının tıklanabilir prototipi.

**Prototip bağlantısı:** TODO

## Çalıştırma

Kurulum gerekmez. `prototip/index.html` dosyasını tarayıcıda açın.

Yerel sunucuyla açmak isterseniz:

```bash
python3 -m http.server 8000
```

Ardından <http://localhost:8000/prototip/> adresine gidin.

## Ana senaryo

1. **Başvuru:** Aday üç ilandan birini seçer, aydınlatma metnini okur ve başvurur.
2. **Sıralama:** İşveren, ilanı seçer ve başvuruyu listede görür.
3. **Neden bu skor?** İşveren, skoru oluşturan faktörleri ve özeti inceler.
4. **Karar:** İşveren gerekçesini yazarak karar verir; skoru geçersiz kılabilir.
5. **Başvurum ve itiraz:** Aday sonucu görür; itiraz eder ya da eksik bilgisinin düzeltilmesini ister.
6. **İtirazın yanıtı:** İnsan Denetimi Sorumlusu talebi okur, düzeltmeyi onaylarsa skor yeniden hesaplanır, sonra yeni kararı yazar; aday “Yanıtlandı” durumunu görür.
7. **İzleme paneli:** Yönetim kararları ve itirazları görür.

Kayıtlar yalnızca kullandığınız tarayıcıda (`localStorage`) durur. Giriş ekranındaki düğmeyle sıfırlanır.

## Klasörler

| Klasör | İçerik |
|---|---|
| `prototip/` | Yedi ekran ve ortak kod |
| `yonetisim-dosyasi/` | Yönetişim Dosyası'nın bölümleri |
| `iz-a/` | Ekran akışı, eşleme tablosu, kullanıcı testi, tasarım gerekçesi |
| `yz-gunlugu/` | Yapay Zeka Kullanım Günlüğü |
| `sunum/` | Sunum akışı |

Görevler ve git adımları: [GOREV_DAGILIMI.md](GOREV_DAGILIMI.md)

## “Model” nasıl çalışıyor?

Eğitilmiş bir model yok. `prototip/ortak/skor.js` sabit kurallarla puan verir: beceri eşleşmesi 60, deneyim 25, dil 15.
Bilinmeyen bir alan sıfır sayılmaz; skor bilinen faktörlerden hesaplanır ve “bilgi eksik” olarak işaretlenir.
Bu durumda ekranda tek puan yerine aralık yazar (örneğin `A-003` için 75–100); sıralama yine bilinen faktörlerden hesaplanan skora göre yapılır.
Yapay zeka özetleri de önceden yazılmış sahte (mock) metinlerdir; hiçbir veri dışarı gönderilmez.

## Sentetik veri

Üç ilan ve 80 aday var; ölçümler her zaman ilan bazında yapılır.

| İlan | Aday | Numaralar |
|---|---|---|
| `ILN-01` Veri Analisti | 60 | `A-001`–`A-060` |
| `ILN-02` Müşteri Destek Uzmanı | 10 | `A-061`–`A-070` |
| `ILN-03` Depo ve Lojistik Sorumlusu | 10 | `A-071`–`A-080` |

Bütün adaylar kurgusaldır. İlk 8 örnek kaydı Claude Code üretti; farklı okul yazımları, eksik alanlar ve eski tarihli özgeçmişler bilerek eklendi.
Cinsiyet ve yaş grubu yalnızca adillik ölçümü için ayrı bir tabloda durur; skor hesabına girmez.

**Nasıl üretildi?** Kalan 72 aday, Claude Code ile yazılan `araclar/sentetik-veri.js` betiğinden gelir. Önce ILN-01 tamamlandı (`A-009`–`A-060`), sonra ilk 60 aday değişmeden iki yeni ilana 10'ar aday eklendi. Claude Code'dan ILN-01 için istenen: aday sayısını 60'a çıkarmak, ilk 8 adayı değiştirmemek, farklı okul yazımları, eksik alanlar ve eski tarihler eklemek. Adaylar dil modeline tek tek yazdırılmadı; dağılım kuralları betikte açıkça durur. Tohum sabit olduğu için `node araclar/sentetik-veri.js` her seferinde aynı adayları verir.

**ILN-01 kuralları**

- Cinsiyet 30 kadın, 30 erkek olacak şekilde sabitlendi. Yaş grupları: 18-24 (12), 25-34 (21), 35-44 (14), 45-54 (9), 55+ (4).
- Beceri ve dil, cinsiyete ve yaşa bakılmadan çekildi. Yalnızca deneyim süresi yaşa bağlıdır.
- Eksik alan yalnızca PDF ve Word özgeçmişlerde oluşur; özgeçmişten okunamayan bilgiyi temsil eder.
- `denetim` tablosundaki `kurulUygun`, bağımsız bir kurulun sentetik kararıdır: en az 3 beceri ve 2 yıl deneyim, betikle üretilen adaylarda %10 olasılıkla ters karar. Skor hesabı bu alanı okumaz.

**ILN-02 ve ILN-03 kuralları:** Her ilanda 5 kadın ve 5 erkek, 2 eksik ve 2 eski kayıt vardır; bu sayılar uyarılar kesin görünsün diye sabitlendi. Beceri ve dil yine cinsiyete ve yaşa bakılmadan çekildi. `kurulUygun` için en az 3 beceri ve ilanın istediği deneyim gerekir (%10 olasılıkla ters karar). Her ilanda 30'dan az başvuru olduğu için adillik ölçülmez (Bölüm 8).

**Dağılım kontrolü (ILN-01, 60 aday, 24.12.2026)**

| Kontrol | Sonuç |
|---|---|
| Deneyimi ya da dili bilinmeyen aday | 13 / 60 (%21,7); kadınlarda 9, erkeklerde 4 |
| Okulu ana veriyle eşleşen aday | 54 / 60 (%90) |
| Özgeçmişi 90 günden eski aday | 16 / 60 (%26,7) |
| İlk 50'ye girme oranı | Kadın 23/30, erkek 27/30; ayrımcı etki oranı 0,85 |

Sonuçları görüp veriyi değiştirmedik. Eksik alanların kadınlarda daha çok çıkması rastlantıdır, ama küçük sentetik veride de temsil sorunu oluşabildiğini gösterir. 55+ grubunda yalnızca 4 aday var; bu gruptan oran çıkarılmamalıdır.

## GitHub Pages ile yayın

1. Repo ayarlarında *Settings → Pages* sayfasını açın.
2. *Deploy from a branch* → `master` → `/ (root)` seçin.
3. Adres: `https://KULLANICI.github.io/REPO/prototip/`

## Yapay zeka kullanımı

Proje iskeleti Claude Code ile üretildi. Kim, hangi aracı, ne için kullandı: `yz-gunlugu/`.
