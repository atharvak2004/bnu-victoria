// Royal Style Salon — Premium Edition v2
// Loading splash · Scroll progress · Search modal · Gallery tabs
// Blog · 6-member team · Bridal showcase · Animated counters

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Star, Phone, Mail, MapPin, Menu, X, ChevronDown, ChevronUp,
  ArrowUp, MessageCircle, Clock, Award, Shield, Sun, Moon,
  Calendar, Check, Crown, Sparkles, Heart, Instagram, Facebook,
  Twitter, ChevronRight, Gift, Gem, Search, BookOpen, Users, Bell, Scissors,
  Palette,
  Brush,
  User,
  Droplets,
  Database,
  Lightbulb,
  ScanFace,
  HeartHandshake,
  Globe,
  Clock3,
  BadgeCheck, BellRing, CalendarSync,


} from "lucide-react";

// ─── PALETTE ─────────────────────────────────────────────────────────────────
const G0 = "#c8a951";
const G1 = "#f0d78a";
const G2 = "#a87c2a";
const GL = (deg = 135) => `linear-gradient(${deg}deg, ${G0}, ${G2})`;
const GT = { background: GL(), WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" } as const;

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Smart Salon", href: "#smart-salon" },
  { label: "Services", href: "#services" },
  { label: "AI Smart Salon", href: "#ai-smart-salon" },

];

// ─── SERVICES DATA ────────────────────────────────────────────────────────────
const SVC = {
  "Hair Services": [
    {
      name: "Professional Hair Cutting",
      desc: "Professional haircut and styling tailored to your look.",
      image: "public/split_0_0.png",
    },
    {
      name: "Hair Colour",
      desc: "Premium hair colouring and colour enhancement services.",
      image: "public/split_0_1.png",
    },
    {
      name: "Hair Styling",
      desc: "Everyday and special occasion hair styling.",
      image: "public/split_0_2.png",
    },
  ],

  "Hair Treatments": [
    {
      name: "Hair Treatments",
      desc: "Repair, nourishment and scalp care treatments.",
      image: "public/split_0_3.png",
    },
    {
      name: "Deep Conditioning",
      desc: "Restore moisture and shine.",
      image: "public/split_0_4.png",
    },
    {
      name: "Scalp Care",
      desc: "Healthy scalp treatments for stronger hair.",
      image: "public/split_1_0.png",
    },
  ],

  "Men's Grooming": [
    {
      name: "Men's Grooming",
      desc: "Professional haircuts and beard grooming.",
      image: "public/split_1_1.png",
    },
    {
      name: "Beard Grooming",
      desc: "Professional beard shaping and styling.",
      image: "public/split_1_2.png",
    },
    {
      name: "Hair Colour",
      desc: "Hair colouring for men.",
      image: "public/split_1_3.png",
    },
  ],

  "Women's Services": [
    {
      name: "Women's Hair Services",
      desc: "Complete range of women's salon services.",
      image: "public/split_1_4.png",
    },
    {
      name: "Hair Styling",
      desc: "Beautiful styling for every occasion.",
      image: "public/split_2_0.png",
    },
    {
      name: "Hair Care",
      desc: "Professional care for healthy, beautiful hair.",
      image: "public/split_2_1.png", // replace with another image if available
    },
  ],

  "Future Services": [
    {
      name: "Future Beauty & Wellness Services",
      desc: "Exciting beauty and wellness services coming soon.",
      image: "public/split_2_2.png", // replace if you have more images
    },
    {
      name: "Skin Care",
      desc: "Upcoming skincare solutions.",
      image: "public/split_2_3.png",
    },
    {
      name: "Beauty Treatments",
      desc: "Future premium beauty experiences.",
      image: "public/split_2_4.png",
    },
  ],
};

// ─── TEAM DATA ────────────────────────────────────────────────────────────────
const TEAM = [
  { name: "Priya Sharma", role: "Senior Hair Stylist", exp: "12 Yrs", spec: "Color & Balayage", img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=500&fit=crop&auto=format" },
  { name: "Rahul Verma", role: "Color Expert", exp: "8 Yrs", spec: "Keratin & Smoothening", img: "https://images.unsplash.com/photo-1629397685944-7073f5589754?w=400&h=500&fit=crop&auto=format" },
  { name: "Kavya Nair", role: "Bridal MUA", exp: "10 Yrs", spec: "Bridal & HD Makeup", img: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?w=400&h=500&fit=crop&auto=format" },
  { name: "Amit Sharma", role: "Men's Grooming", exp: "9 Yrs", spec: "Cuts, Fades & Beard Art", img: "https://images.unsplash.com/photo-1647140655214-e4a2d914971f?w=400&h=500&fit=crop&auto=format" },
  { name: "Sneha Patel", role: "Spa Therapist", exp: "7 Yrs", spec: "Aroma & Ayurvedic", img: "https://images.unsplash.com/photo-1619367901998-73b3a70b3898?w=400&h=500&fit=crop&auto=format" },
  { name: "Rohan Mehta", role: "Keratin Specialist", exp: "6 Yrs", spec: "Smoothening & Rebonding", img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=500&fit=crop&auto=format" },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const REVIEWS = [
  { name: "Ananya Krishnan", rating: 5, text: "Absolutely phenomenal bridal makeup! Kavya understood my vision completely. I felt like a queen on my wedding day — every guest complimented my look for hours.", service: "Bridal Makeup", av: "AK" },
  { name: "Rohan Mehta", rating: 5, text: "Best salon in Bangalore, hands down. Rahul gave me the exact fade I wanted and the beard shaping was immaculate. The luxury vibe is real — I'll be back every month!", service: "Haircut & Beard", av: "RM" },
  { name: "Deepika Agarwal", rating: 5, text: "My keratin treatment completely transformed my hair. No more frizz — silky, smooth locks every single day. It's been five months and my hair still looks incredible.", service: "Keratin Treatment", av: "DA" },
  { name: "Vikram Singh", rating: 5, text: "Came in for a full spa day and left feeling completely reborn. The aroma therapy session was divine — like nothing I've experienced. Will be booking monthly from now on.", service: "Aroma Therapy", av: "VS" },
  { name: "Meera Nambiar", rating: 5, text: "Priya did the most gorgeous balayage I've ever seen on my hair. She listened carefully and delivered beyond expectations. The salon itself feels like a luxury hotel.", service: "Balayage Color", av: "MN" },
];

// ─── OFFERS DATA ──────────────────────────────────────────────────────────────
const OFFERS = [
  { title: "First Visit Special", disc: "20% OFF", desc: "On all services for first-time customers. Show this page at checkout.", till: "Valid all year round", badge: "NEW", grad: "from-amber-900/40 to-yellow-900/25" },
  { title: "Color + Free Hair Spa", disc: "Free Spa", desc: "Get a complimentary premium hair spa with any global hair color service.", till: "Valid on weekdays", badge: "HOT", grad: "from-rose-900/40 to-pink-900/25" },
  { title: "Royal Bridal Package", disc: "30% OFF", desc: "Complete bridal package — makeup, hair & mehendi — at one special price.", till: "Book 30 days ahead", badge: "BRIDAL", grad: "from-purple-900/40 to-indigo-900/25" },
  { title: "Festival Season Offer", disc: "₹500 OFF", desc: "Flat discount on any service above ₹2,000 during festive seasons.", till: "Limited availability", badge: "FEST", grad: "from-orange-900/40 to-red-900/25" },
];

// ─── FAQ DATA ─────────────────────────────────────────────────────────────────
const FAQS = [
  { q: "Do I need to book in advance?", a: "We recommend booking at least 24 hours ahead to get your preferred stylist and time. Bridal services require 2–4 weeks notice for consultations." },
  { q: "What hair color brands do you use?", a: "We exclusively use L'Oréal Professionnel, Schwarzkopf Professional, Wella Professionals & Kérastase. All ammonia-free options available on request." },
  { q: "Do you offer bridal party packages?", a: "Absolutely! We offer tailored group packages for the bride, mother, bridesmaids & the whole wedding party. Contact us for a custom quote." },
  { q: "What hygiene standards do you follow?", a: "All tools are UV-sterilized after every client. Single-use items where applicable. All staff undergo regular health checks. Hospital-grade hygiene — always." },
  { q: "Can kids visit the salon?", a: "Yes! We have a dedicated child-friendly section with trained professionals who make the experience enjoyable for children aged 3 and above." },
  { q: "Do you offer home services?", a: "Yes — we offer premium doorstep services for bridal makeup, pre-bridal treatments & mehendi. Additional charges apply by location." },
];

// ─── BLOG DATA ────────────────────────────────────────────────────────────────
const BLOG = [
  { title: "5 Essential Hair Care Tips for Indian Climate", cat: "Hair Care", date: "20 Jun 2024", read: "4 min", excerpt: "India's heat & humidity demand a different approach. Our expert stylists share their secrets for managing Indian hair types year-round.", img: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=380&fit=crop&auto=format" },
  { title: "How to Choose the Perfect Bridal Makeup Look", cat: "Bridal", date: "15 Jun 2024", read: "6 min", excerpt: "From HD to airbrush — understanding which bridal style suits your skin tone, wedding theme & photography setup best.", img: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=600&h=380&fit=crop&auto=format" },
  { title: "Keratin vs. Smoothening: Which Is Right for You?", cat: "Treatments", date: "8 Jun 2024", read: "5 min", excerpt: "Two of our most popular treatments explained — differences, lasting benefits, and which suits your hair type & lifestyle.", img: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?w=600&h=380&fit=crop&auto=format" },
];

// ─── GALLERY DATA ─────────────────────────────────────────────────────────────
const GALLERY_TABS = ["All", "Hairstyles", "Bridal", "Spa", "Interior"];
const GALLERY: Record<string, Array<{ url: string; alt: string }>> = {
  All: [
    { url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&h=700&fit=crop&auto=format", alt: "Hair styling" },
    { url: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=500&h=380&fit=crop&auto=format", alt: "Indian bridal makeup" },
    { url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=500&h=380&fit=crop&auto=format", alt: "Hair curling" },
    { url: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=500&h=680&fit=crop&auto=format", alt: "Bridal gold look" },
    { url: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?w=500&h=380&fit=crop&auto=format", alt: "Precision haircut" },
    { url: "https://images.unsplash.com/photo-1587271315307-eaebc181c749?w=500&h=380&fit=crop&auto=format", alt: "Bridal styling" },
    { url: "https://images.unsplash.com/photo-1767350510090-137a6ce252c0?w=500&h=380&fit=crop&auto=format", alt: "Spa treatment" },
    { url: "https://images.unsplash.com/photo-1613754773306-532ec48b0de5?w=500&h=380&fit=crop&auto=format", alt: "Hair treatment" },
    { url: "https://images.unsplash.com/photo-1610047614301-13c63f00c032?w=500&h=640&fit=crop&auto=format", alt: "Bridal red saree" },
    { url: "https://images.unsplash.com/photo-1669040186491-49551a47bdb1?w=500&h=380&fit=crop&auto=format", alt: "Salon interior" },
    { url: "https://images.unsplash.com/photo-1619367901998-73b3a70b3898?w=500&h=380&fit=crop&auto=format", alt: "Blow dry styling" },
    { url: "https://images.unsplash.com/photo-1617633150878-7df1d12a9a57?w=500&h=640&fit=crop&auto=format", alt: "Traditional bridal" },
  ],
  Hairstyles: [
    { url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&h=700&fit=crop&auto=format", alt: "Hair styling" },
    { url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=500&h=500&fit=crop&auto=format", alt: "Hair curling" },
    { url: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?w=500&h=400&fit=crop&auto=format", alt: "Precision cut" },
    { url: "https://images.unsplash.com/photo-1619367901998-73b3a70b3898?w=500&h=500&fit=crop&auto=format", alt: "Blow dry" },
    { url: "https://images.unsplash.com/photo-1613754773306-532ec48b0de5?w=500&h=400&fit=crop&auto=format", alt: "Hair treatment" },
    { url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&h=400&fit=crop&auto=format", alt: "Men's cut" },
  ],
  Bridal: [
    { url: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=500&h=620&fit=crop&auto=format", alt: "Indian bridal" },
    { url: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=500&h=700&fit=crop&auto=format", alt: "Bridal gold crown" },
    { url: "https://images.unsplash.com/photo-1587271315307-eaebc181c749?w=500&h=580&fit=crop&auto=format", alt: "Bridal styling" },
    { url: "https://images.unsplash.com/photo-1610047614301-13c63f00c032?w=500&h=620&fit=crop&auto=format", alt: "Bridal red" },
    { url: "https://images.unsplash.com/photo-1617633150878-7df1d12a9a57?w=500&h=520&fit=crop&auto=format", alt: "Traditional bridal" },
    { url: "https://images.unsplash.com/photo-1684868268327-7e5590bcfbd6?w=500&h=580&fit=crop&auto=format", alt: "Bridal outfit" },
  ],
  Spa: [
    { url: "https://images.unsplash.com/photo-1767350510090-137a6ce252c0?w=500&h=500&fit=crop&auto=format", alt: "Luxury spa" },
    { url: "https://images.unsplash.com/photo-1669040186491-49551a47bdb1?w=500&h=400&fit=crop&auto=format", alt: "Spa ambiance" },
    { url: "https://images.unsplash.com/photo-1619367901998-73b3a70b3898?w=500&h=400&fit=crop&auto=format", alt: "Treatment room" },
    { url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&h=380&fit=crop&auto=format", alt: "Relaxing space" },
  ],
  Interior: [
    { url: "https://images.unsplash.com/photo-1715405155683-e36aff15fd53?w=500&h=450&fit=crop&auto=format", alt: "Chandelier interior" },
    { url: "https://images.unsplash.com/photo-1669040186491-49551a47bdb1?w=500&h=500&fit=crop&auto=format", alt: "Salon interior" },
    { url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&h=400&fit=crop&auto=format", alt: "Barber stations" },
    { url: "https://images.unsplash.com/photo-1669040186478-cc6699f57bb7?w=500&h=420&fit=crop&auto=format", alt: "Luxury salon" },
  ],
};

// ─── TIME SLOTS ───────────────────────────────────────────────────────────────
const SLOTS = ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM"];

// ─── ATOMS ────────────────────────────────────────────────────────────────────
function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border text-xs font-semibold tracking-[0.22em] uppercase mb-5" style={{ borderColor: `${G0}40`, background: `${G0}10`, color: G0 }}>
      <Crown className="w-3 h-3" />{children}
    </div>
  );
}

function SH({ badge, title, sub }: { badge: string; title: string; sub?: string }) {
  return (
    <div className="text-center mb-14">
      <Badge>{badge}</Badge>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">{title}</h2>
      {sub && <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">{sub}</p>}
    </div>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < n ? "fill-[#c8a951] text-[#c8a951]" : "text-muted-foreground/30"}`} />
      ))}
    </div>
  );
}

function GoldBtn({ href, children, outline }: { href: string; children: React.ReactNode; outline?: boolean }) {
  if (outline) return (
    <a href={href} className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border-2 font-semibold text-white hover:text-[#c8a951] hover:border-[#c8a951] transition-all duration-300" style={{ borderColor: `${G0}60` }}>
      {children}
    </a>
  );
  return (
    <a href={href} className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-black hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg" style={{ background: GL(), boxShadow: `0 8px 24px ${G0}30` }}>
      {children}
    </a>
  );
}

// Animated number counter
function Counter({ to, suffix, label }: { to: number; suffix: string; label: string }) {
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) setOn(true); }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [on]);
  useEffect(() => {
    if (!on) return;
    let cur = 0; const steps = 60; const inc = to / steps;
    const t = setInterval(() => { cur += inc; if (cur >= to) { setN(to); clearInterval(t); } else setN(Math.floor(cur)); }, 25);
    return () => clearInterval(t);
  }, [on, to]);
  return (
    <div ref={ref} className="text-center px-6 py-4">
      <div className="font-serif text-4xl md:text-5xl font-bold mb-1" style={GT}>{n}{suffix}</div>
      <div className="text-muted-foreground text-sm tracking-wide">{label}</div>
    </div>
  );
}

// ─── LOADING SPLASH ───────────────────────────────────────────────────────────
function Splash({ done }: { done: () => void }) {
  useEffect(() => { const t = setTimeout(done, 2600); return () => clearTimeout(t); }, [done]);
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9 } }}
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="relative w-24 h-24 flex items-center justify-center mb-6">
          <div className="absolute inset-0 rounded-full border-2" style={{ borderColor: `${G0}30` }} />
          <motion.div
            className="absolute inset-0 rounded-full border"
            animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            style={{ borderColor: `${G0}40` }}
          />
          <Crown className="w-11 h-11" style={{ color: G0 }} />
        </div>
        <div className="font-serif text-3xl font-bold mb-1" style={{ color: G0 }}>Brand New You</div>
        <div className="text-xs tracking-[0.55em] uppercase" style={{ color: `${G0}55` }}>Victoria</div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 220 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          className="h-px mt-8"
          style={{ background: `linear-gradient(90deg, transparent, ${G0}, transparent)` }}
        />
        <div className="mt-3 text-[10px] tracking-[0.3em] uppercase" style={{ color: `${G0}35` }}>
          Preparing your AI-powered salon experience...
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── SCROLL PROGRESS ─────────────────────────────────────────────────────────
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const fn = () => {
      const tot = document.documentElement.scrollHeight - window.innerHeight;
      setPct(tot > 0 ? (window.scrollY / tot) * 100 : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-transparent">
      <div className="h-full transition-all duration-75" style={{ width: `${pct}%`, background: GL() }} />
    </div>
  );
}

// ─── SEARCH MODAL ─────────────────────────────────────────────────────────────
function SearchModal({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const all = Object.entries(SVC).flatMap(([cat, arr]) => arr.map(s => ({ ...s, cat })));
  const found = q.length > 1 ? all.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.desc.toLowerCase().includes(q.toLowerCase())) : [];
  const popular = ["Haircut", "Bridal Makeup", "Keratin", "Hair Spa", "Facial", "Beard Styling"];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-2xl flex items-start justify-center pt-24 px-4"
      onClick={close}
    >
      <motion.div
        initial={{ y: -28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -28, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl"
      >
        {/* Input */}
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: G0 }} />
          <input
            autoFocus value={q} onChange={e => setQ(e.target.value)}
            placeholder='Search services… e.g. "keratin", "bridal", "facial"'
            className="w-full pl-14 pr-14 py-5 rounded-2xl border text-base outline-none"
            style={{ background: "var(--card)", borderColor: `${G0}35`, color: "var(--foreground)", fontFamily: "inherit" }}
          />
          <button onClick={close} className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        {found.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-2xl overflow-hidden border" style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            {found.slice(0, 7).map((s, i) => (
              <a key={i} href="#book" onClick={close}
                className="flex items-center gap-4 px-5 py-4 border-b last:border-0 transition-colors hover:bg-[#c8a951]/8"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="text-2xl">{s.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{s.name}</div>
                  <div className="text-muted-foreground text-xs">{s.cat} · {s.dur}</div>
                </div>
                <div className="font-bold text-sm flex-shrink-0" style={{ color: G0 }}>{s.price}</div>
              </a>
            ))}
          </motion.div>
        )}

        {/* Empty */}
        {q.length > 1 && found.length === 0 && (
          <div className="mt-3 py-10 text-center text-muted-foreground text-sm rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            No services found for "<strong style={{ color: G0 }}>{q}</strong>"
          </div>
        )}

        {/* Popular */}
        {q.length < 2 && (
          <div className="mt-3 p-6 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <div className="text-muted-foreground text-xs tracking-widest uppercase mb-4">Popular searches</div>
            <div className="flex flex-wrap gap-2">
              {popular.map(tag => (
                <button key={tag} onClick={() => setQ(tag)}
                  className="px-4 py-2 rounded-full text-sm border transition-all hover:scale-105"
                  style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${G0}50`; (e.currentTarget as HTMLElement).style.color = G0; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)"; }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
function Navigation({ dark, setDark, openSearch }: { dark: boolean; setDark: (v: boolean) => void; openSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const navCls = scrolled
    ? "py-3 bg-black/93 backdrop-blur-2xl border-b shadow-2xl shadow-black/60"
    : "py-5 bg-transparent";
  return (
    <header className={`fixed top-0.5 inset-x-0 z-50 transition-all duration-500 ${navCls}`} style={{ borderColor: scrolled ? `${G0}20` : "transparent" }}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg" style={{ background: GL(), boxShadow: `0 4px 16px ${G0}40` }}>
            <Crown className="w-5 h-5 text-black" />
          </div>
          <div>
            <div className="font-serif font-bold text-base leading-none" style={{ color: G0 }}>Brand New You</div>
            <div className="text-[10px] tracking-[0.3em] mt-0.5 uppercase" style={{ color: `${G0}500` }}>Victoria</div>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {NAV.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="relative text-sm text-white/65 hover:text-[#c8a951] transition-colors tracking-wide group">
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300" style={{ background: G0 }} />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          {/* <button onClick={openSearch} className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-[#c8a951] transition-colors" aria-label="Search">
            <Search className="w-4 h-4" />
          </button>
          <button onClick={() => setDark(!dark)} className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-[#c8a951] transition-colors" aria-label="Toggle theme">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button> */}
          <a href="#book" className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-black text-sm hover:opacity-90 hover:scale-105 transition-all" style={{ background: GL() }}>
            <Calendar className="w-3.5 h-3.5" /> Book Now
          </a>
          <button className="lg:hidden text-white/70 hover:text-white p-1" onClick={() => setMob(!mob)}>
            {mob ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mob && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-black/96 backdrop-blur-2xl border-t" style={{ borderColor: `${G0}15` }}
          >
            <ul className="px-4 py-4 flex flex-col gap-1">
              {NAV.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} onClick={() => setMob(false)}
                    className="block px-4 py-3 rounded-xl text-white/65 hover:text-[#c8a951] hover:bg-[#c8a951]/8 text-sm tracking-wide transition-all">
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-3 pb-1">
                <a href="#book" onClick={() => setMob(false)}
                  className="block text-center py-3.5 rounded-full font-bold text-sm text-black" style={{ background: GL() }}>
                  Book Appointment
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1715405155683-e36aff15fd53?w=1920&h=1080&fit=crop&auto=format" alt="Royal Style Salon luxury interior" className="w-full h-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        {/* Subtle grain */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-1/2 left-0 w-40 h-px" style={{ background: `linear-gradient(to right, transparent, ${G0}35)` }} />
      <div className="absolute top-1/2 right-0 w-40 h-px" style={{ background: `linear-gradient(to left, transparent, ${G0}35)` }} />

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto pt-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
          <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full border backdrop-blur-sm text-[11px] tracking-[0.35em] uppercase mb-10" style={{ borderColor: `${G0}40`, background: `${G0}10`, color: G0 }}>
            <span>✦</span> Victoria's Premium AI-Powered Smart Salon <span>✦</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-serif font-bold leading-[1.07] mb-8"
        >
          <span className="block text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            Victoria's Premium
          </span>

          <span
            className="block text-5xl sm:text-5xl md:text-7xl lg:text-8xl"
            style={GT}
          >
            AI-Powered Smart Salon Experience
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="text-white text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >Welcome to Brand New You, where innovation meets beauty and personal care.

          We combine professional salon services with advanced technology to deliver a personalized, modern, and confidence-building experience for every client.

          Whether you're looking for a fresh haircut, a new hair colour, or a complete style transformation, our goal is to help you look your best while enjoying a premium customer experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <GoldBtn href="#book"><Calendar className="w-4 h-4" /> Book Appointment</GoldBtn>
          <GoldBtn href="#services" outline>Explore Smart Salon</GoldBtn>
        </motion.div>

        {/* Stats row */}
        {/* <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          className="flex flex-wrap justify-center gap-x-12 gap-y-5 pt-10 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          {[["15+", "Years of Excellence"], ["50K+", "Happy Clients"], ["30+", "Expert Stylists"], ["4.9 ★", "Google Rating"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-serif text-2xl md:text-3xl font-bold" style={GT}>{n}</div>
              <div className="text-white/40 text-xs tracking-wide mt-0.5">{l}</div>
            </div>
          ))}
        </motion.div> */}
      </div>

      <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
        <ChevronDown className="w-6 h-6" style={{ color: `${G0}60` }} />
      </motion.div>
    </section>
  );
}

// ─── FEATURED CATEGORIES ──────────────────────────────────────────────────────
function FeaturedCategories() {
  const cats = [
    { title: "Men's Grooming", desc: "Precision cuts, beard art & expert grooming for the modern man", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=750&fit=crop&auto=format", tags: ["Haircut", "Beard Styling", "Facial", "Hair Spa"] },
    { title: "Women's Beauty", desc: "Hair, skin, nails & glamour for every mood and occasion", img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=750&fit=crop&auto=format", tags: ["Haircut", "Coloring", "Smoothening", "Facial"] },
    { title: "Bridal Services", desc: "Make your wedding day the most beautiful moment of your life", img: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=600&h=750&fit=crop&auto=format", tags: ["Bridal Makeup", "HD Makeup", "Mehendi", "Hair"] },
  ];
  return (
    <section className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH badge="Our Specialities" title="Designed for Everyone" sub="World-class beauty and grooming for men, women, and kids — all under one luxurious roof." />
        <div className="grid lg:grid-cols-3 gap-6">
          {cats.map(({ title, desc, img, tags }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl cursor-pointer"
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/10" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="font-serif text-2xl font-bold text-white mb-2">{title}</h3>
                <p className="text-white/65 text-sm mb-5 leading-relaxed">{desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map(t => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full border" style={{ borderColor: `${G0}40`, color: G0, background: `${G0}10` }}>{t}</span>
                  ))}
                </div>
                <a href="#services" className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3" style={{ color: G0 }}>
                  Explore Services <ChevronRight className="w-4 h-4" />
                </a>
              </div>
              {/* Hover badge */}
              <div className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: GL() }}>
                <ChevronRight className="w-4 h-4 text-black" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── STATS BAR ────────────────────────────────────────────────────────────────
function StatsBar() {
  return (
    <section className="py-16 px-4 border-y" style={{ background: "var(--card)", borderColor: `${G0}18` }}>
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x" style={{ "--tw-divide-opacity": 1 } as React.CSSProperties}>
        {[
          { to: 15, suffix: "+", label: "Years of Excellence" },
          { to: 50, suffix: "K+", label: "Happy Clients" },
          { to: 30, suffix: "+", label: "Expert Stylists" },
          { to: 3, suffix: " Locations", label: "Across Bangalore" },
        ].map(p => <Counter key={p.label} {...p} />)}
      </div>
    </section>
  );
}

function HomeSmartSalonSection() {
  const features = [
    "Digital consultations",
    "Personalized recommendations",
    "Virtual hairstyle previews",
    "Hair colour visualization",
    "Digital customer profiles",
    "Easy online booking",
    "Membership rewards",
  ];

  return (
    <section className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-7xl mx-auto">

        <SH
          badge="Smart Salon"
          title="Experience the Future of Salon Services"
          sub="Our Smart Salon combines advanced technology with professional expertise to create a more personalized experience."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900"
              alt="Smart Salon"
              className="rounded-3xl w-full"
            />
          </div>

          <div>

            <h3 className="font-serif text-2xl font-semibold mb-6">
              Customers can enjoy:
            </h3>

            <div className="space-y-4">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="w-5 h-5" style={{ color: G0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground mt-8 leading-relaxed">
              This allows every consultation to become more interactive,
              personalized, and enjoyable.
            </p>

            <div className="mt-10">
              <GoldBtn href="#smart-salon">
                Discover Smart Salon
              </GoldBtn>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}



function MembershipBenefits() {
  const membershipFeatures = [
  {
    title: "Priority Booking",
    image: "public/ChatGPT Image Jul 11, 2026, 02_29_55 PM.png",
  },
  {
    title: "Exclusive Discounts",
    image: "public/ms 1.png",
  },
  {
    title: "Birthday Rewards",
    image: "public/ms 3.png",
  },
  {
    title: "Loyalty Points",
    image: "public/ms 2.png",
  },
  {
    title: "Special Promotions",
    image: "public/ms 6.png",
  },
  {
    title: "Early Access to New Services",
    image: "public/ms 5.png",
  },
];

  return (
    <section className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">

        <SH
          badge="Membership"
          title="Become a Brand New You Member"
          sub="Enjoy exclusive benefits designed to make every salon visit more rewarding."
        />

        
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
  {membershipFeatures.map((item) => (
    <div
      key={item.title}
      className="p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-56 object-cover rounded-xl mb-6"
      />

      <h3 className="font-serif text-lg font-semibold text-center">
        {item.title}
      </h3>
    </div>
  ))}
</div>

        <div className="text-center mt-12">
          <GoldBtn href="#">
            Become a Member
          </GoldBtn>
        </div>

      </div>
    </section>

  );
}

function ReadyForTransformation() {
  return (
    <section className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-5xl mx-auto text-center">

        <Badge>Ready for Your Transformation?</Badge>

        <h2 className="font-serif text-4xl md:text-5xl font-bold mt-6 mb-6">
          Ready for Your
          <span style={GT}> Transformation?</span>
        </h2>

        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto mb-10">
          Experience Victoria's newest Smart Salon and discover how technology
          and professional expertise can create a better salon experience.
        </p>

        <GoldBtn href="#">
          <Calendar className="w-4 h-4" />
          Book Your Appointment
        </GoldBtn>

      </div>
    </section>
  );

}

function WhyUs() {
  const items = [
    {
      image: "public/salon_image_1.png",
      title: "AI-Powered Smart Salon Experience",
      desc: "Experience modern salon services enhanced with AI technology for a personalized salon experience.",
    },
    {
      image: "public/salon_image_2.png",
      title: "Virtual Hairstyle & Hair Colour Preview",
      desc: "Preview hairstyles and hair colours before making your final decision.",
    },
    {
      image: "public/salon_image_3.png",
      title: "Personalized Digital Customer Profiles",
      desc: "We securely store your preferences, service history, and recommendations for future visits.",
    },
    {
      image: "public/salon_image_4.png",
      title: "Premium Hair & Beauty Services",
      desc: "Professional haircuts, styling, colouring, and beauty services using premium products.",
    },
    {
      image: "public/salon_image_5.png",
      title: "Modern Online Booking",
      desc: "Book appointments quickly and conveniently through our online booking system.",
    },
    {
      image: "public/salon_image_6.png",
      title: "Customer Loyalty & Membership Programs",
      desc: "Enjoy exclusive rewards, discounts, and personalized membership benefits.",
    },
    {
      image: "public/salon_image_7.png",
      title: "Comfortable & Welcoming Environment",
      desc: "Relax in a modern, friendly salon designed to provide an exceptional customer experience.",
    },
  ];
  return (
    <section className="py-28 px-4 sm:px-6 bg-card relative overflow-hidden">
      <div className="absolute -top-60 -right-60 w-[500px] h-[500px] rounded-full blur-3xl opacity-25" style={{ background: `radial-gradient(circle, ${G0}20, transparent)` }} />
      <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] rounded-full blur-3xl opacity-25" style={{ background: `radial-gradient(circle, ${G0}20, transparent)` }} />
      <div className="max-w-7xl mx-auto relative">


        <SH
          badge="Why Choose Brand New You"
          title="Why Choose Brand New You?"
          sub="At Brand New You, we believe visiting a salon should be more than just another appointment—it should be an experience. We are introducing a new generation of salon services that combine skilled professionals with innovative technology to provide personalized consultations, greater confidence, and outstanding customer care."
        />        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ image, title, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group p-8 rounded-2xl border transition-all duration-300"
              style={{ background: "var(--background)", borderColor: "var(--border)" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = `${G0}35`}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
            >
              <div className="mb-6 overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-lg font-semibold mb-3">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
function HomeServices() {
  const services = [
    {
      title: "Professional Hair Cutting",
      image: "public/serv 1.png",
    },
    {
      title: "Hair Colour",
      image: "public/ser 2.png",
    },
    {
      title: "Hair Styling",
      image: "public/ser 3.png",
    },
    {
      title: "Hair Treatments",
      image: "public/ser4.png",
    },
    {
      title: "Men's Grooming",
      image: "public/ser 6.png",
    },
    {
      title: "Women's Hair Services",
      image: "public/ser 5.png",
    },
    {
      title: "Future Beauty & Wellness Services",
      image: "public/ser 7.png",
    },
  ];

  return (
    <section className="py-28 px-4 sm:px-6 bg-background">

      <div className="max-w-7xl mx-auto">

        <SH
          badge="Our Services"
          title="Our Services"
          sub="Professional salon services designed to help you look and feel your best."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl overflow-hidden border bg-card transition-all duration-300 hover:shadow-xl"
              style={{ borderColor: "var(--border)" }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="font-serif text-xl font-semibold">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}

        </div>

        <div className="text-center mt-12">

          <GoldBtn href="#services">
            View All Services
          </GoldBtn>

        </div>

      </div>

    </section>
  );
}
// ─── BRIDAL SHOWCASE ──────────────────────────────────────────────────────────
function BridalShowcase() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=1920&h=900&fit=crop&auto=format" alt="Bridal beauty showcase" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/78" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${G0}15 0%, transparent 60%, ${G0}08 100%)` }} />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <Badge>Bridal Special</Badge>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.08]">
          Your Dream Bridal Look,{" "}
          <span style={GT}>Crafted Perfectly</span>
        </h2>
        <p className="text-white/65 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          From traditional to fusion, our award-winning bridal artists craft looks that photograph beautifully and last all day. Complimentary bridal consultation available.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {["Bridal Makeup", "HD & Airbrush", "Mehendi Art", "Bridal Hair"].map(tag => (
            <span key={tag} className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full" style={{ background: `${G0}18`, border: `1px solid ${G0}50`, color: G0 }}>
              <Check className="w-3.5 h-3.5" /> {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <GoldBtn href="#book"><Calendar className="w-4 h-4" /> Book Bridal Consultation</GoldBtn>
          <GoldBtn href="#services" outline>View Bridal Packages</GoldBtn>
        </div>
      </div>
    </section>
  );
}



// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40" style={{ aspectRatio: "4/5" }}>
              <img src="https://images.unsplash.com/photo-1669040186491-49551a47bdb1?w=800&h=1000&fit=crop&auto=format" alt="Royal Style Salon interior" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            {/* <div className="absolute -bottom-6 -right-4 sm:-right-8 border rounded-2xl px-6 py-5 shadow-2xl backdrop-blur-xl" style={{ background: "var(--card)", borderColor: `${G0}30` }}>
              <div className="font-serif text-3xl font-bold" style={{ color: G0 }}>15+</div>
              <div className="text-muted-foreground text-sm mt-0.5">Years of Excellence</div>
            </div> */}
            <div className="absolute -top-5 -left-4 sm:-left-8 w-20 h-20 rounded-2xl border flex items-center justify-center shadow-xl backdrop-blur-sm" style={{ background: "var(--card)", borderColor: `${G0}30` }}>
              <Award className="w-9 h-9" style={{ color: G0 }} />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Badge>About Brand New You</Badge>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Our Story
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Brand New You is a modern salon dedicated to transforming the customer experience through innovation, technology, and exceptional service.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-5">
              Our vision is to move beyond the traditional salon model by creating a Smart Salon where technology enhances every stage of the customer journey—from consultation to aftercare.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-10">
              We believe that every client deserves personalized attention, professional expertise, and the confidence that comes from knowing they have made the right style choice.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {[
                {
                  icon: Heart,
                  title: "Our Mission",
                  text: "To provide premium personal grooming services through exceptional customer care, innovative technology, and personalized experiences that help every client look and feel their best."
                },
                {
                  icon: Sparkles,
                  title: "Our Vision",
                  text: "To become Canada's leading Smart Salon brand by combining technology, innovation, customer experience, and professional beauty services."
                },
                {
                  icon: Shield,
                  title: "Core Values",
                  text: "Innovation • Customer First • Professional Excellence • Integrity"
                },
                // {
                //   icon: Award,
                //   title: "Our Values",
                //   text: "Continuous Improvement • Community • Wellness"
                // },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="p-5 rounded-2xl border transition-all duration-300" style={{ background: "var(--card)", borderColor: "var(--border)" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = `${G0}35`}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
                >
                  <Icon className="w-5 h-5 mb-3" style={{ color: G0 }} />
                  <div className="font-semibold text-sm mb-1 font-serif">{title}</div>
                  <div className="text-muted-foreground text-xs leading-relaxed">{text}</div>
                </div>
              ))}
            </div>
            <GoldBtn href="#book"><ChevronRight className="w-4 h-4" /> Book a Visit</GoldBtn>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────
function Services() {
  const [tab, setTab] = useState("Hair Services");
  return (
    <section id="services" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH
          badge="Our Services"
          title="Professional Salon Services"
          sub="Discover our complete range of professional hair and beauty services designed to help you look and feel your best."
        />        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {Object.keys(SVC).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
              style={tab === t ? { background: GL(), color: "#000", boxShadow: `0 4px 20px ${G0}30` } : { border: `1px solid ${G0}30`, color: "var(--muted-foreground)" }}
            >{t}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.28 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SVC[tab].map((s) => (
              <div key={s.name} className="group p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${G0}40`; (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${G0}10`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
              >
<div className="overflow-hidden rounded-2xl">
  <img
    src={s.image}
    alt={s.title}
    className="w-full h-54 object-cover scale-110 hover:scale-115 transition duration-300"
  />
</div>
                <h3 className="font-serif text-lg font-semibold mb-2 transition-colors duration-200 group-hover:text-[#c8a951]">{s.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
                <div className="flex items-end justify-between pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                  <div>
                    {/* <div className="font-bold text-xl font-serif" style={{ color: G0 }}>{s.price}</div>
                    <div className="text-muted-foreground text-xs flex items-center gap-1 mt-1"><Clock className="w-3 h-3" /> {s.dur}</div> */}
                  </div>

                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center mt-12">
          <GoldBtn href="#services">
            <ChevronRight className="w-4 h-4" />
            View All Services
          </GoldBtn>
        </div>
      </div>
    </section>
  );
}
function SmartSalonExperience() {

  const profiles = [
    { title: "Hair History", image: "public/cp (1.).png" },
    { title: "Colour Preferences", image: "public/cp (2).png" },
    { title: "Products Used", image: "public/cp (3.).png" },
    { title: "Consultation Notes", image: "public/cp (4.).png" },
    { title: "Service History", image: "public/cp (5).png" },
    { title: "Personalized Experience", image: "public/cp (6.).png" },
  ];
  const bookingFeatures = [
    {
      title: "Receive Confirmations",
      icon: BadgeCheck,
    },
    {
      title: "Appointment Reminders",
      icon: BellRing,
    },
    {
      title: "Easy Rescheduling",
      icon: CalendarSync,
    },
  ];

  return (
    <>

      <section
        id="smart-salon"
        className="py-28 px-4 sm:px-6 bg-card"
      >      <div className="max-w-7xl mx-auto">

          <SH
            badge="Smart Salon Technology"

            title="Experience the Future of Personal Grooming"

            sub="Technology is transforming every industry—and personal grooming is no exception. Brand New You is introducing a Smart Salon experience that combines modern technology with professional expertise to help customers make confident styling decisions while receiving a more personalized service." />

          <div className="grid md:grid-cols-2 gap-12 items-center">


          </div>

        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 bg-background">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="font-serif text-4xl font-bold mb-6">
              AI Smart Mirror
            </h2>

            <p className="text-muted-foreground mb-8">
              Our AI-powered Smart Mirror allows customers to preview different hairstyles and hair colours before any service begins.
            </p>

            <div className="space-y-4">
              {[
                "Increased confidence",
                "Better consultation",
                "Personalized recommendations",
                "Reduced uncertainty",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="w-5 h-5" style={{ color: G0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900"
            className="rounded-3xl"
          />

        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 bg-card">
        <div className="max-w-7xl mx-auto text-center">

          <SH
            badge="Digital Profiles"
            title="Digital Customer Profiles"
            sub="Every visit helps us understand your preferences better."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {profiles.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl overflow-hidden border bg-background hover:shadow-xl transition-all duration-300"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover scale-110 hover:scale-115 transition duration-300"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      <section className="py-20">

        <div className="max-w-5xl mx-auto text-center">

          <SH
            badge="Online Booking"
            title="Book Anytime"
            sub="Book appointments anytime through our website."
          />

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {bookingFeatures.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl border"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--border)",
                  }}
                >
                  <Icon className="w-8 h-8 mb-4" style={{ color: G0 }} />

                  <h3 className="font-semibold">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

        </div>

      </section>

    </>
  );
}


function AISmartSalonExperience() {

  const features = [
  {
    title: "Smart Salon Experience",
    desc: "We integrate technology into the customer journey to create a modern, interactive, and personalized salon experience.",
    image: "public/se1.png",
  },
  {
    title: "AI Smart Mirror Technology",
    desc: "Preview hairstyles before making a decision. Build confidence. Improve consultations. Reduce uncertainty.",
    image: "public/se2.png",
  },
  {
    title: "Personalized Customer Experience",
    desc: "Every customer receives recommendations based on their individual preferences and service history.",
    image: "public/se3.png",
  },
  {
    title: "Digital Customer Profiles",
    desc: "We remember your favourite hairstyle, colour, products, and preferences to provide consistent service every time you visit.",
    image: "public/se3.png",
  },
  {
    title: "Membership & Loyalty",
    desc: "Rewarding long-term relationships with exclusive offers and personalized benefits.",
    image: "public/se5.png",
  },
  {
    title: "Professional Team",
    desc: "Experienced professionals committed to delivering exceptional customer care and outstanding results.",
    image: "public/se6.png",
  },
];
const membershipFeatures = [
  {
    title: "Priority Booking",
    image: "public/ChatGPT Image Jul 11, 2026, 02_29_55 PM.png",
  },
  {
    title: "Exclusive Discounts",
    image: "public/ms 1.png",
  },
  {
    title: "Birthday Rewards",
    image: "public/ms 3.png",
  },
  {
    title: "Loyalty Points",
    image: "public/ms 2.png",
  },
  {
    title: "Special Promotions",
    image: "public/ms 6.png",
  },
  {
    title: "Early Access to New Services",
    image: "public/ms 5.png",
  },
];
  return (

    <section
      id="ai-smart-salon"
      className="py-28 px-4 sm:px-6 bg-background"
    >

      <div className="max-w-7xl mx-auto">

        <SH
          badge="AI Smart Salon Experience"
          title="Why Brand New You is Different"
          sub="Brand New You is redefining what customers expect from a salon. Rather than simply providing salon services, we focus on delivering a complete customer experience supported by innovation, technology, and personalized care."
        />
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
  {features.map((item) => (
    <div
  key={item.title}
  className="group p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl"
  style={{
    background: "var(--card)",
    borderColor: "var(--border)",
  }}
>
  <img
    src={item.image}
    alt={item.title}
    className="w-full h-75 object-cover rounded-xl mb-6"
  />

  <h3 className="font-serif text-xl font-semibold mb-4">
    {item.title}
  </h3>

  <p className="text-muted-foreground leading-relaxed">
    {item.desc}
  </p>
</div>
  ))}
</div>
        {/* Contact Us */}

        <div className="mt-24">

          <SH
            badge="Contact Us"
            title="Visit Brand New You"
            sub="We look forward to welcoming you to Victoria's premium AI-powered Smart Salon."
          />

          <div
            className="mt-12 p-10 rounded-3xl border"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
            }}
          >

            <h3 className="font-serif text-3xl font-bold mb-8">
              Brand New You
            </h3>

            <div className="grid md:grid-cols-2 gap-8">

              <div className="flex gap-4">
                <MapPin
                  className="w-6 h-6 mt-1"
                  style={{ color: G0 }}
                />
                <div>
                  <h4 className="font-semibold mb-1">Address</h4>
                  <p className="text-muted-foreground">
                    744 Johnson Street
                    <br />
                    Victoria, British Columbia
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone
                  className="w-6 h-6 mt-1"
                  style={{ color: G0 }}
                />
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-muted-foreground">
                    (To be Added)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail
                  className="w-6 h-6 mt-1"
                  style={{ color: G0 }}
                />
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <p className="text-muted-foreground">
                    (To be Added)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Globe
                  className="w-6 h-6 mt-1"
                  style={{ color: G0 }}
                />
                <div>
                  <h4 className="font-semibold mb-1">Website</h4>
                  <p className="text-muted-foreground">
                    www.brandnewyouvictoria.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock3
                  className="w-6 h-6 mt-1"
                  style={{ color: G0 }}
                />
                <div>
                  <h4 className="font-semibold mb-1">
                    Business Hours
                  </h4>
                  <p className="text-muted-foreground">
                    (To be Added)
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Membership */}

        <div className="mt-24">

          <SH
            badge="Membership"
            title="Join the Brand New You Membership Program"
            sub="Become a member and enjoy exclusive rewards every time you visit."
          />

         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
  {membershipFeatures.map((item) => (
    <div
      key={item.title}
      className="p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-56 object-cover rounded-xl mb-6"
      />

      <h3 className="font-serif text-lg font-semibold text-center">
        {item.title}
      </h3>
    </div>
  ))}
</div>

          <div className="text-center mt-12">

            <GoldBtn href="#book">
              Join Today
            </GoldBtn>

          </div>

        </div>
        {/* Final Call To Action */}

        <div className="mt-28">

          <div
            className="rounded-3xl p-12 md:p-16 text-center"
            style={{
              background: GL(),
            }}
          >

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black mb-6">
              Experience the Future of Personal Grooming
            </h2>

            <p className="max-w-3xl mx-auto text-black/80 text-lg leading-relaxed mb-10">
              Book your appointment today and discover Victoria's Premium
              AI-powered Smart Salon experience.
            </p>

            <GoldBtn href="#book">
              BOOK YOUR APPOINTMENT
            </GoldBtn>

          </div>

        </div>

      </div>

    </section>

  );
}


// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);
  return (
    <footer className="bg-black border-t pt-20 pb-10 px-4 sm:px-6" style={{ borderColor: `${G0}15` }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: GL(), boxShadow: `0 4px 20px ${G0}30` }}>
                <Crown className="w-5 h-5 text-black" />
              </div>
              <div>
                <div className="font-serif font-bold text-base leading-none" style={{ color: G0 }}>Royal Style</div>
                <div className="text-[10px] tracking-[0.3em] mt-0.5 uppercase" style={{ color: `${G0}50` }}>Salon</div>
              </div>
            </div>
            <p className="text-white/45 text-sm leading-relaxed mb-6">India's premium unisex salon. Crafting beauty stories since 2008 with passion, precision, and luxury.</p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:scale-110"
                  style={{ borderColor: `${G0}35`, color: `${G0}65` }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = G0; (e.currentTarget as HTMLElement).style.color = G0; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = `${G0}35`; (e.currentTarget as HTMLElement).style.color = `${G0}65`; }}
                ><Icon className="w-4 h-4" /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-[0.25em] uppercase mb-6" style={{ color: G0 }}>Services</h4>
            <ul className="space-y-2.5">
              {["Men's Grooming", "Women's Hair", "Bridal Makeup", "Spa & Wellness", "Kids Salon", "Nail Art"].map(item => (
                <li key={item}><a href="#services" className="text-white/45 text-sm hover:text-[#c8a951] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-[0.25em] uppercase mb-6" style={{ color: G0 }}>Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV.map(({ label, href }) => (
                <li key={href}><a href={href} className="text-white/45 text-sm hover:text-[#c8a951] transition-colors">{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-[0.25em] uppercase mb-6" style={{ color: G0 }}>Newsletter</h4>
            <p className="text-white/45 text-sm mb-5 leading-relaxed">Exclusive offers, tips & seasonal deals in your inbox.</p>
            {subbed ? (
              <div className="flex items-center gap-2 text-sm" style={{ color: G0 }}><Check className="w-4 h-4" /> You're subscribed!</div>
            ) : (
              <div className="flex gap-2">
                <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${G0}25`, color: "rgba(255,255,255,0.7)", fontFamily: "inherit" }}
                  onFocus={e => e.currentTarget.style.borderColor = `${G0}55`}
                  onBlur={e => e.currentTarget.style.borderColor = `${G0}25`}
                />
                <button onClick={() => { if (email) setSubbed(true); }}
                  className="w-11 h-10 rounded-xl flex items-center justify-center text-black font-bold hover:opacity-90 transition-opacity"
                  style={{ background: GL() }}>→</button>
              </div>
            )}
            <div className="mt-8 pt-6 border-t" style={{ borderColor: `${G0}10` }}>
              <div className="text-white/30 text-xs mb-1">Mon – Sat: 10:00 AM – 8:00 PM</div>
              <div className="text-white/30 text-xs">Sunday: 11:00 AM – 6:00 PM</div>
            </div>
          </div>
        </div>
        <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: `${G0}10` }}>
          <p className="text-white/25 text-xs">© 2024 Royal Style Salon. All rights reserved. Made with ♥ in India.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
              <a key={item} href="#" className="text-white/25 text-xs hover:text-[#c8a951] transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(true);
  // const [search, setSearch] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [cookie, setCookie] = useState(true);
  const doneLoading = useCallback(() => setLoading(false), []);

  useLayoutEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // useEffect(() => {
  //   if (search) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "";
  //   }
  //   return () => { document.body.style.overflow = ""; };
  // }, [search]);

  return (
    <>
      <style>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #c8a951; border-radius: 2px; }
        select option { background: #131008; color: #f5f0e8; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      {/* Loading splash */}
      <AnimatePresence>{loading && <Splash done={doneLoading} />}</AnimatePresence>

      {/* Search modal
      <AnimatePresence>{search && <SearchModal close={() => setSearch(false)} />}</AnimatePresence> */}

      <ScrollProgress />
      <Navigation dark={dark} setDark={setDark} openSearch={() => setSearch(true)} />

      <main>
        <Hero />
        <WhyUs />
        <HomeServices />
        <HomeSmartSalonSection />
        <MembershipBenefits />


        <FeaturedCategories />
        <BridalShowcase />
        <ReadyForTransformation />

        <About />

        <SmartSalonExperience />
        <Services />
        <AISmartSalonExperience />


      </main>

      <Footer />

      {/* Floating WhatsApp */}
      <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform"
        style={{ background: "linear-gradient(135deg, #25d366, #128c7e)" }}>
        <MessageCircle className="w-7 h-7 text-white" />
      </a>

      {/* Floating Call */}
      <a href="tel:+919876543210" aria-label="Call us"
        className="fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-transform"
        style={{ background: GL() }}>
        <Phone className="w-5 h-5 text-black" />
      </a>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-24 left-6 z-50 w-11 h-11 rounded-full border flex items-center justify-center hover:scale-110 transition-transform backdrop-blur-xl"
            style={{ background: "var(--card)", borderColor: `${G0}40`, color: G0 }}>
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cookie consent */}
      {/* <AnimatePresence>
        {cookie && (
          <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ delay: 3, duration: 0.5 }}
            className="fixed bottom-0 inset-x-0 z-40 p-4 sm:p-6">
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-2xl border backdrop-blur-2xl shadow-2xl"
              style={{ background: "var(--card)", borderColor: `${G0}25` }}>
              <p className="text-sm text-muted-foreground flex-1">
                We use cookies to enhance your experience. By continuing, you agree to our{" "}
                <a href="#" className="underline" style={{ color: G0 }}>cookie policy</a>.
              </p>
              <div className="flex gap-3 flex-shrink-0">
                <button onClick={() => setCookie(false)} className="px-5 py-2 rounded-full text-sm text-muted-foreground border border-border hover:border-[#c8a951]/40 transition-colors">Decline</button>
                <button onClick={() => setCookie(false)} className="px-5 py-2 rounded-full text-sm text-black font-semibold hover:opacity-90 transition-opacity" style={{ background: GL() }}>Accept All</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}
    </>
  );
}
