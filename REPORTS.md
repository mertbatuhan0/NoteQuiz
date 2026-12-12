# database.py ne işe yarıyor? 12/12/2026

Bu dosyanın görevi, uygulamayı PostgreSQL veritabanına bağlamak.

- **`load_dotenv` ve `DATABASE_URL`:** `load_dotenv`, `.env` dosyasını okur. `DATABASE_URL` ise veritabanının adresidir (kullanıcı adı ve şifre dahil). Şifre GitHub'a gitmesin diye kodda değil, `.env` dosyasında tutulur.
- **`engine`:** Veritabanı ile bağlantıları kurar ve yönetir. Telefon hattı gibi düşünülebilir.
- **`SessionLocal`:** Veritabanıyla konuşmak için yeni oturumlar (session) üretir. Veri ekleme ve okuma bu oturumla yapılır, iş bitince oturum kapatılır.
- **`Base`:** Tablo sınıflarının türediği ana sınıftır. SQLAlchemy, `Base`'den türeyen sınıfları tablo olarak tanır. Türemeyen bir sınıf sıradan bir Python sınıfı olarak kalır.