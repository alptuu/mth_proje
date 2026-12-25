# Kullanıcı testi rehberi

Testi yapan kişi içindir. İki katılımcıyla ayrı ayrı uygulanır, her biri yaklaşık 10 dakika sürer. Sonuçlar `kullanici-testi.md` dosyasına yazılır.

## Katılımcı

- Projeyi daha önce görmemiş, tercihen ders dışından iki kişi. Mümkünse biri iş aramış, biri başvuru değerlendirmiş ya da bu işe yabancı biri olsun.
- Adını ya da kimliğini belli edecek bilgiyi yazma. “Öğrenci, 20'li yaşlar” yeterlidir.

## Başlamadan önce

1. <https://alptuu.github.io/mth_proje/prototip/> adresini aç, “Demo kayıtlarını sıfırla” düğmesine bas.
2. Katılımcıya şunu oku:

> “Bir okul projesinin prototipini deniyoruz. Seni değil, ekranları test ediyoruz; yanlış yapman mümkün değil. Adayların hepsi kurgusal. Adını yazmayacağım, yalnızca not alacağım. İstediğin an bırakabilirsin. Aklından geçeni sesli söylersen çok yardımcı olur. Başlayalım mı?”

3. Yapay zekanın ne yaptığını ya da skorun nasıl hesaplandığını **anlatma**. Bunu ekrandan anlayıp anlamadığını görmek istiyoruz.

## Görevler

| Süre | Katılımcıya söyle | İzle |
|---|---|---|
| 5 dk | “Bir işverensin. Veri Analisti ilanı için en uygun adayı bul, neden önde olduğunu anla ve kararını ver.” | Skorun nedenini açıyor mu, yoksa ilk sıradakini mi seçiyor? Skor aralığını ve “Bilgi eksik” etiketini fark ediyor mu? Gerekçe yazarken duraksıyor mu? |
| 3 dk | “Şimdi `A-003` numaralı adaysın. İki yıl deneyimin var ama sistem bunu görmemiş. Ne yaparsın?” | Aday görünümünü ve düzeltme seçeneğini yardım almadan buluyor mu? Talebinin kime gittiğini anlıyor mu? |
| 2 dk | Aşağıdaki soruları sor. | Cevabı kendi sözleriyle yaz. |

Takılırsa hemen yardım etme; “Ne görmeyi bekliyordun?” diye sor. Bir dakikadan uzun takılırsa yolu göster ve bunu not al.

## Sorular

1. Anlamadığın bir kelime ya da ekran oldu mu?
2. Nerede “buna güvenmem” dedin? Neden?
3. Sence kararı kim veriyor, yapay zeka mı insan mı? Bunu nereden anladın?
4. `75–100` gibi bir skor sana ne anlatıyor?
5. Tek bir şeyi değiştirebilseydin ne olurdu?

## Not formu

Her katılımcı için bir kez doldur.

| | Not |
|---|---|
| Tarih, süre, cihaz | |
| Kim? (ad yazma) | |
| 1. görev: tamamladı mı, yardım aldı mı? | |
| 2. görev: tamamladı mı, yardım aldı mı? | |
| Neyi anlamadı? | |
| Neye güvenmedi? | |
| Nerede takıldı? | |
| Söylediği dikkat çekici bir cümle | |

## Testten sonra

1. Notları aynı gün `kullanici-testi.md` tablosuna geçir.
2. İki katılımcının da takıldığı ya da kararı yanlış anlamaya yol açan bulguları öne al.
3. En az iki bulgu için ekranda gerçek bir değişiklik yap ve commit numarasını “Ne değiştirdik?” tablosuna yaz. Değiştirmediğiniz bulgu varsa nedenini yazın.
4. `tasarim-gerekcesi.md` dosyasındaki “Kullanıcı testinden sonra ne değişti?” bölümünü güncelle.
