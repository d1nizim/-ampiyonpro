# ŞAMPİYONPRO — Netlify Paket (Black Theme)

Bu paket Netlify üzerinde çalışacak şekilde hazırlanmıştır.

## İçerik
- index.html (frontend)
- style.css (black premium tema)
- script.js (frontend mantığı)
- manifest.json (PWA)
- logo.svg
- netlify/functions/ (serverless backend örnekleri)
  - matchCalendar.js
  - searchMatches.js
  - createBet.js
- infra/schema.sql (Supabase temel tabloları)

## Kullanım
1. ZIP içeriğini Netlify'e sürükle-bırak ile deploy edebilirsiniz (New site -> Deploy from > Drag & Drop).
2. Ortam değişkenleri (Netlify > Site settings > Environment) eklemeniz tavsiye edilir:
   - MATCH_API_KEY = (3rd party sports API key)
   - SUPABASE_URL
   - SUPABASE_KEY
3. Fonksiyonlar `/.netlify/functions/<name>` şeklinde erişilecektir.

## Notlar
- Bu paket demo amaçlı bazı yerlerde sentetik veri kullanır. Prodüksiyon için gerçek maç API sağlayıcısı ve Supabase/DB bağlantısı ekleyin.
- Güvenlik: createBet fonksiyonu gerçek uygulamada auth kontrolü gerektirir.

Kolay gelsin — Zip dosyasını indirip Netlify'e at, deploy tamamlandığında Netlify sana mavi link (site URL) verecek.
