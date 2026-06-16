import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Resolve __dirname since we use ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database folder setup
const DB_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'db.json');

// Initial schema database
const defaultData = {
  services: [
    {
      id: "srv-home",
      titleAr: "الإنترنت المنزلي اللاسلكي الفائق",
      titleEn: "Super High-Speed Home Internet",
      descriptionAr: "سرعات فائقة تصل إلى 100 ميجابت وثبات لا مثيل له مع تغطية ممتدة لكافة أرجاء المنزل لضمان تصفح مثالي واستقرار مطلق.",
      descriptionEn: "Unmatched speed and raw stability up to 100 Mbps with wide coverage across your entire home.",
      price: "من 50 ₪ / شهر",
      icon: "Wifi",
      categoryAr: "إنترنت منزلي",
      categoryEn: "Home Internet",
      badgeAr: "الأكثر مبيعاً",
      badgeEn: "Best Seller"
    },
    {
      id: "srv-fiber",
      titleAr: "عروض الفايبر الضوئي (Fiber)",
      titleEn: "Fiber Optic Super Speeds",
      descriptionAr: "اتصال بالإنترنت عبر شبكات الألياف الضوئية بسرعات تحميل ورفع متطابقة وتجربة ألعاب وبث بدقة 4K دون انقطاع.",
      descriptionEn: "Direct high-speed symmetrical fiber optic connections for hyper streaming, low-latency gaming, and downloading.",
      price: "من 75 ₪ / شهر",
      icon: "Cpu",
      categoryAr: "فايبر ضوئي",
      categoryEn: "Fiber Optic",
      badgeAr: "موصى به",
      badgeEn: "Recommended"
    },
    {
      id: "srv-security",
      titleAr: "أنظمة الأمان والحلول الأمنية",
      titleEn: "Security Systems & Solutions",
      descriptionAr: "تصميم وتركيب كاميرات المراقبة الذكية وأنظمة التحكم بالوصول وحلول الإنذار المتكاملة لحماية منشأتك على مدار الساعة.",
      descriptionEn: "Design and deployment of smart security cameras, access control, and advanced alarm systems to protect your business or home.",
      price: "حسب التصميم",
      icon: "ShieldCheck",
      categoryAr: "أنظمة أمنية",
      categoryEn: "Security Solutions",
      badgeAr: "حماية متكاملة",
      badgeEn: "Full Protection"
    },
    {
      id: "srv-corporate",
      titleAr: "شبكات الأعمال والربط البيني",
      titleEn: "Corporate & Dedicated Link Setup",
      descriptionAr: "حلول إنترنت مخصصة للشركات والمؤسسات مع توفير خطوط ربط بين الفروع وسرعات فائقة وعقد حماية متقدم.",
      descriptionEn: "Dedicated corporate internet lines, branch-to-branch VPN connections, high-security frameworks, and custom pricing models.",
      price: "مخصص للشركات",
      icon: "Network",
      categoryAr: "حلول أعمال",
      categoryEn: "Corporate Solutions",
      badgeAr: "مضمون 99.9%",
      badgeEn: "99.9% SLA"
    }
  ],
  ads: [
    {
      id: "ad-1",
      titleAr: "شاهد متجرنا الإلكتروني الجديد!",
      titleEn: "Launch of Shahed Electronic Store!",
      descriptionAr: "تصفح وشراء أحدث الأجهزة والمعدات الخاصة بالشبكات وحلول الأمان عبر متجرنا الرئيسي مباشرة.",
      descriptionEn: "Browse and purchase the latest networking hardware and smart security solutions directly on our store.",
      badgeAr: "زيارة المتجر",
      badgeEn: "Visit Store",
      link: "https://shahednet.rubickservices.com/store",
      active: true
    },
    {
      id: "ad-2",
      titleAr: "عرض مضاعفة السرعة المجاني",
      titleEn: "Speed Doubling Launch Promotion",
      descriptionAr: "اشترك الآن في شبكة الفايبر المتميزة واحصل على ضعف سرعتك مجاناً لأول ثلاثة أشهر من الاشتراك!",
      descriptionEn: "Subscribe to Fiber today and enjoy double the speed for free during your first three months!",
      badgeAr: "عرض مؤقت",
      badgeEn: "Limited Offer",
      link: "",
      active: true
    }
  ]
};

// Check and initial seeding
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), 'utf8');
}

const readDB = () => {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return defaultData;
    }
    const content = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading database:", error);
    return defaultData;
  }
};

const writeDB = (data: any) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error("Error writing database:", error);
  }
};

// Auth middleware helper
const ADMIN_TOKEN = "shahed_token_secure_2026";
const validateAuth = (req: any, res: any, next: any) => {
  const token = req.headers['authorization'];
  if (token === ADMIN_TOKEN) {
    next();
  } else {
    res.status(401).json({ error: "غير مصرح - رمز التحقق غير صالح" });
  }
};

// --- API Endpoints ---

// Get DB
app.get('/api/db', (req, res) => {
  res.json(readDB());
});

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'shahednet_admin_2026') {
    res.json({ success: true, token: ADMIN_TOKEN });
  } else {
    res.status(401).json({ success: false, error: "اسم المستخدم أو كلمة المرور غير صحيحة" });
  }
});

// Update Services (Add or Update)
app.post('/api/services', validateAuth, (req, res) => {
  const service = req.body;
  const db = readDB();
  
  if (!service.id) {
    service.id = "srv-" + Date.now();
    db.services.push(service);
  } else {
    const idx = db.services.findIndex((s: any) => s.id === service.id);
    if (idx !== -1) {
      db.services[idx] = service;
    } else {
      db.services.push(service);
    }
  }
  
  writeDB(db);
  res.json({ success: true, service });
});

// Delete Service
app.delete('/api/services/:id', validateAuth, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  db.services = db.services.filter((s: any) => s.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// Update Advertisement (Add or Update)
app.post('/api/ads', validateAuth, (req, res) => {
  const ad = req.body;
  const db = readDB();
  
  if (!ad.id) {
    ad.id = "ad-" + Date.now();
    db.ads.push(ad);
  } else {
    const idx = db.ads.findIndex((a: any) => a.id === ad.id);
    if (idx !== -1) {
      db.ads[idx] = ad;
    } else {
      db.ads.push(ad);
    }
  }
  
  writeDB(db);
  res.json({ success: true, ad });
});

// Delete Advertisement
app.delete('/api/ads/:id', validateAuth, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  db.ads = db.ads.filter((a: any) => a.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// --- Vite Middleware integration for unified Dev Environment ---
const isProd = process.env.NODE_ENV === 'production';

if (!isProd) {
  // Vite Dev Server Middleware
  import('vite').then(async (viteModule) => {
    const vite = await viteModule.createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Development Server listening at http://localhost:${PORT}`);
    });
  }).catch((err) => {
    console.error("Vite failed to initialize:", err);
  });
} else {
  // Serve built static client apps on production
  // Since server.cjs stays in dist/, server root is process.cwd() or build output folder
  const clientPath = path.resolve(__dirname, './'); // Built assets will compile alongside current directory (dist/)
  app.use(express.static(clientPath));
  
  // SPA fallbacks
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Production Server listening at http://localhost:${PORT}`);
  });
}
