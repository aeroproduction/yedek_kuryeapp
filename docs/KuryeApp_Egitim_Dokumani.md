# KuryeApp Egitim Dokumani

## 1. Proje Ozeti

Bu repo iki ana parca mantigiyla ilerler:

- Mobil uygulama: Expo ve React Native ile yazilmis istemci
- Back end: `backend/` klasoru altinda ayri calisan Express ve TypeScript servisi

Onemli nokta:
Expo Go uygulamasi back end servisini kendiliginden baslatmaz. Mobil uygulama ve back end iki ayri surec olarak calisir.

## 2. Klasor Yapisi

### Mobil taraf

- `src/screens`: ekranlar
- `src/navigation`: uygulama gecisleri
- `src/services/api.ts`: mobil uygulamanin API cagrilari
- `src/store`: istemci durum yonetimi

### Back end tarafi

- `backend/src/config`: ortam degiskenleri
- `backend/src/domain`: temel domain tipleri
- `backend/src/modules`: moduler is alani klasorleri
- `backend/src/routes`: route toplama alani
- `backend/src/middlewares`: hata yonetimi

## 3. Expo Go ve Back End Iliskisi

Expo Go sadece mobil istemciyi calistirir.
Back end ayrica terminalden baslatilmalidir.

Calisma sekli:

1. Bir terminalde mobil uygulamayi calistirirsin.
2. Baska bir terminalde `backend/` icindeki sunucuyu calistirirsin.
3. Mobil uygulama HTTP uzerinden back end'e baglanir.

## 4. API Baglantisi

Mobil uygulamadaki API baglantisi `src/services/api.ts` dosyasindadir.

Varsayilan baglanti mantigi:

- Android emulator icin: `http://10.0.2.2:4000/api`
- Diger durumlarda: `http://localhost:4000/api`
- Ortam degiskeni varsa: `EXPO_PUBLIC_API_URL`

Gercek cihazda Expo Go kullaniyorsan genelde `localhost` calismaz. Bu durumda bilgisayarinin yerel IP adresini kullanman gerekir.

Ornek:

`EXPO_PUBLIC_API_URL=http://192.168.1.20:4000/api`

## 5. Back End Kurulumu

`backend/` klasorune gec:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Varsayilan port:

`4000`

## 6. Mobil Uygulamayi Calistirma

Repo kokunde:

```bash
npm install
npm start
```

Ardindan Expo Go ile QR kod okutulabilir veya emulator kullanilabilir.

## 7. Ornek Uclar

Back end iskeletinde su ornek uclar hazirdir:

- `GET /api/health`
- `GET /api/restaurant/orders`
- `GET /api/restaurant/orders/:id`
- `POST /api/restaurant/orders`
- `GET /api/courier/availabilities`
- `POST /api/courier/availabilities`

## 8. Gelistirme Prensipleri

Bu projede su prensipleri korumak faydalidir:

- Tek sorumluluk: controller, service ve repository katmanlarini karistirma
- Veri dogrulama: istemciye asla dogrulanmamis veri kabul etme
- Ortam ayarlari: sabit degerleri dogrudan koda gommek yerine `.env` kullan
- Hata yonetimi: tum hatalari tek bir middleware veya merkezi yapiyla ele al
- Modulerlik: siparis, kurye, bildirim gibi alanlari ayri modullerde tut

## 9. Dikkat Edilecek Riskler

- Expo Go ile back end ayni sey degildir
- Gercek cihazda `localhost` kullanmak baglanti hatasina yol acar
- Veritabani eklemeden once repository katmanini korumak gerekir
- Kimlik dogrulama eklenecekse token ve sifre saklama kurallari bastan duzgun tasarlanmalidir

## 10. Onerilen Sonraki Adimlar

1. Back end bagimliliklarini kur
2. Sunucuyu ayaga kaldir
3. `GET /api/health` ile dogrula
4. Mobil uygulamayi back end'e bagla
5. Sonraki adimda kalici veritabani ekle
