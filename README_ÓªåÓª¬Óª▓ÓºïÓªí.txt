ধাপ ১ — Google Sheet ও Apps Script (আগে এটা)
 ১) নতুন Google Sheet খুলুন (যে Gmail-এ কোড চান, সেই অ্যাকাউন্ট হলে ভালো)।
 ২) Extensions → Apps Script → apps-script/Code.gs-এর পুরো কোড পেস্ট করে Save।
 ৩) কোডের একদম ওপরে ADMIN_USER, ADMIN_PASSWORD ও AGENT_PIN আছে (nmsadmin / password / 101010) — এখানে বদলান। setup ফাংশন একবার Run করুন।
 ৪) Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → Deploy। /exec দিয়ে শেষ হওয়া লিংক কপি করুন।
 ৫) js/config.js-এ formUrl:'' -এর ভেতরে লিংকটি বসান।

ধাপ ২ — GitHub ও Vercel
 ১) নতুন রিপো: sojol_member। এই ফোল্ডারের সব ফাইল ফোল্ডার ঠিক রেখে আপলোড করুন।
 ২) Vercel-এ রিপো ইমপোর্ট করুন, প্রজেক্ট নাম sojolmember।
    অন্য নাম নিলে index.html (og:image) ও js/config.js (site) -এ লিংক বদলান।

ধাপ ৩ — ভোটার তালিকা
 সাইট → এজেন্ট → অ্যাডমিন → লগইন → "ভোটার তালিকা আপলোড" থেকে JSON ফাইল দিন।

সতর্কতা: ভোটার JSON ফাইল কখনো GitHub-এ আপলোড করবেন না।
