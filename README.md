# Northman Nutrition API Backend

Secure proxy server for USDA FoodData Central API that keeps your API key private.

## 🚀 Deploy to Vercel (FREE - Takes 3 Minutes)

### Step 1: Create GitHub Repository for Backend

1. Go to [github.com](https://github.com)
2. Click **"+"** → **"New repository"**
3. Name: `northman-nutrition-api`
4. Make it **Public**
5. Click **"Create repository"**

### Step 2: Upload Backend Files

1. In your new repo, click **"uploading an existing file"**
2. Drag these 3 files from the `backend` folder:
   - `api/nutrition.js`
   - `vercel.json`
   - `package.json`
3. Click **"Commit changes"**

### Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** → **"Continue with GitHub"**
3. Click **"Import Project"**
4. Select your `northman-nutrition-api` repository
5. Click **"Deploy"**
6. Wait 30 seconds... ✅ **DEPLOYED!**

### Step 4: Add Your API Key (CRITICAL!)

1. In Vercel, go to your project
2. Click **"Settings"** → **"Environment Variables"**
3. Add:
   - **Key:** `USDA_API_KEY`
   - **Value:** `Vkaf2nXGSHFBOUBnNVrXK0tOOSJ11CgzLcPQ8btV`
4. Click **"Save"**
5. Go to **"Deployments"** → Click **"..."** → **"Redeploy"**

### Step 5: Get Your API URL

After deployment, you'll see:
```
✅ Your API is live at: https://northman-nutrition-api.vercel.app
```

**Your nutrition search endpoint:**
```
https://northman-nutrition-api.vercel.app/api/nutrition?query=chicken%20breast
```

**Copy this URL** - you'll need it for the Northman app!

---

## 🧪 Test Your API

Open in browser:
```
https://YOUR-PROJECT.vercel.app/api/nutrition?query=chicken
```

Should return JSON with food data!

---

## 🔐 Security

✅ API key stored securely in Vercel environment variables  
✅ Never exposed in public code  
✅ CORS enabled so your app can call it  
✅ FREE forever (Vercel hobby tier)  

---

## 📊 What This Does

When your Northman app searches for food:
1. App calls YOUR Vercel endpoint
2. Vercel server adds your USDA API key
3. Vercel calls USDA FoodData Central
4. Returns complete nutrition data (30+ nutrients!)
5. Your key stays 100% secure

---

## 🆘 Troubleshooting

**"API key not configured"**
- Go to Vercel Settings → Environment Variables
- Make sure `USDA_API_KEY` is set
- Redeploy after adding it

**"CORS error"**
- Make sure you redeployed after adding the API key
- Check the URL is exactly right

**"500 error"**
- Check Vercel logs (Functions tab)
- API key might be wrong
- USDA might be down (rare)

---

## 💪 Next Step

Once deployed, update your Northman app's `index.html` with your Vercel URL!
