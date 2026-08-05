 const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let appConfig = {
    targetUrl: "https://www.7j777.bet/m/home",
    houseEdge: 0.01,
    adminPassword: "sabbir123"
};

// 🚀 1. Signal API
app.get('/api/get-signal', (req, res) => {
    const E = Math.pow(2, 52);
    const h = Math.floor(Math.random() * E);
    
    let multiplier = Math.floor((100 * E - h) / (E - h)) / 100;
    multiplier = Math.max(1.00, multiplier); 
    
    if (Math.random() < appConfig.houseEdge) {
        multiplier = 1.00;
    }

    let finalMultiplier = multiplier.toFixed(2) + "x";
    let colorHex = "";
    let colorClass = "";
    
    if (multiplier < 2.00) {
        colorClass = "text-6xl font-black text-[#EF4444] tracking-tight drop-shadow-[0_0_20px_rgba(239,68,68,0.6)] z-10 my-1 pop-in";
        colorHex = "#EF4444";
    } else if (multiplier >= 2.00 && multiplier < 3.00) {
        colorClass = "text-6xl font-black text-[#A855F7] tracking-tight drop-shadow-[0_0_20px_rgba(168,85,247,0.6)] z-10 my-1 pop-in";
        colorHex = "#A855F7";
    } else if (multiplier >= 3.00 && multiplier < 10.00) {
        colorClass = "text-6xl font-black text-[#00FF66] tracking-tight drop-shadow-[0_0_20px_rgba(0,255,102,0.6)] z-10 my-1 pop-in";
        colorHex = "#00FF66";
    } else {
        colorClass = "text-6xl font-black text-[#FFD700] tracking-tight drop-shadow-[0_0_25px_rgba(255,215,0,0.8)] z-10 my-1 pop-in";
        colorHex = "#FFD700";
    }

    res.json({
        multiplier: finalMultiplier,
        colorHex: colorHex,
        colorClass: colorClass,
        activeUrl: appConfig.targetUrl
    });
});

// 🔐 Admin Login API
app.post('/api/admin/login', (req, res) => {
    const { password } = req.body;
    if (password === appConfig.adminPassword) {
        res.json({ success: true, message: "Login successful!" });
    } else {
        res.status(401).json({ success: false, message: "Wrong Password!" });
    }
});

// 🛠️ Admin Panel Config API
app.post('/api/admin/config', (req, res) => {
    const { password } = req.body;
    if (password === appConfig.adminPassword) {
        res.json(appConfig);
    } else {
        res.status(401).json({ success: false, message: "Unauthorized!" });
    }
});

// 🛠️ Update Config API
app.post('/api/admin/update-config', (req, res) => {
    const { password, targetUrl } = req.body;
    
    if (password !== appConfig.adminPassword) {
        return res.status(401).json({ success: false, message: "Unauthorized!" });
    }

    if (targetUrl) {
        appConfig.targetUrl = targetUrl;
    }

    res.json({ success: true, message: "Settings updated successfully!", appConfig });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running live at: http://localhost:${PORT}`);
});