# 📊 BIST Takip Pro — Kurulum ve Yayınlama Rehberi

## Bu nedir?
Canlı borsa verileri, AI analiz, haberler ve alarm sistemi olan profesyonel bir BIST takip aracı.
Bilgisayardan ve telefondan erişilebilir.

---

## 🚀 5 DAKİKADA YAYINLA (Vercel ile — ÜCRETSİZ)

### ADIM 1: GitHub hesabı aç
1. https://github.com adresine git
2. "Sign up" tıkla
3. E-posta, şifre, kullanıcı adı gir
4. Hesabını doğrula

### ADIM 2: Bu projeyi GitHub'a yükle
1. GitHub'da sağ üstte "+" butonuna tıkla → "New repository"
2. Repository name: `bist-pro` yaz
3. "Public" seç
4. "Create repository" tıkla
5. Açılan sayfada "uploading an existing file" linkine tıkla
6. Bu klasördeki TÜM dosyaları sürükleyip bırak:
   - `package.json`
   - `vite.config.js`
   - `index.html`
   - `src/main.jsx`
   - `src/App.jsx`
7. "Commit changes" tıkla

### ADIM 3: Vercel'e bağla
1. https://vercel.com adresine git
2. "Sign Up" → "Continue with GitHub" tıkla
3. GitHub hesabınla giriş yap
4. "Add New..." → "Project" tıkla
5. "bist-pro" reposunu bul, "Import" tıkla
6. Framework Preset: "Vite" seç (otomatik algılar)
7. "Deploy" tıkla
8. 1-2 dakika bekle...
9. ✅ Canlı! Sana bir link verecek: `bist-pro.vercel.app`

### ADIM 4: Telefondan aç
1. Telefonunda tarayıcıyı aç
2. `bist-pro.vercel.app` adresine git
3. iPhone: Paylaş → "Ana Ekrana Ekle"
   Android: Menü → "Ana ekrana ekle"
4. Artık uygulama gibi açılır!

---

## 💻 BİLGİSAYARDA MASAÜSTÜ KISAYOLU

### Chrome'da:
1. `bist-pro.vercel.app` adresine git
2. Sağ üstte ⋮ menüsünden "Kısayol oluştur" tıkla
3. "Pencere olarak aç" kutusunu işaretle
4. "Oluştur" tıkla
5. Masaüstünde ikon belirir, tıklayınca uygulama gibi açılır

### Edge'de:
1. Siteye git
2. ⋯ → "Uygulamalar" → "Bu siteyi uygulama olarak yükle"

---

## 🔄 GÜNCELLEME NASIL YAPILIR?
1. Claude'dan yeni bir App.jsx dosyası iste
2. GitHub'daki `src/App.jsx` dosyasını aç
3. Kalem ikonuna tıkla (Edit)
4. İçeriği yapıştır
5. "Commit changes" tıkla
6. Vercel otomatik günceller (1-2 dk)

---

## ❓ SIKÇA SORULAN SORULAR

**Ücretli mi?**
Hayır! GitHub ve Vercel ücretsiz. Sınırsız ziyaretçi.

**Özel domain kullanabilir miyim?**
Evet! Vercel'de Settings → Domains kısmından kendi domaininizi ekleyebilirsiniz.

**Veri nereden geliyor?**
Yahoo Finance API'den canlı olarak. AI analiz Claude API'den.

**Telefondan bildirim gelir mi?**
Şu an tarayıcı açıkken alarmlar çalışır. Push notification eklemek isterseniz söyleyin.
