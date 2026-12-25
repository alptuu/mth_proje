# 4. Üstveri: sözlük, sözleşme, soyağacı

## İş sözlüğü

Ürün, veri bilimi ve hukuk ekiplerinin farklı anladığı altı terim:

| Terim | Tanım | Sahip | Bağlı veri |
|---|---|---|---|
| **Uygunluk skoru** | Beceri (%60), deneyim (%25) ve dilin (%15) ilanla sabit kuralla karşılaştırılmasından çıkan 0–100 arası destek puanı. Eleme kararı değildir. Eksik alan sıfır sayılmaz, belirsizlik olarak gösterilir. | Ürün Müdürü (Model Sahibi) | `aday_basvuru_ozellik_seti`, `ilan_gereksinimleri` |
| **Uygun aday** | Bir insanın inceleyip ilanın ölçütlerini karşıladığına gerekçesiyle karar verdiği aday. Skorun yüksek olması tek başına yetmez. | İnsan Denetimi Sorumlusu | `insan_karar_kaydi`, `uygunluk_skoru` |
| **Mülakata çağır** | İşverenin adayı sonraki aşamaya davet etme kararı. Geçmiş tıklamalar işveren tercihini yansıttığı için etiket olarak kullanılmaz (B7). | Ürün Müdürü | `isveren_karar_gunlugu` (eğitimde kullanılmaz) |
| **Ele** | İşverenin başvuruyu süreçten çıkarması. “Aday yetkin değil” anlamına gelmeyebilir: kontenjan dolmuş, pozisyon kapanmış ya da maaş uyuşmamış olabilir. Olumsuz etiket olarak kullanılmaz (B7). | Risk ve Uyum Sorumlusu | `isveren_karar_gunlugu` (eğitimde kullanılmaz) |
| **Aktif aday** | Son 90 gün içinde en az bir ilana başvurmuş veya özgeçmişini güncellemiş aday. Yalnızca özgeçmiş tazeliğini izlemek için kullanılır; giriş sıklığı bu tanıma girmez. | Veri Gözetmeni (Aday Alanı) | `aday_profil_guncelleme_tarihi` |
| **Henüz incelenmedi havuzu** | İlk 50'nin dışında kalan başvuruların listesi. Ret algısı yaratmamak için “daha düşük uygunluk” yerine kullanılır; işveren her zaman ulaşabilir. | Ürün Müdürü | `basvuru_siralama_gorunumu` |

## Genişletilmiş veri sözleşmesi

Veri nesnesi: **`aday_basvuru_ozellik_seti`** (Lakehouse Gold katmanı · Akıllı Ön Eleme girdi tablosu)

| # | Alan | Değer |
|---|---|---|
| 1 | **Sahiplik** | **Veri Sahibi:** İşe Alım Ürün Direktörü · **Veri Gözetmeni (Steward):** Aday Verisi Gözetmeni · **Veri Emanetçisi (Custodian):** Veri Platformu Mühendisliği Lideri. |
| 2 | **Alan (domain)** | İstihdam ve aday eşleştirme. Lakehouse üzerinde durur; `aday_id`, `okul_id` ve `sirket_id` MDM sözlüklerine bağlanır. |
| 3 | **KPI ilişkisi** | İK uzmanının ilk tarama süresinde azalma, aday itiraz yanıt süresi (SLA ≤ 5 iş günü), adillik eşiği (ayrımcı etki oranı ≥ 0,80) ve veri tazeliği (başvurudan skora ≤ 60 dk). |
| 4 | **Kullanım amacı (ve yasak kullanım)** | **İzinli kullanım:** İlan bazında skor ve maskelenmiş metinden özet üretmek. **Yasak kullanım:** İnsan onayı olmadan ret; tıklama geçmişiyle ya da işveren verisiyle model eğitimi; dışlanan kişisel alanların (B2) skora eklenmesi. |
| 5 | **Erişim seviyesi** | **Gizli / Rol Tabanlı (RBAC).** Skor motoru yalnızca mesleki alanları okur. Kimlik bilgileri ayrı kasada, cinsiyet ve yaş grubu erişimi kısıtlı `denetim_adillik_tablosu` içindedir (B6). |
| 6 | **Soyağacı** | Kaynak (`PDF/Word özgeçmiş`, `Platform formu`, `İlan metni`) → Ayrıştırma ve PII Maskeleme → Lakehouse Bronze/Silver → MDM Standardizasyon (`okul_id`, `sirket_id`) → Gold (`aday_basvuru_ozellik_seti`) → Sabit Kurallı Skorlama + Maskeli Bulut LLM Özet → E3/E4 Ekranları → E5 İnsan Kararı / E6 Aday İtirazı → onaylanan düzeltme Gold katmanına döner; eski değer düzeltme kaydında kalır. |
| 7 | **Kalite SLA'sı** | **Tazelik:** Başvurudan en geç 60 dk içinde Gold katmanda. **Standardizasyon:** Okul/şirket MDM eşleşme oranı ≥ %95. **Eksik veri kuralı:** Bilinmeyen alanlar `null` olarak saklanır, asla `0` yapılmaz. **PII maskeleme başarısı:** Bulut API öncesi ≥ %99,5 (ihlalde gönderim durdurulur). **Kesinti bildirim süresi:** 4 saat içinde Veri Gözetmeni ve Ürün Müdürüne uyarı. |
| 8 | **Yapay zeka kullanım durumu** | **AB Yapay Zeka Yasası Ek III · Yüksek Riskli (İstihdam).** Skor sabit kuraldır. Büyük dil modeli yalnızca maskelenmiş metinden özet üretir; sağlayıcı veri saklamaz. |

## Uçtan uca soyağacı

Diyagram, verinin kaynaktan insan kararına, itiraza ve izleme paneline kadar yolunu gösterir.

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

- **“Ele” terimini “uygun değil” diye tanımlamayacağız.** Yetkinlik dışı nedenleri de barındırır.
- **Eşleşmeyen okul ve şirket adlarını silmeyeceğiz.** `null` olarak işaretlenir ve skoru etkilemez; yeni ya da yurt dışı okullar cezalandırılmaz.

## Varsayımlarımız

- İşKöprüsü mevcut veri altyapısı üzerinde ek bir kurumsal veri ambarı lisansı gerektirmeden açık kaynaklı Lakehouse (ör. Iceberg/Delta) ve hafif bir MDM referans sözlüğü kurabilir.
- Okul ve şirket ana veri sözlüğü başlangıçta YÖK ve MERSİS/resmî kurum listelerinden oluşturulup çeyreklik olarak Veri Gözetmeni tarafından güncellenir.
- Bulut LLM sağlayıcısı ile gönderilen maskeli özgeçmiş metinlerinin eğitimde kullanılmayacağına ve loglanmayacağına dair Veri İşleme Sözleşmesi (DPA) imzalanmıştır.
