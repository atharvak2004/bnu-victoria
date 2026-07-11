// Royal Style Salon — Premium Edition v2
// Loading splash · Scroll progress · Search modal · Gallery tabs
// Blog · 6-member team · Bridal showcase · Animated counters

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Star, Phone, Mail, MapPin, Menu, X, ChevronDown, ChevronUp,
  ArrowUp, MessageCircle, Clock, Award, Shield, Sun, Moon,
  Calendar, Check, Crown, Sparkles, Heart, Instagram, Facebook,
  Twitter, ChevronRight, Gift, Gem, Search, BookOpen, Users, Bell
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
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" },
];

// ─── SERVICES DATA ────────────────────────────────────────────────────────────
const SVC: Record<string, Array<{ name: string; price: string; dur: string; desc: string; icon: string }>> = {
  Men: [
    { name: "Haircut & Style", price: "₹299", dur: "30 min", desc: "Precision cut by expert barbers, styled to your face shape", icon: "✂️" },
    { name: "Beard Styling", price: "₹199", dur: "20 min", desc: "Shape, sculpt & groom your beard to sharp perfection", icon: "🪒" },
    { name: "Hair Spa", price: "₹999", dur: "60 min", desc: "Deep conditioning & scalp rejuvenation treatment", icon: "💆" },
    { name: "Hair Coloring", price: "₹1,499", dur: "90 min", desc: "Premium ammonia-free hair colors, globally applied", icon: "🎨" },
    { name: "Keratin Treatment", price: "₹4,999", dur: "180 min", desc: "Frizz-free, silky-smooth hair lasting months", icon: "✨" },
    { name: "Men's Facial", price: "₹799", dur: "45 min", desc: "Deep cleanse, scrub & skin brightening for men", icon: "🌿" },
  ],
  Women: [
    { name: "Haircut & Style", price: "₹499", dur: "45 min", desc: "Expert cut tailored to your face shape & lifestyle", icon: "✂️" },
    { name: "Hair Coloring", price: "₹2,499", dur: "120 min", desc: "Global color, highlights, balayage & ombre", icon: "🎨" },
    { name: "Smoothening", price: "₹6,999", dur: "240 min", desc: "Long-lasting smooth, frizz-free hair for months", icon: "✨" },
    { name: "Rebonding", price: "₹7,999", dur: "300 min", desc: "Permanently straight, glossy & manageable hair", icon: "💎" },
    { name: "Hair Spa", price: "₹1,499", dur: "75 min", desc: "Intensive hydration, repair & shine treatment", icon: "💆" },
    { name: "Cleanup", price: "₹599", dur: "30 min", desc: "Instant glow, tan removal & skin brightening", icon: "🌸" },
    { name: "Facial", price: "₹1,299", dur: "60 min", desc: "Gold, hydra & anti-aging facial options", icon: "🌿" },
    { name: "Waxing", price: "₹399", dur: "45 min", desc: "Full body, arms, legs & bikini waxing", icon: "🌺" },
    { name: "Threading", price: "₹99", dur: "15 min", desc: "Eyebrow shaping, upper lip & full face", icon: "🧵" },
    { name: "Manicure", price: "₹799", dur: "45 min", desc: "Classic, gel & nail art — hands you'll love", icon: "💅" },
    { name: "Pedicure", price: "₹999", dur: "60 min", desc: "Relaxing foot care, scrub & nail finish", icon: "👣" },
    { name: "Party Makeup", price: "₹3,999", dur: "90 min", desc: "Glamorous, camera-ready look for every occasion", icon: "💄" },
  ],
  Bridal: [
    { name: "Bridal Makeup", price: "₹25,000", dur: "240 min", desc: "Flawless traditional & fusion bridal look", icon: "👰" },
    { name: "HD Makeup", price: "₹35,000", dur: "300 min", desc: "Camera-perfect high definition finish", icon: "📸" },
    { name: "Airbrush Makeup", price: "₹30,000", dur: "270 min", desc: "Ultra-smooth airbrush application for all-day wear", icon: "✨" },
    { name: "Engagement Makeup", price: "₹18,000", dur: "180 min", desc: "Elegant, romantic look for your ring ceremony", icon: "💍" },
    { name: "Reception Makeup", price: "₹22,000", dur: "210 min", desc: "Glamorous evening look for the reception", icon: "🌟" },
    { name: "Mehendi Ceremony", price: "₹8,000", dur: "300 min", desc: "Intricate bridal & festive mehendi artistry", icon: "🌿" },
  ],
  Spa: [
    { name: "Head Massage", price: "₹799", dur: "45 min", desc: "Deep scalp & temple massage for stress relief", icon: "💆" },
    { name: "Body Massage", price: "₹2,499", dur: "90 min", desc: "Swedish, deep tissue & Ayurvedic options", icon: "🌿" },
    { name: "Aroma Therapy", price: "₹3,499", dur: "120 min", desc: "Essential oil relaxation & healing therapy", icon: "🌸" },
    { name: "Foot Spa", price: "₹999", dur: "60 min", desc: "Revitalizing reflexology & foot care ritual", icon: "👣" },
  ],
  Kids: [
    { name: "Kids Haircut", price: "₹249", dur: "20 min", desc: "Fun, gentle cuts for little ones aged 3–12", icon: "✂️" },
    { name: "Kids Styling", price: "₹349", dur: "30 min", desc: "Braids, waves & party hairstyles for kids", icon: "🌟" },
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
const SLOTS = ["10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM","05:30 PM","06:00 PM","06:30 PM"];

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
        <div className="font-serif text-3xl font-bold mb-1" style={{ color: G0 }}>Royal Style</div>
        <div className="text-xs tracking-[0.55em] uppercase" style={{ color: `${G0}55` }}>Salon</div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 220 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          className="h-px mt-8"
          style={{ background: `linear-gradient(90deg, transparent, ${G0}, transparent)` }}
        />
        <div className="mt-3 text-[10px] tracking-[0.3em] uppercase" style={{ color: `${G0}35` }}>
          crafting your experience…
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
            <div className="font-serif font-bold text-base leading-none" style={{ color: G0 }}>Royal Style</div>
            <div className="text-[10px] tracking-[0.3em] mt-0.5 uppercase" style={{ color: `${G0}50` }}>Salon</div>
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
          <button onClick={openSearch} className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-[#c8a951] transition-colors" aria-label="Search">
            <Search className="w-4 h-4" />
          </button>
          <button onClick={() => setDark(!dark)} className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-[#c8a951] transition-colors" aria-label="Toggle theme">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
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
          className="text-white/65 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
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
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          className="flex flex-wrap justify-center gap-x-12 gap-y-5 pt-10 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          {[["15+", "Years of Excellence"], ["50K+", "Happy Clients"], ["30+", "Expert Stylists"], ["4.9 ★", "Google Rating"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-serif text-2xl md:text-3xl font-bold" style={GT}>{n}</div>
              <div className="text-white/40 text-xs tracking-wide mt-0.5">{l}</div>
            </div>
          ))}
        </motion.div>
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

// ─── SERVICES ─────────────────────────────────────────────────────────────────
function Services() {
  const [tab, setTab] = useState("Women");
  return (
    <section id="services" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH badge="What We Offer" title="Our Services" sub="From everyday grooming to transformative bridal experiences — premium beauty for every occasion." />
        <div className="flex flex-wrap justify-center gap-2 mb-12">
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
            {SVC[tab].map(s => (
              <div key={s.name} className="group p-7 rounded-2xl border transition-all duration-300 hover:shadow-xl"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${G0}40`; (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${G0}10`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
              >
                <div className="text-4xl mb-5">{s.icon}</div>
                <h3 className="font-serif text-lg font-semibold mb-2 transition-colors duration-200 group-hover:text-[#c8a951]">{s.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
                <div className="flex items-end justify-between pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <div className="font-bold text-xl font-serif" style={{ color: G0 }}>{s.price}</div>
                    <div className="text-muted-foreground text-xs flex items-center gap-1 mt-1"><Clock className="w-3 h-3" /> {s.dur}</div>
                  </div>
                  <a href="#book" className="px-5 py-2 rounded-full text-xs font-bold border transition-all hover:scale-105"
                    style={{ borderColor: `${G0}40`, color: G0 }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = GL(); (e.currentTarget as HTMLElement).style.color = "#000"; (e.currentTarget as HTMLElement).style.borderColor = G0; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ""; (e.currentTarget as HTMLElement).style.color = G0; (e.currentTarget as HTMLElement).style.borderColor = `${G0}40`; }}
                  >Book Now</a>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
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

// ─── WHY CHOOSE US ────────────────────────────────────────────────────────────
function WhyUs() {
  const items = [
    { icon: Award, title: "Award-Winning Stylists", desc: "National award winners trained at top academies in India & abroad. Their credentials speak through your transformation." },
    { icon: Gem, title: "Premium Products Only", desc: "L'Oréal, Wella, Kérastase & Schwarzkopf exclusively. We never compromise on what goes on your hair and skin." },
    { icon: Shield, title: "Hospital-Grade Hygiene", desc: "UV-sterilized tools after every client. Single-use items throughout. Your safety is never negotiable." },
    { icon: Clock, title: "Always On Schedule", desc: "We respect your time completely. Appointments always run on time — no waiting, no rush." },
    { icon: Heart, title: "Personalized Consultation", desc: "Every visit begins with a one-on-one consultation tailored to your hair type, skin tone & personal goals." },
    { icon: Sparkles, title: "Expert After-Care Guidance", desc: "Post-service tips & product recommendations so your results last longer and look better between visits." },
  ];
  return (
    <section className="py-28 px-4 sm:px-6 bg-card relative overflow-hidden">
      <div className="absolute -top-60 -right-60 w-[500px] h-[500px] rounded-full blur-3xl opacity-25" style={{ background: `radial-gradient(circle, ${G0}20, transparent)` }} />
      <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] rounded-full blur-3xl opacity-25" style={{ background: `radial-gradient(circle, ${G0}20, transparent)` }} />
      <div className="max-w-7xl mx-auto relative">
        <SH badge="Why Choose Us" title="The Royal Difference" sub="We don't just do beauty — we craft experiences that leave you feeling extraordinary, every single time." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group p-8 rounded-2xl border transition-all duration-300"
              style={{ background: "var(--background)", borderColor: "var(--border)" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = `${G0}35`}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-[#c8a951]/20" style={{ background: `${G0}12` }}>
                <Icon className="w-6 h-6" style={{ color: G0 }} />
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
            <div className="absolute -bottom-6 -right-4 sm:-right-8 border rounded-2xl px-6 py-5 shadow-2xl backdrop-blur-xl" style={{ background: "var(--card)", borderColor: `${G0}30` }}>
              <div className="font-serif text-3xl font-bold" style={{ color: G0 }}>15+</div>
              <div className="text-muted-foreground text-sm mt-0.5">Years of Excellence</div>
            </div>
            <div className="absolute -top-5 -left-4 sm:-left-8 w-20 h-20 rounded-2xl border flex items-center justify-center shadow-xl backdrop-blur-sm" style={{ background: "var(--card)", borderColor: `${G0}30` }}>
              <Award className="w-9 h-9" style={{ color: G0 }} />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Badge>Our Stlhbkkkkkkkkkkkkkkkkkkory</Badge>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Crafting Beauty <span style={GT}>Since 2008</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Royal Style Salon was born from a singular vision — to bring world-class salon experiences to the heart of India. Founded by acclaimed stylist Rajesh Kumar, we set out to create a space where luxury meets accessibility.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Over 15 transformative years, we've grown from a single chair to a full luxury destination with 3 locations, 30+ professionals, and 50,000+ happy clients. We don't just do beauty — we craft experiences.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {[
                { icon: Heart, title: "Our Mission", text: "Empower confidence through transformative, personalized beauty experiences." },
                { icon: Sparkles, title: "Our Vision", text: "To be India's most trusted and loved luxury salon brand." },
                { icon: Shield, title: "Hygiene First", text: "Hospital-grade sterilization & single-use tools — non-negotiable." },
                { icon: Award, title: "Award Winning", text: "Best Salon — Times of India Beauty Awards 2023 & 2024." },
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

// ─── TEAM ─────────────────────────────────────────────────────────────────────
function Team() {
  return (
    <section id="team" className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <SH badge="Meet Our Experts" title="The Artists Behind Your Look" sub="Certified professionals who bring passion, precision & artistry to every single appointment." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.1, duration: 0.5 }} className="group">
              <div className="relative rounded-3xl overflow-hidden mb-5 shadow-xl" style={{ aspectRatio: "3/4" }}>
                <img src={m.img} alt={m.name} className="w-full h-full object-cover object-top transition-transform duration-700" style={{ transform: "scale(1)" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "scale(1.07)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "scale(1)"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-white font-serif font-semibold">{m.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: G0 }}>{m.role}</div>
                </div>
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[Instagram, Facebook, Twitter].map((Icon, j) => (
                    <a key={j} href="#" className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-[#c8a951] transition-all" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="px-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5"><Clock className="w-3 h-3" style={{ color: G0 }} /> {m.exp} Experience</div>
                <div className="text-sm font-semibold font-serif">{m.spec}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setActive(p => (p + 1) % REVIEWS.length), 4500);
    return () => clearInterval(iv);
  }, []);
  return (
    <section id="testimonials" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH badge="Client Love" title="What Our Clients Say" sub="Join thousands of satisfied clients who've experienced the Royal Style transformation." />
        <div className="max-w-3xl mx-auto mb-14">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45 }} className="text-center">
              <div className="font-serif text-6xl leading-none mb-6" style={{ color: G0 }}>"</div>
              <p className="text-xl leading-relaxed font-light mb-8 italic text-foreground">{REVIEWS[active].text}</p>
              <Stars n={REVIEWS[active].rating} />
              <div className="mt-5 flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-sm text-black shadow-lg" style={{ background: GL() }}>{REVIEWS[active].av}</div>
                <div><div className="font-serif font-semibold">{REVIEWS[active].name}</div><div className="text-muted-foreground text-sm">{REVIEWS[active].service}</div></div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-10">
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className="rounded-full transition-all duration-400" style={{ width: i === active ? 32 : 8, height: 8, background: i === active ? G0 : `${G0}35`, transition: "all 0.4s ease" }} />
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.slice(0, 3).map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <Stars n={r.rating} />
              <p className="text-sm text-muted-foreground mt-4 mb-5 leading-relaxed line-clamp-3 italic">"{r.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs text-black flex-shrink-0" style={{ background: GL() }}>{r.av}</div>
                <div><div className="font-serif font-semibold text-sm">{r.name}</div><div className="text-muted-foreground text-xs">{r.service}</div></div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Google rating */}
        <div className="mt-14 flex justify-center">
          <div className="flex items-center gap-5 px-8 py-5 rounded-2xl border shadow-lg" style={{ background: "var(--card)", borderColor: `${G0}25` }}>
            <div className="text-center">
              <div className="font-serif text-4xl font-bold" style={{ color: G0 }}>4.9</div>
              <Stars n={5} />
              <div className="text-muted-foreground text-xs mt-1">Google Rating</div>
            </div>
            <div className="w-px h-14 bg-border" />
            <div>
              <div className="font-semibold text-sm">1,200+ reviews</div>
              <div className="text-muted-foreground text-xs mt-1">on Google Maps</div>
              <a href="#" className="text-xs mt-2 inline-flex items-center gap-1 hover:underline" style={{ color: G0 }}>Read all reviews <ChevronRight className="w-3 h-3" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ──────────────────────────────────────────────────────────────────
function Pricing() {
  const [tab, setTab] = useState("Women");
  return (
    <section id="pricing" className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <SH badge="Transparent Pricing" title="Simple, Clear Pricing" sub="No hidden charges. No surprises. Just honest pricing for world-class services." />
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {["Men", "Women", "Bridal", "Spa"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
              style={tab === t ? { background: GL(), color: "#000", boxShadow: `0 4px 20px ${G0}30` } : { border: `1px solid ${G0}30`, color: "var(--muted-foreground)" }}
            >{t}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SVC[tab].map((s, i) => (
              <div key={s.name} className={`relative p-7 rounded-2xl border transition-all duration-300 ${i === 0 ? "shadow-xl" : ""}`}
                style={i === 0 ? { borderColor: G0, background: `linear-gradient(135deg, ${G0}14, ${G0}07)` } : { borderColor: "var(--border)", background: "var(--background)" }}
                onMouseEnter={e => { if (i !== 0) (e.currentTarget as HTMLElement).style.borderColor = `${G0}35`; }}
                onMouseLeave={e => { if (i !== 0) (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
              >
                {i === 0 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full text-black text-[10px] font-black tracking-wide" style={{ background: GL() }}>
                    <Star className="w-3 h-3" /> Most Popular
                  </div>
                )}
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-serif text-lg font-semibold mb-2">{s.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{s.desc}</p>
                <div className="flex items-center justify-between pt-5 border-t" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <div className="font-bold text-2xl font-serif" style={{ color: G0 }}>{s.price}</div>
                    <div className="text-muted-foreground text-xs flex items-center gap-1 mt-1"><Clock className="w-3 h-3" /> {s.dur}</div>
                  </div>
                  <a href="#book" className="px-5 py-2.5 rounded-full text-sm font-bold text-black hover:opacity-90 transition-opacity" style={{ background: GL() }}>Book</a>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── GALLERY ─────────────────────────────────────────────────────────────────
function Gallery() {
  const [tab, setTab] = useState("All");
  const imgs = GALLERY[tab] || [];
  return (
    <section id="gallery" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH badge="Gallery" title="Our Work Speaks" sub="A glimpse into the transformations that happen every day at Royal Style Salon." />
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {GALLERY_TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={tab === t ? { background: GL(), color: "#000" } : { border: `1px solid ${G0}30`, color: "var(--muted-foreground)" }}
            >{t}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            className="columns-2 md:columns-3 lg:columns-4 gap-4">
            {imgs.map(({ url, alt }, i) => (
              <motion.div key={`${tab}-${i}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer mb-4 break-inside-avoid" style={{ background: "var(--muted)" }}>
                <img src={url} alt={alt} className="w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 transition-all duration-300 flex items-center justify-center group-hover:bg-black/40">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${G0}25`, border: `1px solid ${G0}60` }}>
                    <Instagram className="w-5 h-5" style={{ color: G0 }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border font-semibold hover:scale-105 transition-all duration-300" style={{ borderColor: `${G0}50`, color: G0 }}>
            <Instagram className="w-4 h-4" /> Follow @RoyalStyleSalon
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── OFFERS ───────────────────────────────────────────────────────────────────
function Offers() {
  return (
    <section id="offers" className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <SH badge="Special Offers" title="Exclusive Deals for You" sub="Limited-time offers crafted to make your Royal Style experience even more rewarding." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFERS.map(({ title, disc, desc, till, badge, grad }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.1 }}
              className={`relative p-7 rounded-2xl bg-gradient-to-br ${grad} border transition-all duration-300 group`}
              style={{ borderColor: `${G0}20` }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = `${G0}55`}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = `${G0}20`}
            >
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[9px] font-black tracking-widest text-black" style={{ background: G0 }}>{badge}</div>
              <Gift className="w-8 h-8 mb-5" style={{ color: G0 }} />
              <div className="font-serif text-3xl font-bold mb-2" style={{ color: G0 }}>{disc}</div>
              <h3 className="font-semibold text-base mb-2 font-serif">{title}</h3>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{desc}</p>
              <div className="text-xs text-muted-foreground/65 italic mb-5">{till}</div>
              <a href="#book" className="inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all" style={{ color: G0 }}>
                Avail Now <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────
function Blog() {
  return (
    <section className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH badge="Beauty Journal" title="Tips, Trends & Insights" sub="Expert advice from our stylists to help you look and feel your best every day." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG.map((post, i) => (
            <motion.article key={post.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.12 }}
              className="group rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${G0}35`; (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 48px ${G0}10`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full text-black" style={{ background: G0 }}>{post.cat}</span>
                </div>
              </div>
              <div className="p-7">
                <div className="flex items-center gap-3 text-muted-foreground text-xs mb-4">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {post.read} read</span>
                </div>
                <h3 className="font-serif text-lg font-semibold mb-3 leading-snug group-hover:text-[#c8a951] transition-colors duration-200">{post.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-5">{post.excerpt}</p>
                <a href="#" className="inline-flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all" style={{ color: G0 }}>
                  Read More <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-3xl mx-auto">
        <SH badge="FAQ" title="Frequently Asked Questions" sub="Everything you need to know before your visit." />
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="rounded-2xl overflow-hidden border transition-all duration-200"
              style={{ borderColor: open === i ? `${G0}40` : "var(--border)", background: "var(--background)" }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-card">
                <span className="font-medium pr-4 text-sm leading-relaxed">{faq.q}</span>
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ background: open === i ? `${G0}20` : "transparent" }}>
                  {open === i ? <ChevronUp className="w-4 h-4" style={{ color: G0 }} /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed border-t pt-4" style={{ borderColor: "var(--border)" }}>{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BOOKING ─────────────────────────────────────────────────────────────────
function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", stylist: "", date: "", time: "", notes: "", whatsapp: true, reminder: false });
  const [ok, setOk] = useState(false);
  const allSvc = Object.values(SVC).flat().map(s => s.name);
  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!form.time) { alert("Please select a time slot."); return; } setOk(true); };
  const reset = () => { setOk(false); setForm({ name: "", phone: "", email: "", service: "", stylist: "", date: "", time: "", notes: "", whatsapp: true, reminder: false }); };

  const inputStyle = { background: "var(--card)", borderColor: "var(--border)", color: "var(--foreground)", fontFamily: "inherit" };
  const focusBorder = (e: React.FocusEvent) => (e.currentTarget as HTMLElement).style.borderColor = G0;
  const blurBorder = (e: React.FocusEvent) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";

  return (
    <section id="book" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <SH badge="Appointments" title="Book Your Appointment" sub="Secure your slot with India's most loved premium salon." />
        <div className="rounded-3xl border p-8 md:p-10 shadow-2xl shadow-black/20" style={{ background: "var(--card)", borderColor: `${G0}20` }}>
          <form onSubmit={submit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name <span style={{ color: G0 }}>*</span></label>
                <input required type="text" placeholder="Your full name" value={form.name} onChange={e => set("name", e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none" style={inputStyle} onFocus={focusBorder} onBlur={blurBorder} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Mobile Number <span style={{ color: G0 }}>*</span></label>
                <input required type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => set("phone", e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none" style={inputStyle} onFocus={focusBorder} onBlur={blurBorder} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none" style={inputStyle} onFocus={focusBorder} onBlur={blurBorder} />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Select Service <span style={{ color: G0 }}>*</span></label>
                <select required value={form.service} onChange={e => set("service", e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none" style={{ ...inputStyle, appearance: "auto" }}>
                  <option value="">Choose a service</option>
                  {allSvc.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Preferred Stylist</label>
                <select value={form.stylist} onChange={e => set("stylist", e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none" style={{ ...inputStyle, appearance: "auto" }}>
                  <option value="">Any Available Stylist</option>
                  {TEAM.map(t => <option key={t.name} value={t.name}>{t.name} — {t.spec}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Preferred Date <span style={{ color: G0 }}>*</span></label>
              <input required type="date" min={new Date().toISOString().split("T")[0]} value={form.date} onChange={e => set("date", e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none" style={inputStyle} onFocus={focusBorder} onBlur={blurBorder} />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-3">
                Time Slot <span style={{ color: G0 }}>*</span>
                {form.time && <span className="ml-2 text-xs font-normal text-muted-foreground">Selected: <strong style={{ color: G0 }}>{form.time}</strong></span>}
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {SLOTS.map(slot => (
                  <button key={slot} type="button" onClick={() => set("time", slot)}
                    className="py-2.5 px-1 text-xs rounded-xl border font-medium transition-all duration-200"
                    style={form.time === slot ? { background: GL(), color: "#000", borderColor: G0 } : { borderColor: "var(--border)", color: "var(--muted-foreground)" }}>
                    {slot}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Notes</label>
              <textarea rows={3} placeholder="Any requests, allergies or notes for your stylist…" value={form.notes} onChange={e => set("notes", e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border text-sm outline-none resize-none" style={inputStyle} onFocus={focusBorder} onBlur={blurBorder} />
            </div>
            {/* Preferences */}
            <div className="space-y-3">
              {[
                { id: "wa", key: "whatsapp", icon: MessageCircle, label: "Send appointment confirmation on WhatsApp", checked: form.whatsapp },
                { id: "rem", key: "reminder", icon: Bell, label: "Remind me 2 hours before my appointment", checked: form.reminder },
              ].map(({ id, key, icon: Icon, label, checked }) => (
                <label key={id} htmlFor={id} className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all" style={{ background: "var(--background)", borderColor: checked ? `${G0}40` : "var(--border)" }}>
                  <div className="relative flex-shrink-0">
                    <input type="checkbox" id={id} checked={checked} onChange={e => set(key, e.target.checked)} className="sr-only" />
                    <div className="w-5 h-5 rounded flex items-center justify-center border-2 transition-all" style={{ background: checked ? G0 : "transparent", borderColor: checked ? G0 : "var(--border)" }}>
                      {checked && <Check className="w-3 h-3 text-black" />}
                    </div>
                  </div>
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: G0 }} />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
            <button type="submit" className="w-full py-4 rounded-2xl font-bold text-base text-black flex items-center justify-center gap-2.5 hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
              style={{ background: GL(), boxShadow: `0 8px 32px ${G0}25` }}>
              <Calendar className="w-5 h-5" /> Confirm My Appointment
            </button>
          </form>
        </div>
      </div>

      {/* Confirmation modal */}
      <AnimatePresence>
        {ok && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            onClick={reset}>
            <motion.div initial={{ scale: 0.88, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3 }}
              onClick={e => e.stopPropagation()}
              className="rounded-3xl p-10 max-w-md w-full text-center shadow-2xl border" style={{ background: "var(--card)", borderColor: `${G0}30` }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring", bounce: 0.5 }}
                className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center border-2" style={{ background: `${G0}18`, borderColor: G0 }}>
                <Check className="w-10 h-10" style={{ color: G0 }} />
              </motion.div>
              <h3 className="font-serif text-2xl font-bold mb-3">Appointment Confirmed!</h3>
              <p className="text-muted-foreground mb-6">Thank you, <strong className="text-foreground">{form.name}</strong>! Your appointment is booked at Royal Style Salon.</p>
              {(form.date || form.time) && (
                <div className="rounded-2xl p-5 mb-6 text-sm" style={{ background: `${G0}12`, border: `1px solid ${G0}30` }}>
                  <div className="flex items-center justify-center gap-2 font-semibold" style={{ color: G0 }}>
                    <Calendar className="w-4 h-4" />
                    {form.date && new Date(form.date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    {form.time && ` at ${form.time}`}
                  </div>
                  {form.service && <div className="text-muted-foreground mt-2">{form.service}{form.stylist ? ` · ${form.stylist}` : ""}</div>}
                  {form.whatsapp && <div className="text-xs mt-2" style={{ color: G0 }}>✓ WhatsApp confirmation will be sent</div>}
                  {form.reminder && <div className="text-xs mt-1" style={{ color: G0 }}>✓ Reminder set for 2 hours before</div>}
                </div>
              )}
              <p className="text-muted-foreground text-sm mb-8">Our team will reach out to confirm. We look forward to welcoming you!</p>
              <button onClick={reset} className="px-10 py-3.5 rounded-full font-bold text-black hover:opacity-90 hover:scale-105 transition-all" style={{ background: GL() }}>
                Done, See You Soon!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact() {
  const info = [
    { icon: MapPin, title: "Visit Us", lines: ["12, Royal Plaza, MG Road", "Bengaluru, Karnataka – 560001"] },
    { icon: Phone, title: "Call / WhatsApp", lines: ["+91 98765 43210", "+91 87654 32109"] },
    { icon: Mail, title: "Email Us", lines: ["hello@royalstylesalon.in", "bookings@royalstylesalon.in"] },
    { icon: Clock, title: "Working Hours", lines: ["Mon – Sat: 10:00 AM – 8:00 PM", "Sunday: 11:00 AM – 6:00 PM"] },
  ];
  return (
    <section id="contact" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SH badge="Get In Touch" title="Visit Us Today" sub="We're here for you 7 days a week. Walk in or book ahead." />
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            {info.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex gap-4 p-5 rounded-2xl border transition-all duration-300"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = `${G0}30`}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${G0}15` }}>
                  <Icon className="w-5 h-5" style={{ color: G0 }} />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-1 font-serif">{title}</div>
                  {lines.map(l => <div key={l} className="text-muted-foreground text-sm">{l}</div>)}
                </div>
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm text-white hover:opacity-90 transition-opacity shadow-lg"
                style={{ background: "linear-gradient(135deg, #25d366, #128c7e)" }}>
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
              <a href="tel:+919876543210"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm text-black hover:opacity-90 transition-opacity shadow-lg"
                style={{ background: GL() }}>
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
          {/* Map placeholder */}
          <div className="rounded-3xl overflow-hidden border shadow-2xl flex flex-col items-center justify-center gap-5 text-center p-10" style={{ minHeight: 420, background: "var(--card)", borderColor: "var(--border)" }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${G0}18`, border: `1px solid ${G0}40` }}>
              <MapPin className="w-8 h-8" style={{ color: G0 }} />
            </div>
            <div>
              <div className="font-serif text-xl font-semibold mb-2">Royal Style Salon</div>
              <div className="text-muted-foreground text-sm">12, Royal Plaza, MG Road</div>
              <div className="text-muted-foreground text-sm">Bengaluru, Karnataka – 560001</div>
            </div>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold text-black hover:opacity-90 transition-opacity"
              style={{ background: GL() }}>
              Open in Google Maps <ChevronRight className="w-4 h-4" />
            </a>
            <div className="flex items-center gap-2">
              <Stars n={5} />
              <span className="text-muted-foreground text-xs">4.9 · 1,200+ reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT CTA ─────────────────────────────────────────────────────────────
function ContactCTA() {
  return (
    <section className="py-24 px-4 bg-black text-center relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at center, ${G0}12 0%, transparent 70%)` }} />
      <div className="relative z-10 max-w-3xl mx-auto">
        <Crown className="w-10 h-10 mx-auto mb-6" style={{ color: G0 }} />
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Ready for a Royal Experience?</h2>
        <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Book your appointment today and transform your style with India's most premium salon.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <GoldBtn href="#book"><Calendar className="w-4 h-4" /> Book Appointment</GoldBtn>
          <a href="tel:+919876543210" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white border-2 hover:bg-[#c8a951]/10 transition-colors" style={{ borderColor: `${G0}50` }}>
            <Phone className="w-4 h-4" /> Call Us Now
          </a>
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
  const [search, setSearch] = useState(false);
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

  useEffect(() => {
    if (search) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [search]);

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

      {/* Search modal */}
      <AnimatePresence>{search && <SearchModal close={() => setSearch(false)} />}</AnimatePresence>

      <ScrollProgress />
      <Navigation dark={dark} setDark={setDark} openSearch={() => setSearch(true)} />

      <main>
        <Hero />
        <FeaturedCategories />
        <StatsBar />
        <Services />
        <BridalShowcase />
        <WhyUs />
        <About />
        <Team />
        <Testimonials />
        <Pricing />
        <Gallery />
        <Offers />
        <Blog />
        <FAQ />
        <Booking />
        <Contact />
        <ContactCTA />
      </main>

      <Footer />

      {/* Floating WhatsApp */}
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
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
      <AnimatePresence>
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
      </AnimatePresence>
    </>
  );
}
