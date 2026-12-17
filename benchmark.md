# ZenithW Web 18.1 — İlk açılış performansı

17 Aralık 2026 · [Referans sürüm](https://github.com/boranseasonnew/zenithw/commit/e7e9e2ac36b44ad56c36df49cd3acbb0c0916ec8) · İngilizce ana sayfa (`/`)

Mobil 4G benzetiminde ilk içerik **664 ms**, en büyük içerik **716 ms** daha erken göründü. İlk açılışta aktarılan veri her iki profilde de **288.306 bayt (%37,4)** azaldı.

En tutarlı kazanım veri miktarında görüldü. Süre aralıkları örtüşüyor ve en yavaş mobil LCP ölçümü optimize edilmiş sürümde kaydedildi (5,068 sn). Üç tekrardan elde edilen ortancalar, canlı sitede aynı hızlanmanın görüleceğini garanti etmiyor.

## Önce ve sonra

| Metrik | Önce | Sonra | Ortanca farkı |
|---|---:|---:|---:|
| Mobil FCP | 2,732 sn | 2,068 sn | −%24,3 |
| Mobil LCP | 3,832 sn | 3,116 sn | −%18,7 |
| Masaüstü FCP | 0,300 sn | 0,296 sn | −%1,3 |
| Masaüstü LCP | 0,632 sn | 0,496 sn | −%21,5 |
| HTTP istekleri | 27 | 26 | −1 istek |
| Aktarılan veri | 770.995 B | 482.689 B | −%37,4 |

## Logo ve dil paketinin ayrı etkileri

Hücrelerde ortanca ve köşeli parantez içinde en düşük–en yüksek değer yer alıyor. İstek sayısı ve bayt miktarı her satırın üç tekrarında da aynıydı.

| Profil | Değişiklik | FCP (ms) | LCP (ms) | CLS | İstek | Bayt |
|---|---|---:|---:|---:|---:|---:|
| Mobil | Önce | 2732 [2524–3176] | 3832 [3420–4060] | 0,001821 [0,001307–0,001821] | 27 | 770.995 |
| Mobil | Yalnızca logo | 2656 [1576–2832] | 3756 [2908–4880] | 0,001627 [0,001307–0,001821] | 26 | 674.304 |
| Mobil | Logo + dil paketi | 2068 [1832–3432] | 3116 [3004–5068] | 0 [0–0,000547] | 26 | 482.689 |
| Masaüstü | Önce | 300 [208–364] | 632 [492–1016] | 0,000386 [0,000270–0,003992] | 27 | 770.995 |
| Masaüstü | Yalnızca logo | 248 [216–324] | 652 [588–748] | 0,003992 [0,000386–0,003992] | 26 | 674.304 |
| Masaüstü | Logo + dil paketi | 296 [268–460] | 496 [452–808] | 0,000270 [0,000270–0,000270] | 26 | 482.689 |

FCP ilk içeriğin, LCP en büyük içerik öğesinin görünme süresini ölçer. CLS beklenmeyen yerleşim kaymalarını gösteren birimsiz puandır. Üçünde de düşük değer daha iyidir.

### Bulgular

- **Logo** — Lavanta teması eski görseli gizliyor. 512×512 PNG (96.566 B) kayıpsız WebP’ye (30.670 B) dönüştürüldü. Gizli görselin yüklenmesi ertelenince ilk açılışta iki dosya da istenmedi. Toplam aktarım 96.691 B azaldı. Menüdeki SVG korundu.
- **Dil paketi** — Ana sayfa ve indirme panelleri için gereken çeviriler ayrı paketlendi. Yalnızca logo değişikliğine kıyasla toplam aktarım 191.615 B daha azaldı. Bu adım istek sayısını değiştirmedi.
- **Fontlar** — 18 ölçümün 17’sinde LCP öğesi Archivo ile çizilen `.zenith-mark` yazısıydı. Bir mobil ölçümde öğenin sınıfı boştu. Ayrı denemede Archivo Latin ön yüklemesi mobil ortanca FCP’yi 1,708 sn’den 2,088 sn’ye çıkardı. Geist Mono’yu ertelemek yaklaşık 72 kB tasarruf sağladı ancak servisler panelinde yaklaşık 5 px kayma yarattı. İki değişiklik de son sürümden çıkarıldı.

## Ölçüm yöntemi

- Microsoft Edge Chromium 159.0.4402.55, Playwright Core ve yerel HTTP sunucusu kullanıldı. Metin dosyaları gzip ile sıkıştırıldı.
- Mobil ekran 390 × 844, DPR 2, 120 ms gecikme, 1,6 Mbps indirme, 0,8 Mbps yükleme ve 4× CPU yavaşlatma ile çalıştı. Masaüstü ekran 1440 × 900, DPR 1 ile ağ ve CPU kısıtlaması olmadan çalıştı.
- Her açılışta yeni tarayıcı bağlamı oluşturuldu ve HTTP önbelleği kapatıldı. Sürüm sırası her turda değişti. Isınma turları çıkarıldıktan sonra 2 profil × 3 sürüm × 3 tekrar olmak üzere 18 ölçüm değerlendirildi.
- Sayfa, dil paketi ve fontlar hazır olduktan 1.450 ms sonra kayıt kapatıldı. Favicon dahil HTTP istekleri sayıldı. Aktarım miktarı DevTools protokolündeki `Network.loadingFinished.encodedDataLength` değerlerinin toplamıdır.

### Canlı siteyle karşılaştırma sınırı

Önceki tek bulut noktasından alınan canlı ölçümde mobil FCP 4,12 sn, LCP 4,81 sn idi. Masaüstünde aynı değerler 2,91 sn ve 3,00 sn idi. Yerel test CDN, TLS ve uzak bağlantı kurulumunu kapsamıyor. Yüzdeler yalnızca aynı yerel koşullardaki ölçümlerden hesaplandı. Canlı ölçüm de yerel deney de gerçek kullanıcı verisi sunmuyor.

## Tekil ölçümler

Her turda sürümler farklı sırayla çalıştırıldı. "Logo + dil" satırları yayın için hazırlanan sürümü gösterir. Sonuçları karşılaştırmak için referans commit ile bu değişikliği içeren sürümü ayrı klasörlerde aynı HTTP sunucusu ve yukarıdaki profillerle çalıştırın. Her profilde bir ısınma turunun ardından üç soğuk açılış kaydedin.

| Profil | Tur | Sürüm | FCP (ms) | LCP (ms) | CLS | İstek | Bayt |
|---|---:|---|---:|---:|---:|---:|---:|
| Masaüstü | 1 | Önce | 208 | 492 | 0,000386 | 27 | 770995 |
| Masaüstü | 1 | Yalnızca logo | 216 | 652 | 0,003992 | 26 | 674304 |
| Masaüstü | 1 | Logo + dil | 296 | 496 | 0,000270 | 26 | 482689 |
| Mobil | 1 | Önce | 2524 | 3420 | 0,001821 | 27 | 770995 |
| Mobil | 1 | Yalnızca logo | 2832 | 4880 | 0,001307 | 26 | 674304 |
| Mobil | 1 | Logo + dil | 1832 | 3116 | 0,000547 | 26 | 482689 |
| Masaüstü | 2 | Yalnızca logo | 324 | 588 | 0,000386 | 26 | 674304 |
| Masaüstü | 2 | Logo + dil | 460 | 808 | 0,000270 | 26 | 482689 |
| Masaüstü | 2 | Önce | 300 | 632 | 0,000270 | 27 | 770995 |
| Mobil | 2 | Yalnızca logo | 1576 | 2908 | 0,001821 | 26 | 674304 |
| Mobil | 2 | Logo + dil | 2068 | 3004 | 0,000000 | 26 | 482689 |
| Mobil | 2 | Önce | 3176 | 4060 | 0,001307 | 27 | 770995 |
| Masaüstü | 3 | Logo + dil | 268 | 452 | 0,000270 | 26 | 482689 |
| Masaüstü | 3 | Önce | 364 | 1016 | 0,003992 | 27 | 770995 |
| Masaüstü | 3 | Yalnızca logo | 248 | 748 | 0,003992 | 26 | 674304 |
| Mobil | 3 | Logo + dil | 3432 | 5068 | 0,000000 | 26 | 482689 |
| Mobil | 3 | Önce | 2732 | 3832 | 0,001821 | 27 | 770995 |
| Mobil | 3 | Yalnızca logo | 2656 | 3756 | 0,001627 | 26 | 674304 |
