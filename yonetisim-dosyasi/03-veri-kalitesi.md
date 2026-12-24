# 3. Veri kalitesi planı

## En kritik üç kalite boyutu ve nedeni

Veri tek başına “iyi” ya da “kötü” değildir. Burada sorumuz şu: Bu veri, bir adayın inceleme sırasını belirlemeye yetecek kadar iyi mi?

1. **Bütünlük:** Özgeçmişler serbest biçimli olduğu için deneyim ya da dil bilgisi okunamayabilir. Bu alana sıfır yazarsak adayı özgeçmişinin biçimi yüzünden cezalandırırız. Boş bırakıp skoru kalan alanlardan hesaplarsak bu kez skor olduğundan yüksek çıkabilir: Deneyimi bilinmeyen `A-003` bu yüzden sıralamaya 100 puanla giriyor. Ekranda tek puan yerine “75–100” aralığını gösteriyoruz: deneyimi hiç yoksa 75, yeterliyse 100. İki durumda da eksikliği ölçmek ve göstermek zorundayız.
2. **Doğruluk:** “2019–2023” aralığını 4 yerine 14 yıl okuyan bir ayrıştırıcı geçerli görünen yanlış bir değer üretir. Biçim kuralları bunu yakalayamaz; özgeçmişin aslına bakmak gerekir.
3. **Güncellik:** İki yıl önceki özgeçmiş, adayın bugünkü becerilerini göstermeyebilir.

Tutarlılık da önemlidir (“ODTÜ”, “METU”, “Orta Doğu Teknik Üniv.”), ama okul adı skora girmediği için sıralamayı bozmaz. Bu nedenle ilk üçe almadık, yine de ölçüyoruz.

## Metrik tablosu

Eşikleri veri sahibi (İşe Alım Ürün Direktörü) onaylar; mühendislik ölçer. “Prototip” sütunu, ILN-01 ilanındaki 60 sentetik adayın 24.12.2026 tarihli ölçümüdür.

| Metrik | Nasıl ölçülür? | Eşik | Eşik aşılınca ne yapılır? | Sorumlu rol | Prototip |
|---|---|---|---|---|---|
| **Eksik alan oranı** | Deneyimi ya da dili `null` olan başvuru / tüm başvurular | ≤ %15 | Ayrıştırma hattı incelenir; adaylar “Bilgi eksik” etiketiyle gösterilir ve bilgi adaydan istenir. | Aday Verisi Gözetmeni | %21,7, **aşıldı** |
| **Eksikliğin gruplara dağılımı** | En yüksek ve en düşük eksik alan oranı arasındaki fark (cinsiyet; denetim tablosundan) | ≤ 10 puan | Neden araştırılır (dosya türü, şablon). Sonuç, adillik ölçümüyle birlikte değerlendirilir. | Risk ve Uyum Sorumlusu | 16,7 puan, **aşıldı** |
| **Eski özgeçmiş oranı** | 90 günden uzun süredir güncellenmeyen özgeçmiş / tüm başvurular | ≤ %20 | Aday E3'te “Eski bilgi” etiketi alır, güncelleme hatırlatması gönderilir. Skor düşürülmez. | Aday Verisi Gözetmeni | %26,7, **aşıldı** |
| **Okul adı eşleşme oranı** | Ana veriyle eşleşen okul / tüm başvurular | ≥ %95 | Eşleşmeyen yazımlar gözetmenin kuyruğuna düşer, sözlüğe eklenir. | Aday Verisi Gözetmeni | %90, **altında** |
| **Ayrıştırma doğruluğu** | Haftada rastgele 200 özgeçmişte, okunan alanın aslıyla aynı olma oranı (insan kontrolü) | ≥ %95 | Hatalı dosya türünde otomatik okuma durur; alanlar “bilinmiyor” olarak işaretlenir. | Veri Platformu Mühendisliği Lideri | Ölçülmüyor |
| **İlk 50'de mükerrer aday** | Aynı ilanda birden fazla kaydı bulunan kişi sayısı | 0 | Kayıtlar ana veride birleştirilir, liste yenilenir. | Veri Platformu Mühendisliği Lideri | 0 |
| **Maskeleme başarısı** | Etiketli sentetik test metinlerinde maskelenen kişisel veri / tüm kişisel veri | ≥ %99,5 | Bulut API'sine gönderim durur. Canlıda doğrulanan tek bir sızıntı da aynı sonucu doğurur (Bölüm 8). | Risk ve Uyum Sorumlusu | Ölçülmüyor |

**Eşikleri neden böyle seçtik?**

- **%15 eksik alan:** Bölüm 8'deki kayma eşiğiyle aynıdır. Daha yüksek bir oranda işveren uyarıyı olağan sayıp görmezden gelebilir.
- **10 puan grup farkı:** Ortalama oran, eksikliğin tek bir grupta toplandığını gizler. “Kaç kayıt eksik?” kadar “Kimin kaydı eksik?” sorusu da önemlidir.
- **90 gün:** İş sözlüğündeki “aktif aday” tanımıyla aynıdır (Bölüm 4). Sonucu yalnızca bir uyarı olduğu için kısa tutmanın adaya zararı düşüktür.
- **0 mükerrer:** İlk listede 50 yer var. İki kez görünen aday, bir başkasının yerini alır.

Prototipte dört eşiğin aşılması bir hata değildir: Eksik ve eski kayıtları, uyarıların çalıştığını göstermek için veriye bilerek koyduk. Gerçek üründe bu değerlerle canlıya geçilmez. Eksikliğin kadınlarda yoğunlaşması ise bilerek kurgulanmadı, rastgele üretimden çıktı.

## Kaynağında mı, akışta mı düzeltilecek?

| Sorun | Nerede düzeltilir? | Neden? |
|---|---|---|
| Deneyim ya da dil alanının boş kalması | **Kaynağında:** Aday, başvuru sırasında okunan bilgileri görüp tamamlar; sonradan fark ederse düzeltme ister (E6), onaylanınca skor yeniden hesaplanır (E5). | Doğru değeri yalnızca aday bilir; akışta tahmin etmek veri uydurmaktır. |
| Eski özgeçmiş | **Kaynağında:** Adaya güncelleme hatırlatması gider. | Eski bilgi temizlenerek güncellenemez. |
| İlandaki “genç ve dinamik” gibi ifadeler | **Kaynağında:** İşveren ilanı yazarken uyarılır. | İlan yayımlandıktan sonra düzeltmek, başvurmaktan vazgeçen adayı geri getirmez. |
| Farklı okul yazımları | **İkisi birden:** Eski kayıtlar akışta ana veriyle eşleştirilir, formda listeden seçim sunulur. | Milyonlarca eski kaydı adaylara düzelttiremeyiz, ama yenisini önleyebiliriz. |
| Mükerrer aday kayıtları | **Akışta:** Ana veri eşleştirmesi. | Aday, birden fazla hesabı olduğunu bilmeyebilir. |

## Neyi yapmayacağız ve neden?

- **Eksik alanı sıfırla ya da ortalamayla doldurmayacağız.** Sıfır “deneyimi yok”, ortalama ise “herkes gibi” demektir; ikisini de aday söylemedi.
- **Eksik bilgili başvuruları silmeyecek ya da listenin sonuna atmayacağız.** Eksiklik bir grupta yoğunlaşıyorsa o grubu elemiş oluruz.
- **Eski özgeçmişin skorunu düşürmeyeceğiz.** Güncelleme tarihi yetkinliği ölçmez.

## Varsayımlarımız

- Eşikler başlangıç değeridir; ilk üç aylık ölçümden sonra veri sahibi tarafından gözden geçirilir.
- Haftalık 200 özgeçmişlik kontrol, mevcut ekiple yapılabilir.
- Aday, eksik bilgi isteğine başvuru süresi içinde yanıt verebilir. Yanıt vermemesi olumsuz karar nedeni değildir.
