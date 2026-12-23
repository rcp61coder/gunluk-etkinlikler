# Günlük etkinlik listesi

`program.json`, Günlük Android uygulamasının her açılışta çektiği listedir. `foto/` klasöründe kartların fotoğrafları durur.

## Günlük yenileme

1. **Günler:** `gunler` bugünden başlayan 7 gün olsun. Geçmiş günlerin etkinliklerini, `one` ve `hazir` kayıtlarını sil. Uzak tarihli (`ileri: 1`) kayıtlar tarihi geçene kadar kalır.
2. **Araştır:** Her gün için yeni etkinlik ara, var olanların saatini ve iptalini kontrol et. Önce İstanbul Anadolu yakası, sonra Avrupa yakasının öne çıkanları.
   - Konser, sahne: konserbilet.com/takvim, kadikoy.com/etkinlikler, sehirtiyatrolari.ibb.istanbul/takvim, biletinial.com
   - Sinema: sinemalar.com salon sayfaları. Futbol, basketbol, motor sporları: sporekrani.com gün ve branş sayfaları
   - Futbolda yalnız Türkiye'ye bakma: Premier Lig, La Liga, Serie A, Bundesliga, Ligue 1, Avrupa kupaları (Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi) ve Suudi Arabistan gibi ilgi çeken lig ve kupalar da girsin. Önümüzdeki 7 günün sporekrani.com sayfasını tek tek aç; Türkiye'de yayını olan bu maçların hepsini ekle. Lig arasındaysa dönüş haftasını kaçırma
   - Formula 1, MotoGP, WRC, Dakar: resmî takvimler. Yarış haftasında antrenman, sıralama ve yarışı ayrı kayıt yap
   - Dizi ve platform: o gün yayına girenler. Film: her gün en az iki yeni öneri, öncekileri tekrarlama
   - Aklına gelen yeni türler: sergi, atölye, pazar, festival, koşu, gökyüzü olayı, ücretsiz etkinlik
3. **Doğrula:** Yalnız kaynakta gördüğün saat, yer, kanal ve ücreti yaz. Bilinmeyeni `nt` içinde söyle, uydurma. Saatler Türkiye saatidir.
4. **Denetle:** `node denetle.mjs /tmp/eski-program.json`. Hata varken gönderme. İptal olan etkinlik için `--sil=id`.
5. `guncelleme` alanına şimdiki UTC zamanını, `not` alanına bilgilerin tarihini yaz.

## Alanlar

| Alan | Anlamı |
|---|---|
| `id` | Kalıcı ve tekil, yalnız a-z ve 0-9. Aynı etkinliğin `id` değeri asla değişmez, başka etkinliğe verilmez |
| `gun`, `t` | Tarih ve seçilebilir saatler (sıralı) |
| `c` | tiyatro, sinema, futbol, basketbol, motor, konser, standup, cocuk, opera, gezi, evde, film |
| `y` | anadolu, avrupa, ev |
| `n`, `kisa`, `v`, `p`, `a` | Ad, vitrindeki kısa ad, yer ya da kanal, ücret, açıklama |
| `k` | git, izle |
| `s`, `h` | Saati serbest etkinlik (`s: 1`) ve görünen açık saatler |
| `d` | Süre, dakika |
| `nt`, `l` | Uyarı notu ve kaynak bağlantısı |
| `f` | `foto/` içindeki fotoğraf; yazılmazsa `id` kullanılır |
| `ileri` | "Takvimde" bölümündeki uzak tarihli etkinlik; saati bilinmiyorsa `t` ve `k` boş |

`one`: günün 3–5 vitrin etkinliği ve kısa nedeni. `hazir`: günlük hazır planlar.

## Fotoğraflar

Yalnız serbest lisanslı fotoğraf (CC BY 2.0, Open Images), 560x700 JPEG. Fotoğrafçı ve kaynak `foto` alanına yazılır. Afiş, logo ya da etkinliğin sanatçısı sanılabilecek yüz kullanma. Var olan fotoğrafı silme.

## Kent Lokantası menüsü

`menu` alanı: `gun` (menünün tarihi), `y` (yemekler, dizi), `kcal`, `fiyat`, `l` (resmî tesis sayfası), `x` (resmî X hesabı). Menü yalnız tarihi açıkça yazan bir kaynaktan alınır. Bulunamazsa `gun` ve `y` değişmez; uygulama tarihi bugün olmayan menüyü göstermez. Yazarken `guncelleme` de ilerletilir.
