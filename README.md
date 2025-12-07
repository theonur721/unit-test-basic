# EXPECT:

- Elemenlerin beklenilidği şekilde çalışıp çalışmadığını kontrole der,
- Elementin beklendiği şekilde davranıp davranmadğını kontrol etmek için fonksiyonlar sunar > Matchers(eşleştirici),
- Matcherler element üzerindeki beklentimizi belirtir,
- https://github.com/testing-library/jest-dom

# Unit Test Yöntemleri

- TDD (test-driven development):
- - önce test yazılır sonra test edilen özellikler geliştirilir
- - testleri yazmak bir yük gibi gelmez

- BDD (behaviour-driven development):
- Önce özellik geliştitirlir sonra testi yazılır

---

## Unit-test-basic

## Bu Projede Yapılanlar

### 1️⃣ App Bileşeni Testi

- "Unit-Test" başlığının ekranda görünüp görünmediği test edildi.

### 2️⃣ Button Bileşeni Testi

- Başlangıçta arka plan renginin **kırmızı** olduğu doğrulandı.
- İlk metnin **"Maviye çevir"** olduğu kontrol edildi.
- Tıklama sonrası:
  - Rengin **maviye** döndüğü,
  - Metnin **"Kırmızıya çevir"** olarak değiştiği test edildi.

### 3️⃣ SendForm Bileşeni Testi

- Başlangıçta "Gönder" butonunun **devre dışı (disabled)** olduğu doğrulandı.
- Checkbox işaretlendiğinde butonun **aktif (enabled)** olduğu test edildi.

### 4️⃣ Counter Bileşeni Testleri

- Sayacın başlangıç değerinin **0** olduğu test edildi.
- "Arttır" butonuna her tıklamada sayacın artıp artmadığı doğrulandı.
- "Azalt" butonuna tıklandığında sayacın değerinin azaldığı kontrol edildi.
# unit-test-basic
