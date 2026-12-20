# Stüdyo 5.1.2 Windows ölçümü

Ryzen 7 5700U, 16 mantıksal işlemci, Windows WebView2 ve yerel debug derlemesi. FFmpeg testsrc2 ile üretilen 16 saniyelik 3840×2160 H.264 videoların AAC sesi ve iki saniyelik anahtar kare aralığı var. Bu sonuçlar farklı donanım, kodek veya uzun projeler için garanti vermez.

| WebView2 | İlk kare | Düşen / toplam kare | Tepe özel bellek | Yaklaşık CPU | 5 aramanın ortancası |
|---|---:|---:|---:|---:|---:|
| Önceki editör 30 FPS | 522 ms | 12 / 242 | 1084 MiB | %14 | 94 ms |
| Yeni editör 30 FPS | 554 ms | 2 / 240 | 806 MiB | %9 | 136 ms |
| Yeni editör 60 FPS | 595 ms | 17 / 481 | 826 MiB | %9 | 242 ms |

İlk kare ölçümü Stüdyo çağrısından loadeddata olayına kadar geçen süredir. Oynatma penceresi 8 saniyedir. CPU oranı açılış ve oynatma boyunca süreç ağacının işlemci süreleri farkından hesaplanır. İşlem sonlanmaları nedeniyle yaklaşık değerdir. Tepe bellek, uygulama ve WebView2 alt süreçlerinin oynatma sonuna kadar örneklenen PrivateMemorySize64 toplamıdır. GPU belleğini ölçmez. Her satır bir çalıştırmadır. 4K zaman çizelgesi kareleri video izlendikçe dolar.

## 60 FPS tekrar testi

İkinci turda ilk kare 509 ms, 479 karede 4 düşüş, tepe 839 MiB ve yaklaşık %9 CPU ölçüldü. Aynı süreçte toplam altı açılış yapıldı. Her kapanıştan 6,5 s sonraki değerler sırasıyla 610, 651, 427, 602, 440 ve 626 MiB oldu. Açılış öncesi 225 MiB ölçüldü. Sürekli artış görülmedi ancak kapanıştan sonra belleğin başlangıç seviyesine döndüğü de doğrulanamadı.

## Dışa aktarma

30 FPS kaynağın 1–7 saniye aralığından ortadaki 2 saniye silindi. FFmpeg 3840×2160, 120 kare ve 4,000 saniyelik H.264 video ile 4,000181 saniyelik AAC ses üretti. Aynı CRF 20 ve veryfast ayarında, 8 kare ileri bakışla 6,47 s ve 1139 MiB, ileri bakış ve B kareleri kapalıyken 4,71 s ve 644 MiB ölçüldü. İkinci ayar sıkıştırma verimini azaltabilir. Bu ayrı işlem ölçümü yalnızca FFmpeg'i kapsar.

## Tekrarlama

Uygulama kapalıyken desktop klasöründen, yanında bin klasörü olan test derlemesiyle çalıştır. Her ölçüm yalıtılmış bir uygulama profili açar. Girdi dosyasını değiştirmez. Sesli bir kaynak kullan.

```powershell
$env:ZENITH_STUDIO_FIXTURE = (Resolve-Path 'ui-test-target/test4k.mp4').Path
node tests/native-smoke.mjs ui-test-target/debug/zenithw-desktop.exe resources/bin
./tests/export-perf.ps1 $env:ZENITH_STUDIO_FIXTURE
Remove-Item Env:ZENITH_STUDIO_FIXTURE
```

