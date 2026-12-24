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

1. **Başvuru:** Aday, aydınlatma metnini okur ve başvurur.
2. **Sıralama:** İşveren, başvuruyu listede görür.
3. **Neden bu skor?** İşveren, skoru oluşturan faktörleri ve özeti inceler.
4. **Karar:** İşveren gerekçesini yazarak karar verir; skoru geçersiz kılabilir.
5. **Başvurum ve itiraz:** Aday sonucu görür ve itiraz eder.
6. **İzleme paneli:** Yönetim kararları ve itirazları görür.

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
Yapay zeka özetleri de önceden yazılmış sahte (mock) metinlerdir; hiçbir veri dışarı gönderilmez.

## Sentetik veri

Bütün adaylar kurgusaldır. İlk 8 örnek kaydı Claude Code üretti; farklı okul yazımları, eksik alanlar ve eski tarihli özgeçmişler bilerek eklendi.
Cinsiyet ve yaş grubu yalnızca adillik ölçümü için ayrı bir tabloda durur; skor hesabına girmez.

TODO(Umut): 60 adaya çıkarırken kullanılan yöntem, istem ve dağılım kontrolleri.

## GitHub Pages ile yayın

1. Repo ayarlarında *Settings → Pages* sayfasını açın.
2. *Deploy from a branch* → `main` → `/ (root)` seçin.
3. Adres: `https://KULLANICI.github.io/REPO/prototip/`

## Yapay zeka kullanımı

Proje iskeleti Claude Code ile üretildi. Kim, hangi aracı, ne için kullandı: `yz-gunlugu/`.
