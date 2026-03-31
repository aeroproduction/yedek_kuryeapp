# Backend

Bu klasor, `kuryeapp` icin ayri bir back end servis iskeleti icerir.

## Yapi

- `src/config`: ortam degiskenleri
- `src/modules`: is alani bazli moduller
- `src/routes`: ortak route kayitlari
- `src/middlewares`: hata yonetimi

## Ilk kurulum

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Sunucu varsayilan olarak `http://localhost:4000` adresinde calisir ve mobil uygulamanin bekledigi `/api` taban yolunu kullanir.
