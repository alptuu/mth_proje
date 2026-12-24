# Ekran akışı

<!-- Sahibi: Alptuğ. Başlangıç taslağı; belirsiz skor ve itirazın kabulü gibi dalları ekle. PDF için mermaid.live'dan görsel al. -->

```mermaid
flowchart LR
  E1[E1 Giriş] --> E2[E2 Başvuru ve aydınlatma]
  E1 --> E3[E3 Sıralama]
  E2 --> E6[E6 Başvurum ve itiraz]
  E3 --> E4[E4 Neden bu skor?]
  E4 --> E5[E5 İnsan kararı]
  E5 --> E6
  E6 -->|İtiraz: yeni insan kararı| E5
  E6 --> E7[E7 İzleme paneli]
  E5 --> E7
```
