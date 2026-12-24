# Ekran akışı

Ana senaryo soldan sağa ilerler: aday başvurur, işveren inceler ve karar verir, aday sonucu görür ve gerekirse itiraz eder.

```mermaid
flowchart LR
  E1[E1 Giriş] --> E2[E2 Başvuru ve aydınlatma]
  E1 --> E3[E3 Sıralama]
  E1 --> E7[E7 İzleme paneli]
  E2 --> E6[E6 Başvurum ve itiraz]
  E2 -.->|Başvuru listeye girer| E3
  E3 -->|İlk 50 ya da henüz incelenmedi| E4[E4 Neden bu skor?]
  E3 -->|İkinci bakış: skor gizli| E4
  E4 --> B{Bilgi eksik mi?}
  B -->|Hayır: tek skor| E5[E5 İnsan kararı]
  B -->|Evet: skor aralığı ve uyarı| E5
  E5 --> G{Gerekçede ayrımcı ifade var mı?}
  G -->|Evet: düzelt ya da uyarıyla kaydet| E5
  G -->|Hayır| E6
  E6 -->|İtiraz| D[E5 İnsan Denetimi Sorumlusu]
  E6 -->|Bilgi düzeltme talebi| D
  D -->|Düzeltme onaylanırsa skor yeniden hesaplanır| Y[Yeni karar]
  D -->|Onaylanmazsa nedeni gerekçeye yazılır| Y
  Y --> E6
  E5 -.->|Karar kaydı| E7
  E6 -.->|İtiraz kaydı| E7
```

Kesikli oklar ekran geçişini değil, kaydın öteki ekranda göründüğünü gösterir. `D` ayrı bir ekran değildir: E5'in, bekleyen bir talep varken İnsan Denetimi Sorumlusu rolüyle kullanılan hâlidir.
