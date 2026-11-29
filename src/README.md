# hackathon-site
gangytosslar girin
## Kriz Çözümü

### Kriz 1: Bekleme Listesi ve Yumuşak Çıkış (K-B1)
- **Sıralı Bekleme Listesi & Süreli Hak:** Etkinlik kontenjanı dolduğunda yeni kullanıcılar FIFO (ilk giren ilk çıkar) sırasıyla bekleme listesine alınır ve ekranda *"Önünüzde X kişi var"* göstergesi sunulur. Kontenjanda yer açıldığında sıradaki ilk kişiye tanımlanan süre (jüri testi için 15 sn / 1 dk / 2 dk olarak ayarlanabilir) boyunca katılım hakkı verilir; süre dolduğunda hak otomatik olarak bir sonrakine devredilir.
- **Yumuşak Çıkış (Soft Leave):** Katılımdan ayrılan kullanıcıya **"Hemen Sil"** (yer anında boşaltılır) veya **"Süre Tanı / Beklet"** seçenekleri sunulur. Bekletme seçildiğinde kullanıcının yeri süre dolana kadar rezerve tutulur ve tek tıkla geri dönüş hakkı korunur.

### Kriz 2: Kontenjan Düşürüldü (Overbooking)
- **Şeffaf Aktarım Kuralı (LIFO):** Salon değişikliği nedeniyle kontenjan 50'den 30'a düşürüldüğünde mevcut 42 kayıttan aktif katılımcı sayısı 30 ile sınırlandırılır. Kontenjanı aşan 12 katılımcı, kayıt zamanına göre **en son kayıt olanlardan başlanarak (LIFO)** Kriz 1'de kurulan bekleme listesinin başına aktarılır.
- **Görünür Bilgilendirme:** Etkilenen kullanıcılara hem etkinlik detay sayfasındaki uyarı banner'ında hem de *Etkinliklerim* ekranında bekleme listesi sıraları ve aktarılma gerekçesi şeffaf biçimde gösterilir.