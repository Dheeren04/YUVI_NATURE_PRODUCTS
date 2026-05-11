# 🌿 Yuvi Nature Products

**Eco-Friendly Arecanut Leaf Plates — Website**

---

## 📁 Project Structure

```
yuvinature-products/
├── index.html          ← Main HTML page
├── css/
│   └── styles.css      ← All styling (colors, layout, animations)
├── js/
│   └── main.js         ← JavaScript (scroll reveal, form, mobile nav)
├── api/
│   └── enquiry.js      ← Backend: Vercel serverless function (form handler)
├── package.json        ← Node.js dependencies
├── vercel.json         ← Vercel deployment config
├── .env.example        ← Template for environment variables
├── .gitignore
└── README.md
```

---

## 🚀 How to Run Locally (VS Code)

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2 — Install Vercel CLI
```bash
npm install -g vercel
```

### Step 3 — Install project dependencies
```bash
cd yuvinature-products
npm install
```

### Step 4 — Set up environment variables (optional, for email)
```bash
cp .env.example .env
# Edit .env and add your Gmail credentials
```

### Step 5 — Run locally
```bash
vercel dev
```
Open http://localhost:3000 in your browser ✅

---

## ☁️ How to Deploy on Vercel (Free)

### Step 1 — Push code to GitHub
1. Create a new repo on github.com
2. In your project folder:
```bash
git init
git add .
git commit -m "Initial commit - Yuvi Nature Products website"
git remote add origin https://github.com/YOUR_USERNAME/yuvinature-products.git
git push -u origin main
```

### Step 2 — Connect to Vercel
1. Go to https://vercel.com → Sign in with GitHub
2. Click **"Add New Project"**
3. Import your `yuvinature-products` repo
4. Click **Deploy** — that's it! 🎉

### Step 3 — Add Email Environment Variables (optional)
To receive enquiry emails:
1. Go to your Vercel project → **Settings** → **Environment Variables**
2. Add:
   - `EMAIL_USER` = yuvinatureproducts@gmail.com
   - `EMAIL_PASS` = (your Gmail App Password)
3. Redeploy

---

## 📧 Setting Up Gmail App Password

1. Go to your Google Account → Security
2. Enable **2-Step Verification** (if not already on)
3. Search for **"App Passwords"**
4. Create one for **Mail** → Copy the 16-character password
5. Paste it as `EMAIL_PASS` in Vercel

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| HTML       | Semantic HTML5                      |
| CSS        | Pure CSS3 (no frameworks)           |
| JavaScript | Vanilla JS (ES6+, no frameworks)    |
| Backend    | Node.js + Vercel Serverless Function|
| Email      | Nodemailer + Gmail                  |
| Hosting    | Vercel (Free tier)                  |
| Fonts      | Google Fonts (Playfair + Nunito)    |

---

## 📞 Contact

**Yuvi Nature Products**
- Phone: +91 72591 90104 (Laxminarayana)
- Phone: +91 63601 62325 (Darshan)
- Email: yuvinatureproducts@gmail.com
- Office: No. 48, Muneshwara Layout, Bengaluru – 560058
