# 1. Problem, kullanıcılar ve risk sınıfı

## Hangi karar, kimler etkileniyor?

İşKöprüsü'nün **Akıllı Ön Eleme** özelliği, çok başvuru alan ilanlarda işverene karar desteği sunar. Başvuruları sabit kurallarla sıralar (beceri %60, deneyim %25, dil %15) ve maskelenmiş özgeçmişten beş cümlelik özet üretir. **Hiçbir adayı elemez ve işe alım kararı vermez;** yalnızca inceleme sırasını düzenler. İlk 50 dışındaki başvurular “daha düşük uygunluk” değil, **“henüz incelenmedi”** listesinde durur.

| Kişi ya da grup | Nasıl etkileniyor? | En kötü sonuç |
|---|---|---|
| **İş arayan adaylar** | Başvurularının inceleme sırası belirlenir, özgeçmişlerinden özet üretilir. | İlana uygun olduğu hâlde, okuma hatası ya da uydurma bir özet cümlesi yüzünden görünmez olmak. |
| **Bilgisi eksik ya da az temsil edilen adaylar** | Deneyimi okunamayan, özgeçmişi eski olan ya da kariyerine ara veren adaylar farklı sıralanabilir. | Belirli bir cinsiyet ya da yaş grubunun sistematik olarak geride kalması. |
| **İşverenler ve İK uzmanları** | Sıralamayı, skorun nedenini ve özeti görüp kararı verirler. | **Otomasyon yanlılığı:** skoru sorgulamadan onaylamak, ayrımcılık ya da KVKK sorumluluğuyla karşılaşmak. |
| **İşKöprüsü** | Sistemi geliştirir, yayımlar ve izler. | Yanlılık, veri sızıntısı ya da kanıtlanamayan “tarafsız” iddiası yüzünden yaptırım ve itibar kaybı. |

## AB Yapay Zeka Yasası'na göre risk sınıfı ve gerekçesi

Sistem **yüksek risklidir** (Tüzük 2024/1689, md. 6 ve Ek III, bent 4(a): iş başvurularının taranması ve adayların değerlendirilmesi).

- **Neden?** Risk sınıfını tekniğin karmaşıklığı değil, **kullanım amacı** belirler. Skor basit bir kural olsa da kişinin işe erişimini etkiler; “yalnızca bir sıralama” denerek düşük riskli sayılamaz.
- **Türkiye'de ne geçerli?** Yasa, sistem AB'deki bir işveren ya da aday için kullanılırsa uygulanır (md. 2). Türkiye'de KVKK md. 11 (otomatik analiz sonucuna itiraz), 6701 sayılı Kanun (istihdamda ayrımcılık yasağı) ve KVKK'nın Etken Yapay Zekâ Sistemlerine İlişkin Rehberi (Mart 2026) benzer yükümlülükler getirir.

| Hukuki rol | Kim? | Temel yükümlülükler |
|---|---|---|
| **Sağlayıcı** | İşKöprüsü | Risk yönetimi (md. 9), veri yönetişimi (md. 10), dokümantasyon (md. 11), kayıt (md. 12), şeffaflık (md. 13), insan gözetimi tasarımı (md. 14), izleme (md. 72) ve ciddi olay bildirimi (md. 73). KVKK'ya göre veri sorumlusudur; bulut dil modeli sağlayıcısı **veri işleyendir**. |
| **Uygulayıcı** | İşveren şirketler | Sistemi talimata uygun ve yalnızca destek olarak kullanmak, yetkin kişilerle gözetim sağlamak, kayıtları en az 6 ay saklamak (md. 26), adayları bilgilendirmek. |

## İnsan gözetimi nerede ve nasıl devreye giriyor?

1. **Sıralama (E3):** Kimse reddedilmez. Eksik ve eski bilgiler uyarıyla işaretlenir; işveren “henüz incelenmedi” listesine her zaman geçebilir.
2. **Neden bu skor? (E4):** İşveren skoru oluşturan faktörleri, skora girmeyen bilgileri ve her özet cümlesinin kayıtla uyuşup uyuşmadığını görür.
3. **Karar (E5):** Kararı insan verir ve gerekçesini yazar; skora katılmıyorsa **geçersiz kılar**. Gerekçede yaş ya da cinsiyet gibi bir ifade geçerse sistem uyarır. Karar, gerekçe ve o anki skor değiştirilemez biçimde saklanır.
4. **İtiraz ve düzeltme (E6):** Aday yeniden inceleme ya da bilgisinin düzeltilmesini ister. **İnsan Denetimi Sorumlusu** inceler (R), **Ürün Müdürü** hesap verir (A), yanıt en geç **5 iş gününde** çıkar. Onaylanan düzeltmeden sonra skor yeniden hesaplanır.
5. **İzleme ve durdurma (E7):** Ayrımcı etki oranı 0,80'in altına düşerse inceleme başlar; eşit fırsat farkı 0,10'u aşarsa sıralama, maskeleme sızıntısı olursa bulut bağlantısı durdurulur. Durdurma yetkisi (A) **Risk ve Uyum Sorumlusu**ndadır (B5). Durdurma düğmesi prototipte yoktur.

## Neyi yapmayacağız ve neden?

- **Otomatik ret yapmayacağız.** Bir okuma hatasını geri alınması zor bir hak kaybına çevirir; md. 14'e aykırıdır.
- **“Yapay zeka ile tarafsız işe alım” sloganını kullanmayacağız.** Kanıtlanamaz ve kullanıcıda yanlış güven yaratır.
- **Yüz analizi, duygu tanıma ya da kişilik tahmini eklemeyeceğiz.** İş yerinde duygu tanıma md. 5'e göre yasaktır.

## Varsayımlarımız

- Öncelikli pazar Türkiye'dir. AB'deki işveren ya da adayların da platformu kullanabileceğini varsayıp Ek III yükümlülüklerini temel aldık.
- Madde atıfları tasarıma yön vermek içindir; canlıya geçmeden önce Hukuk birimi doğrular.
- İlk sürümde eğitilmiş model yoktur. Eğitilmiş bir modele geçilirse risk değerlendirmesi ve temel haklar etki değerlendirmesi (md. 27) yenilenir.
