 const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// মিডলওয়্যার সেটআপ
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// পাবলিক ফোল্ডারটি স্ট্যাটিক হিসেবে যুক্ত করা (যাতে HTML, CSS, JS ফাইলগুলো ব্রাউজার পায়)
app.use(express.static('public'));

// রুট বা হোম পেজ রিকোয়েস্টের জন্য
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// অ্যাডমিন পেজ রিকোয়েস্টের জন্য (যদি আলাদা ফাইল থাকে)
app.get('/admin', (req, res) => {
    res.sendFile(__dirname + '/public/admin.html');
});

// আপনার প্রজেক্টের অন্যান্য কনফিগারেশন বা এপিআই রাউটগুলো এখানে থাকবে
let appConfig = {
    adminPassword: "sabbir123",
    targetUrl: ""
};

app.post('/api/admin/config', (req, res) => {
    const { password } = req.body;
    if (password === appConfig.adminPassword) {
        res.json(appConfig);
    } else {
        res.status(401).json({ success: false, message: "Unauthorized" });
    }
});

app.post('/api/admin/update-config', (req, res) => {
    const { password, targetUrl } = req.body;
    if (password !== appConfig.adminPassword) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    if (targetUrl) {
        appConfig.targetUrl = targetUrl;
    }
    res.json({ success: true, message: "Settings updated successfully" });
});

// সার্ভার রান করানো
app.listen(PORT, () => {
    console.log(`Server running live on port ${PORT}`);
});