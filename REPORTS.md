# database.py ne işe yarıyor? 


Bu dosyanın görevi, uygulamayı PostgreSQL veritabanına bağlamak.

- 13/12/2026
- **`load_dotenv` ve `DATABASE_URL`:** `load_dotenv`, `.env` dosyasını okur. `DATABASE_URL` ise veritabanının adresidir (kullanıcı adı ve şifre dahil). Şifre GitHub'a gitmesin diye kodda değil, `.env` dosyasında tutulur.
- **`engine`:** Veritabanı ile bağlantıları kurar ve yönetir. Telefon hattı gibi düşünülebilir.
- **`SessionLocal`:** Veritabanıyla konuşmak için yeni oturumlar (session) üretir. Veri ekleme ve okuma bu oturumla yapılır, iş bitince oturum kapatılır.
- **`Base`:** Tablo sınıflarının türediği ana sınıftır. SQLAlchemy, `Base`'den türeyen sınıfları tablo olarak tanır. Türemeyen bir sınıf sıradan bir Python sınıfı olarak kalır.


- 16/12/2026
- Model = Base'den miras alır + __tablename__ + kolonlar (Column).
- get_db + yield: her istek için session açar, iş bitince kapatır. 
- Depends(get_db) yazılır, get_db() değil.
- POST: Notes(...) ile yeni nesne üret → add → commit → refresh → return.
- PUT ve DELETE: query(...).filter(...).first() ile var olanı bul, yoksa 404 (HTTPException), sonra değiştir/sil ve commit.
- Ayrım: query = ara, Notes(...) = yeni üret.
- /notes/{note_id}: id her satırın benzersiz kimliği olduğu için doğru notu bulmak ve silmek/güncellemek için kullanılır.