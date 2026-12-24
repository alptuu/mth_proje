# 4. Üstveri: sözlük, sözleşme, soyağacı

## İş sözlüğü

İşKöprüsü vakasında ürün, veri bilimi ve hukuk ekipleri arasında anlam kaymasına yol açan altı kritik terim aşağıdaki gibi standartlaştırılmıştır.

| Terim | Tanım | Sahip | Bağlı veri |
|---|---|---|---|
| **Uygunluk skoru** | Adayın yalnızca mesleki alanlarının (beceri %60, deneyim %25, dil %15) ilan gereksinimleriyle sabit kurallı eşleştirilmesinden üretilen 0–100 arası karar destek puanı. Otomatik eleme kararı değildir; eksik alanlar sıfır sayılmaz, bilinen alanlar üzerinden ölçeklenir ve belirsizlik etiketiyle sunulur. | Ürün Müdürü (Model Sahibi) | `aday_basvuru_ozellik_seti`, `ilan_gereksinimleri` |
| **Uygun aday** | İlk 50 sıralamasında veya “henüz incelenmedi” havuzunda yer alan, işverenin insan incelemesi sonucunda pozisyonun mesleki ölçütlerini karşıladığına karar verip gerekçeli onay verdiği aday. Yalnızca skoru yüksek olan kişi otomatik olarak “uygun aday” sayılmaz. | İnsan Denetimi Sorumlusu | `insan_karar_kaydi`, `uygunluk_skoru` |
| **Mülakata çağır** | İşverenin adayı bir sonraki değerlendirme aşamasına davet etme kararı. Geçmiş 6 yıllık tıklamalar farklı işverenlerin öznel tercihlerini ve dönemsel önyargılarını yansıttığı için model eğitim etiketi olarak kullanılmaz. | Ürün Müdürü | `isveren_karar_gunlugu` (eğitimde kullanılmaz) |
| **Ele** | İşverenin bir başvuruyu süreçten çıkarma işlemi. Her “ele” tıklaması “aday yetkin değil” anlamına gelmez; kontenjan dolması, pozisyonun kapanması, maaş uyumsuzluğu veya hızlı tarama kaynaklı olabilir. Bu belirsizlik nedeniyle (B7 ile ortak karar) geçmiş “ele” tıklamaları olumsuz etiket olarak kullanılmaz. | Risk ve Uyum Sorumlusu | `isveren_karar_gunlugu` (eğitimde kullanılmaz) |
| **Aktif aday** | Son 90 gün içinde en az bir ilana başvurmuş veya özgeçmişini güncellemiş aday. Platforma giriş sıklığı ve başvuru hızı (davranış verisi) bu tanımın ve skorlamanın dışındadır; yalnızca özgeçmiş tazeliğini izlemek için kullanılır. | Veri Gözetmeni (Aday Alanı) | `aday_profil_guncelleme_tarihi` |
| **Henüz incelenmedi havuzu** | İlk 50 öncelikli listenin dışında kalan başvuruların tutulduğu erişilebilir liste. Otomatik ret algısı yaratmamak için “daha düşük uygunluk” etiketi yerine kullanılır; işveren bu listeye dilediği zaman ulaşabilir. | Ürün Müdürü | `basvuru_siralama_gorunumu` |

## Genişletilmiş veri sözleşmesi

Veri nesnesi: **`aday_basvuru_ozellik_seti`** (Lakehouse Gold katmanı · Akıllı Ön Eleme girdi tablosu)

| # | Alan | Değer |
|---|---|---|
| 1 | **Sahiplik** | **Veri Sahibi:** İşe Alım Ürün Direktörü · **Veri Gözetmeni (Steward):** Aday Verisi Gözetmeni · **Veri Emanetçisi (Custodian):** Veri Platformu Mühendisliği Lideri. |
| 2 | **Alan (domain)** | İstihdam ve Aday Eşleştirme (Talent Matching). Mimari olarak **Lakehouse** üzerinde tutulur; `aday_id`, `okul_id` ve `sirket_id` alanları **MDM (Ana Veri Yönetimi)** sözlüklerine bağlanır. |
| 3 | **KPI ilişkisi** | İK uzmanının ilk tarama süresinde azalma, aday itiraz yanıt süresi (SLA ≤ 5 iş günü), adillik eşiği (ayrımcı etki oranı ≥ 0,80) ve veri tazeliği (başvurudan skora ≤ 60 dk). |
| 4 | **Kullanım amacı (ve yasak kullanım)** | **İzinli kullanım:** İlan bazlı sabit kurallı uygunluk skoru üretimi ve maskelenmiş metinden 5 cümlelik özet oluşturulması. **Yasak kullanım:** İnsan onayı olmadan otomatik aday reddi; 6 yıllık geçmiş tıklamalarla veya işverenlerin kendi ham verisiyle model eğitimi; fotoğraf, doğum tarihi, medeni durum, askerlik durumu ve davranış hızının modele verilmesi; “tarafsız işe alım” pazarlama iddiası. |
| 5 | **Erişim seviyesi** | **Gizli / Rol Tabanlı (RBAC).** Skor motoru yalnızca mesleki alanları okur; ham kimlik bilgileri ayrı kasada, cinsiyet ve yaş grubu ise yalnızca E7 adillik ölçümü için ayrı ve erişimi kısıtlı `denetim_adillik_tablosu` içinde tutulur. |
| 6 | **Soyağacı** | Kaynak (`PDF/Word özgeçmiş`, `Platform formu`, `İlan metni`) → Ayrıştırma ve PII Maskeleme → Lakehouse Bronze/Silver → MDM Standardizasyon (`okul_id`, `sirket_id`) → Gold (`aday_basvuru_ozellik_seti`) → Sabit Kurallı Skorlama + Maskeli Bulut LLM Özet → E3/E4 Ekranları → E5 İnsan Kararı / E6 Aday İtirazı → onaylanan düzeltme Gold katmanına döner; eski değer düzeltme kaydında kalır. |
| 7 | **Kalite SLA'sı** | **Tazelik:** Başvurudan en geç 60 dk içinde Gold katmanda. **Standardizasyon:** Okul/şirket MDM eşleşme oranı ≥ %95. **Eksik veri kuralı:** Bilinmeyen alanlar `null` olarak saklanır, asla `0` yapılmaz. **PII maskeleme başarısı:** Bulut API öncesi ≥ %99,5 (ihlalde gönderim durdurulur). **Kesinti bildirim süresi:** 4 saat içinde Veri Gözetmeni ve Ürün Müdürüne uyarı. |
| 8 | **Yapay zeka kullanım durumu** | **AB Yapay Zeka Yasası Ek III · Yüksek Riskli (İstihdam).** Skorlama modülü sabit kurallı ve deterministiktir; büyük dil modeli yalnızca maskelenmiş metin üzerinden özet üretir ve bulut sağlayıcısı ile sıfır veri saklama (zero-retention) sözleşmesi altındadır. |

## Uçtan uca soyağacı

Aşağıdaki soyağacı diyagramı, verinin kaynaktan başlayarak maskeleme, MDM standardizasyonu, skorlama/özetleme, işveren kararı, aday itirazı ve denetim izlemesine kadar uzanan uçtan uca akışını gösterir.

```mermaid
flowchart LR
    subgraph Kaynak ["1. Veri Kaynakları"]
        CV["PDF / Word Özgeçmişler & Platform Formu"]
        ILN["İlan Metinleri (Ayrımcı İfade Taramalı)"]
        DIS["Dışlananlar: Fotoğraf, Doğum Tarihi, Medeni/Askerlik, 6 Yıllık Tıklamalar, Davranış Hızı"]
    end

    subgraph Isleme ["2. Lakehouse & MDM"]
        PII["Ayrıştırma & PII Maskeleme Katmanı"]
        MDM["MDM Ana Veri (Aday, Okul, Şirket Standardizasyonu)"]
        GOLD[("Gold: aday_basvuru_ozellik_seti")]
        DEN[("Kısıtlı Denetim Tablosu: Cinsiyet, Yaş Grubu")]
    end

    subgraph KararDestek ["3. Karar Desteği (Ayrı Kanallar)"]
        SKOR["Sabit Kurallı Skor Motoru (Beceri %60, Deneyim %25, Dil %15)"]
        LLM["Bulut LLM API (Maskeli Metin → 5 Cümlelik Özet)"]
    end

    subgraph Arayuz ["4. Kullanıcı Kararı & İtiraz"]
        E3E4["E3 Sıralama & E4 Neden Bu Skor? (Kaynaklı Özet + Belirsizlik)"]
        E5["E5 İşveren İnsan Kararı (Onay / Gerekçeli Geçersiz Kılma)"]
        E6["E6 Aday Portalı & İtiraz Akışı (5 İş Günü SLA)"]
        E7["E7 Yönetim İzleme Paneli (Adillik ≥ 0,80 · Kalite · Kayma)"]
    end

    CV --> PII
    ILN --> GOLD
    DIS -. "Bilerek dahil edilmez" .-> PII
    PII --> MDM
    MDM --> GOLD
    PII -. "Yalnızca yetkili adillik ölçümü" .-> DEN
    GOLD --> SKOR
    GOLD --> LLM
    SKOR --> E3E4
    LLM --> E3E4
    E3E4 --> E5
    E5 --> E6
    E6 -->|"İnsan incelemesi / veri düzeltme"| E5
    E5 -->|"Onaylanan düzeltme: skor yeniden hesaplanır"| GOLD
    E5 --> E7
    DEN --> E7
```

## Neyi yapmayacağız ve neden?

- **Geçmiş “mülakata çağır / ele” tıklamalarını sözlükte “uygun/uygun değil” etiketi olarak tanımlamayacağız:** “Ele” eylemi kontenjan dolması veya tarihsel önyargılar gibi yetkinlik dışı nedenleri barındırır; bunu kesin etiket saymak yanlılığı kurumsallaştırır.
- **Standartlaşmayan okul/şirket adlarını zorla silmeyeceğiz veya skora dahil etmeyeceğiz:** MDM sözlüğünde eşleşmeyen okul adları `null` olarak işaretlenir ancak skoru etkilemez; böylece yeni veya yurt dışı okullar cezalandırılmaz.
- **Eksik alanları (`deneyimYil: null`, `diller: null`) sıfır olarak doldurmayacağız:** Sıfır “deneyimi yok” demektir; bilinmeyen bir alanı sıfır yapmak özgeçmiş formatı yüzünden adayın haksız yere elenmesine yol açar.

## Varsayımlarımız

- İşKöprüsü mevcut veri altyapısı üzerinde ek bir kurumsal veri ambarı lisansı gerektirmeden açık kaynaklı Lakehouse (ör. Iceberg/Delta) ve hafif bir MDM referans sözlüğü kurabilir.
- Okul ve şirket ana veri sözlüğü başlangıçta YÖK ve MERSİS/resmî kurum listelerinden oluşturulup çeyreklik olarak Veri Gözetmeni tarafından güncellenir.
- Bulut LLM sağlayıcısı ile gönderilen maskeli özgeçmiş metinlerinin eğitimde kullanılmayacağına ve loglanmayacağına dair Veri İşleme Sözleşmesi (DPA) imzalanmıştır.
