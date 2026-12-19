# valencrm.com yayın adımları

Depo: github.com/fztg2h6ztt-debug/valencrm-site (kod gönderildi, derleme başarılı). Sitenin açılması için aşağıdaki adımlar Salih'te.

## 1. GitHub (3 adım)
1. Depo > Settings > General > en altta "Change repository visibility" > Public. (Ücretsiz GitHub'da Pages için gerekli; depoda gizli anahtar yok.)
2. Settings > Pages > Build and deployment > Source: **GitHub Actions**.
3. Aynı sayfada Custom domain: **valencrm.com** > Save. DNS (adım 3) oturunca "Enforce HTTPS" kutusunu işaretle.

## 2. info@valencrm.com (ücretsiz yönlendirme: ImprovMX)
Natro'da e-posta kutusu ücretli (XMail paketleri). Ücretsiz yol: ImprovMX yönlendirmesi.
1. improvmx.com'a sggunaydinn@gmail.com ile ücretsiz kayıt ol.
2. Alan adı olarak valencrm.com ekle, takma ad: **info** → **sggunaydinn@gmail.com**.
3. ImprovMX'in gösterdiği MX ve SPF kayıtlarını Natro'ya gir (aşağıdaki tabloda; panelde farklı değer görürsen paneldekini kullan).
Not: Bu yönlendirme gelen postayı Gmail'e düşürür. info@ adresinden yanıt göndermek istenirse ayrıca Gmail'de "Farklı adresten gönder" ayarı gerekir.

## 3. Natro DNS (Alan adlarım > valencrm.com > DNS yönetimi)
Önce @ ve www için Natro'nun hazır park/yönlendirme kayıtlarını sil. Sonra şunları ekle:

| Tür | Ad | Değer | Öncelik |
|---|---|---|---|
| A | @ | 185.199.108.153 | |
| A | @ | 185.199.109.153 | |
| A | @ | 185.199.110.153 | |
| A | @ | 185.199.111.153 | |
| AAAA | @ | 2606:50c0:8000::153 | |
| AAAA | @ | 2606:50c0:8001::153 | |
| AAAA | @ | 2606:50c0:8002::153 | |
| AAAA | @ | 2606:50c0:8003::153 | |
| CNAME | www | fztg2h6ztt-debug.github.io | |
| MX | @ | mx1.improvmx.com | 10 |
| MX | @ | mx2.improvmx.com | 20 |
| TXT | @ | v=spf1 include:spf.improvmx.com ~all | |

İsteğe bağlı güvenlik: GitHub > (sağ üst profil) Settings > Pages > Add a verified domain > valencrm.com → GitHub'ın verdiği TXT kaydını da Natro'ya ekle.

DNS'in yayılması birkaç dakika ile birkaç saat sürebilir. Bitince Claude siteyi, HTTPS'i, www yönlendirmesini ve iletişim formunu kontrol eder.

## Brevo
Bildirim e-postaları sggunaydinn@gmail.com adresinden gidiyor (Brevo'da doğrulanmış). info@valencrm.com'dan göndermek istenirse Brevo > Senders & Domains > valencrm.com doğrulaması gerekir (ek DNS kayıtları); şimdilik gerekmiyor.

## Yayından önce kontrol edilenler
Salih 2026-12-19'da tahmini içerikleri olduğu gibi kabul etti. Yasal sayfalardaki "Taslak metin" notu avukat kontrolüne kadar duruyor.
