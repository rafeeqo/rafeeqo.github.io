# Rafeeqo — Online Islamic Store (GitHub Pages)

Tasbeeh, Jai Namaz aur Miswak bechne ke liye bilingual (English/Urdu) online store.
Cart + WhatsApp (Cash on Delivery) order system ke saath — koi backend/server nahi chahiye.

## 🚀 GitHub par live karna

1. In sab files ko apni `rafeeqo.github.io` repository ke **root** men daal den
   (yani `index.html` seedha root men ho, kisi sub-folder men nahi).
2. Commit + push kar den `main` branch par.
3. GitHub repo ke **Settings → Pages** men jaake confirm karen "Source: Deploy from branch — main / (root)" set ho.
4. 1-2 minute baad site `https://rafeeqo.github.io` par live ho jayegi.

## ✏️ Sab se pehle yeh 2 kaam karen

### 1. Apna WhatsApp number set karen
`assets/js/script.js` file kholen, sab se upar yeh line milegi:

```js
var WHATSAPP_NUMBER = "923001234567";
```

Ise apne asal WhatsApp Business number se replace karen (country code ke sath, `+` ya spaces ke bagair — e.g. `923001234567`).

Footer men bhi (`index.html` men "WhatsApp:" wale hisse men) yehi number 2 jagah update kar den.

### 2. Products, prices aur icons update karen
Har product `index.html` men ek `<article class="card">` hai. Har card men:
- `data-price` — asal price (Rs.)
- `data-name-en` / `data-name-ur` — product ka naam (dono languages)
- Andar `<h3>` aur `<p class="card-price">` ka text bhi match karna na bhulen

Naye products add karne ke liye ek poora `<article class="card">...</article>` copy karke naya `data-id` (unique) den.

> Filhal products ke liye simple line-art icons use hue hain (asal photos nahi). Agar aap asal product photos lagana chahen to `<div class="card-icon">...</div>` ke andar wala `<svg>` hata kar `<img src="assets/img/apna-photo.jpg" alt="...">` daal den, aur photo `assets/img/` folder men rakh den.

## 🌐 Language toggle kaise kaam karta hai
Har text do baar likha hota hai:
```html
<span class="lang-en">English text</span>
<span class="lang-ur">اردو ٹیکسٹ</span>
```
Naya text add karte waqt hamesha dono spans den, warna wo language switch hone par ghayab ho jayega.

## 🛒 Order kaise aata hai
Customer cart men items daalta hai → apna naam/phone/address bharta hai → "Order on WhatsApp" dabata hai → WhatsApp khulta hai order details ke sath pehle se likhi hui, customer sirf "Send" dabata hai. Payment Cash on Delivery hai.

## 🎨 Design tokens
Colors aur fonts `assets/css/style.css` ke sab se upar `:root{ }` men hain — agar palette change karni ho to wahin se karen.

## 📌 Aage kya add kiya ja sakta hai (jab zaroorat ho)
- Real product photos
- Zyada categories/products
- Google Analytics
- Order confirmation email (iske liye backend ya Formspree jaisi free service chahiye hogi, kyunke GitHub Pages static hai)
