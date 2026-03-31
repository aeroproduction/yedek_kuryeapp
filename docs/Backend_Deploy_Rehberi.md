# Backend Deploy Rehberi

## 1. Temel Mantik

Back end kodunu GitHub'a push etmek, bagimliliklari otomatik olarak sunucuya kurmaz.

Normal akista su olur:

1. Kod repoya push edilir
2. Sunucu repoyu ceker
3. `backend/` klasorunde bagimliliklar kurulur
4. Uygulama baslatilir

## 2. Sunucuda Kurulum

Sunucuda back end icin tipik komutlar:

```bash
cd backend
npm ci
npm run build
npm start
```

Gelistirme ortaminda istersen `npm install` da kullanilabilir, ama sunucuda genelde `npm ci` daha dogrudur.

## 3. Neden `npm ci`

`npm ci` avantajlari:

- `package-lock.json` ile birebir uyumlu kurulum yapar
- daha tutarli sonuc verir
- CI/CD ve production ortami icin daha uygundur

## 4. `node_modules` Push Edilir mi

Hayir, edilmemelidir.

Nedenleri:

- repo gereksiz buyur
- farkli isletim sistemlerinde sorun cikarabilir
- temiz deploy mantigini bozar

Bu nedenle `node_modules` klasoru genelde `.gitignore` icinde olur.

## 5. Codespace Icindeki Kurulum Ne Demek

Bu ortamda ben `npm install` calistirirsam paketler sunucuya degil, mevcut gelistirme ortamina kurulur.

Yani burada:

- konum: `backend/node_modules`
- ortam: GitHub Codespace
- amac: local gelistirme ve test

Bu kurulum, senin gercek production sunucundaki kurulumun yerine gecmez.

## 6. Production Sunucuda Ne Olur

Production ortami ayri bir makinedir.
Orada da tekrar kurulum gerekir.

Tipik akis:

1. Sunucu repoyu ceker
2. `cd backend`
3. `npm ci`
4. `.env` ayarlari yapilir
5. servis baslatilir

## 7. PM2 ile Calistirma Ornegi

```bash
cd backend
npm ci
npm run build
pm2 start dist/server.js --name kuryeapp-backend
pm2 save
```

## 8. Dikkat Edilecek Noktalar

- `.env` dosyasini Git'e koyma
- production ortaminda `NODE_ENV=production` kullan
- loglama ve hata takibini bastan dusun
- veritabani eklenecekse baglanti bilgilerini ortam degiskenlerinde tut

## 9. Ozet

Codespace'te yapilan kurulum, sadece bu gelistirme ortami icindir.
Gercek sunucuda bagimliliklar ayrica kurulmalidir.
