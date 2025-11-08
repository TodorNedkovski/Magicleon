import React, { useEffect, useMemo, useState } from "react";
import "./prices.css"
import "./Hero.css"; // ще направим стиловете по-долу
import heroImage from "./assets/front-image.png";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Phone, Mail, MapPin, Menu, X, ShieldCheck, Timer, Instagram, Facebook, PhoneCall, Globe } from "lucide-react";

/**
 * MAGICLEON – production‑ready landing (single file)
 * - Tailwind + shadcn/ui + framer-motion
 * - i18n (BG/EN) with simple dictionary
 * - SEO meta + JSON‑LD structured data
 * - Lead form with fetch('/api/lead') and graceful mailto fallback
 * - Uses your real logo if you place `/public/logo.png` (Next.js) or `/logo.png` (CRA/Vite)
 */

const brand = {
  primary: "#0A1931",
  accent: "#00B8D9",
  accent2: "#2ecc71",
  light: "#01050aff",
};

// --- i18n dictionary ---
const dict = {
  bg: {
    nav: ["Услуги", "Галерия", "Защо ние", "Отзиви", "Контакт"],
    h1: "Чистота, която впечатлява.",
    h1sub:
      "Професионално дълбоко почистване на седалки и мокети за кина, театри, хотели и конферентни зали.",
    cta1: "Свържи се с нас",
    cta2: "Виж резултати",
    badges: ["Сертификати и безопасни препарати", "Бързо съхнене"],
    servicesTitle: "Услуги",
    servicesSub: "Гъвкави пакети за обекти с голям трафик и високи изисквания за хигиена.",
    services: [
      {
        t: "Почистване на седалки",
        d: "Кина, театри, конферентни зали – дълбоко извличане и неутрализиране на миризми.",
      },
      {
        t: "Мокети и килими",
        d: "Екстракция и машинно третиране за високоустойчиви настилки.",
      },
      { t: "Абонаментни планове", d: "Месечни/тримесечни посещения, извън работно време." },
    ],
    galleryTitle: "Галерия ‘Преди/След’",
    gallerySub: "Резултатите говорят сами.",
    whyTitle: "Защо да изберете MAGICLEON?",
    why: [
      "Професионална техника и сертифицирани препарати",
      "Дълбоко извличане на замърсявания и неутрализиране на миризми",
      "Бързо съхнене и гъвкав график (извън работно време)",
      "Обучен екип и документация за хигиенен контрол",
    ],
    reviewsTitle: "Какво казват клиентите",
    reviewsNote: "Добавете реални отзиви, когато започнат да се събират.",
    contactTitle: "Свържете се с нас",
    contactSub:
      "Опишете обекта (брой места, квадратура на мокета) и предпочитан час за оглед.",
    form: {
      name: "Име и фирма",
      phone: "Телефон",
      email: "Имейл",
      msg: "Описание на обекта",
      submit: "Изпрати запитване",
      sentTitle: "Благодарим за запитването!",
      sentText: "Ще се свържем с вас скоро.",
      consent:
        "С изпращане се съгласявате с обработка на данни за целите на контакт.",
    },
    before: "Преди",
    after: "След",
    claimSurvey: "Заяви оглед",
    footerLegalUse: "Условия за ползване",
    footerLegalPrivate: 'Политика за поверителност',
  },
  en: {
    nav: ["Services", "Gallery", "Why Us", "Reviews", "Contact"],
    h1: "Cleanliness that impresses.",
    h1sub:
      "Professional deep cleaning of seats and carpets for cinemas, theaters, hotels and conference halls.",
    cta1: "Contact us",
    cta2: "See results",
    badges: ["Certified safe detergents", "Quick drying"],
    servicesTitle: "Services",
    servicesSub:
      "Flexible packages for high‑traffic venues with strict hygiene standards.",
    services: [
      { t: "Seat cleaning", d: "Cinemas, theaters, halls – deep extraction and odor removal." },
      { t: "Carpets & rugs", d: "Extraction and machine treatment for durable floorings." },
      { t: "Subscription plans", d: "Monthly/quarterly visits, outside business hours." },
    ],
    galleryTitle: "Before / After Gallery",
    gallerySub: "Results speak for themselves.",
    whyTitle: "Why choose MAGICLEON?",
    why: [
      "Pro‑grade machines and certified detergents",
      "Deep extraction and odor neutralization",
      "Quick drying and flexible scheduling (off‑hours)",
      "Trained crew and hygiene control docs",
    ],
    reviewsTitle: "What clients say",
    reviewsNote: "Add real testimonials as they arrive.",
    contactTitle: "Get in touch",
    contactSub:
      "Describe your venue (seat count, carpet area) and preferred time for survey.",
    form: {
      name: "Name & company",
      phone: "Phone",
      email: "Email",
      msg: "Venue description",
      submit: "Send request",
      sentTitle: "Thanks for your request!",
      sentText: "We will contact you shortly.",
      consent: "By sending you consent to data processing for contact purposes.",
    },
    before: "Before",
    after: "After",
    claimSurvey: "Book a survey",
    footerLegalPrivate: "Privacy Policy",
    footerLegalUse: "Terms",
  },
};

const useLang = () => {
  const [lang, setLang] = useState<'bg' | 'en'>(() => (typeof navigator !== 'undefined' && navigator.language?.startsWith('bg') ? 'bg' : 'bg'));
  return { lang, setLang, t: dict[lang] } as const;
};

{/*  */}

const Logo = ({ className = "h-9 w-auto" }: { className?: string }) => (
  <div className={`flex items-center gap-[2px] ${className}`}>
    {/* "M" като лого */}
     <img src="/magicleon_logo.png" alt="MAGICLEON" className="h-12 w-12 sm:h-16 sm:w-16 object-contain" onError={(e)=>{(e.currentTarget as HTMLImageElement).style.display='none';}}/>

    {/* Останалата част от думата */}
    <span className="font-extrabold tracking-wide text-white text-xl md:text-2xl ml-1 sm:-ml-2 md:-ml-3">
      AGICLEON
    </span>
  </div>
);

const links = (t: typeof dict.bg) => [
  { href: "#services", label: t.nav[0] },
  { href: "#gallery", label: t.nav[1] },
  { href: "#why", label: t.nav[2] },
  { href: "#reviews", label: t.nav[3] },
  { href: "#contact", label: t.nav[4] },
];

{/*const BeforeAfter = ({ title, t }: { title: string; t: typeof dict.bg }) => (
  <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/10">
    <div className="grid grid-cols-2 h-48 md:h-64">

      <img src="./public/unnamed (3).jpg"></img>
      <img src="./public/unnamed (4).jpg"></img>
    </div>
    <div className="absolute bottom-3 left-3 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs md:text-sm shadow">{title}</div>
  </div>
); */}


      {/*<div className="bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-sm md:text-base">{t.before}</div>
      <div className="bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-slate-900 font-semibold text-sm md:text-base">{t.after}</div>*/}

export default function MagicLeonLanding() {
  const { lang, setLang, t } = useLang();
  const [openMenu, setOpenMenu] = useState(false);

  
  const year = useMemo(() => new Date().getFullYear(), []);

  // --- SEO meta & JSON‑LD ---
  useEffect(() => {
    document.title = `MAGICLEON – ${t.h1}`;
    const metaDesc = ensureMeta('description');
    metaDesc.content = t.h1sub;

    const ogTitle = ensureMeta('og:title'); ogTitle.content = 'MAGICLEON';
    const ogDesc = ensureMeta('og:description'); ogDesc.content = t.h1sub;
    const ogType = ensureMeta('og:type'); ogType.content = 'website';

    // JSON-LD
    const scriptId = 'magicleon-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const data = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "MAGICLEON",
      image: ["/logo.png"],
      description: t.h1sub,
      telephone: "+359 89 7341313",
      areaServed: "Bulgaria",
      url: typeof window !== 'undefined' ? window.location.origin : '',
      sameAs: ["https://www.facebook.com/magicleon", "https://www.instagram.com/magicleon"],
      address: { "@type": "PostalAddress", addressLocality: "Sofia", addressCountry: "BG" }
    } as const;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = scriptId;
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(data);
  }, [t]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1730] via-[#0A1931] to-[#050914] text-slate-100 overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/5 bg-white/0 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 overflow-x-hidden">
          <div className="flex h-16 items-center justify-between">
            <a href="#top" onClick={(e)=>{e.preventDefault(); scrollToSection('#top');}}>
              <Logo />
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              {links(t).map(l => (
                <a key={l.href} href={l.href} onClick={(e)=>{e.preventDefault(); scrollToSection(l.href);}} className="text-sm font-medium text-slate-200 hover:text-white/90 transition">
                  {l.label}
                </a>
              ))}
              <LangSwitch lang={lang} setLang={setLang} />
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="rounded-2xl text-sm font-semibold shadow-lg" style={{backgroundColor: brand.accent, color: "#04111f"}}>{t.claimSurvey}</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-xl w-full max-w-[560px] border-none bg-transparent shadow-none p-0" showCloseButton={false}>
                  <div className="flex w-full justify-center px-4 py-6 sm:px-0">
                    <LeadForm
                      compact
                      t={t}
                      lang={lang}
                      closeSlot={
                        <DialogClose className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-slate-900">
                          <span className="sr-only">{lang === 'bg' ? 'Затвори' : 'Close'}</span>
                          <span aria-hidden className="text-sm font-semibold leading-none">X</span>
                        </DialogClose>
                      }
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </nav>

            {/* Mobile menu button */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100" onClick={()=>setOpenMenu(v=>!v)} aria-label="Отвори меню">
              {openMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {openMenu && (
          <div className="md:hidden border-t border-white/10">
            <div className="mx-auto max-w-7xl px-4 py-3 space-y-1">
              {links(t).map(l => (
                <a key={l.href} href={l.href} onClick={(e)=>{e.preventDefault(); setOpenMenu(false); scrollToSection(l.href);}} className="block px-2 py-2 rounded-lg hover:bg-white/10">
                  {l.label}
                </a>
              ))}
              <div className="flex items-center gap-2 px-2 pt-2">
                <LangSwitch lang={lang} setLang={setLang} />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden flex justify-center">
        <div className="absolute inset-0 opacity-30 items-center pointer-events-none" style={{backgroundImage: `radial-gradient(600px 200px at 0% 0%, ${brand.accent}33, transparent), radial-gradient(600px 200px at 100% 0%, ${brand.accent2}33, transparent)`}} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-2 flex flex-col items-center text-center">
          <div className="grid lg:grid-cols-2 gap-10 flex justify-center">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-3xl md:text-5xl font-extrabold leading-tight">
                {t.h1}
              </motion.h1>
              <p className="mt-4 text-slate-300 max-w-xl">{t.h1sub}</p>
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <Button onClick={(e)=>{e.preventDefault(); scrollToSection('#contact');}} size="lg" className="rounded-2xl text-base font-semibold shadow-xl" style={{backgroundColor: brand.accent, color: "#04111f"}}>
                  <PhoneCall className="mr-2 h-5 w-5"/> {t.cta1}
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> {t.badges[0]}</span>
                <span className="inline-flex items-center gap-2"><Timer className="h-4 w-4"/> {t.badges[1]}</span>
              </div>
            </div>
            <div className="hero-image">
              <img className="hero-image img" src={heroImage} alt="Magicleon cleaning" />
            </div>

{/*             <motion.div initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} transition={{duration:0.6, delay:0.1}} className="grid grid-cols-2 gap-4">
              <BeforeAfter title="Кино – ред 12" t={t}/>
              <BeforeAfter title="Хотел – конферентна зала" t={t}/>
              <BeforeAfter title="Театър – балкон" t={t}/>
              <BeforeAfter title="Мокет – лоби" t={t}/>
            </motion.div>*/}
          </div>
        </div>
      </section>


<section id="services" className="pt-16 pb-20 bg-white/5">
      <div className="container">
        <h1 className="section-title">Цени на услугите</h1>
        <p className="lead">
          Всички цени са в <strong> лева (лв)</strong> и
          <strong> евро (€)</strong>
        </p>

        <div className="pricing-grid">
          <div className="price-card">
            <h2 className="card-title">Седалки</h2>
            <ul className="price-list">
              <li>
                <span className="label">Текстилна седалка + гръб</span>
                <span className="price">
                  15.59 лв/7.97 €<br />
                </span>
              </li>
              <li>
                <span className="label">Кожена седалка + гръб</span>
                <span className="price">
                  17.99 лв/9.19 €<br />
                </span>
              </li>
              <li>
                <span className="label">Кожена седалка + подхранване</span>
                <span className="price">
                  22.79 лв/11.65 €<br />
                </span>
              </li>
            </ul>
          </div>

          <div className="price-card">
            <h2 className="card-title">Дивани</h2>
            <ul className="price-list">
              <li>
                <span className="label">Диван 2 места (тапицерия)</span>
                <span className="price">
                    53.99 лв / 27.59 €<br />
                </span>
              </li>
              <li>
                <span className="label">Диван 3 места (тапицерия)</span>
                <span className="price">
                  65.99 лв / 33.74 €<br />
                </span>
              </li>
              <li>
                <span className="label">Допълнително място</span>
                <span className="price">
                  12.00 лв / 6.14 €<br />
                </span>
              </li>
            </ul>
            <hr />
            <ul className="price-list">
              <li>
                <span className="label">Кожен диван 2 места + подхранване</span>
                <span className="price">
                  59.99 лв / 30.73 €<br />
                </span>
              </li>
              <li>
                <span className="label">Кожен диван 3 места + подхранване</span>
                <span className="price">
                  81.59 лв / 41.83 €<br />
                </span>
              </li>
              <li>
                <span className="label">Допълнително място</span>
                <span className="price">
                  12.00 лв / 6.14 €<br />
                </span>
              </li>
            </ul>
          </div>

          <div className="price-card">
            <h2 className="card-title">Мокети и килими</h2>
            <ul className="price-list">
              <li>
                <span className="label">Почистване на квадратен метър</span>
                <span className="price">
                  6.59 лв / 3.37 €<br />
                </span>
              </li>
            </ul>

            <p className="note">
              Всички услуги включват третиране на петна и не изискват
              допълнителни такси.
            </p>
          </div>
        </div>
      </div>
    </section>

    
    {/*}
      <section id="reviews" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold">{t.reviewsTitle}</h2>
            <p className="mt-3 text-slate-300">{t.reviewsNote}</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { name: "Кино Арена", text: "Залите ни са видимо по‑свежи, а миризмите изчезнаха." },
              { name: "Хотел Централ", text: "Работиха през нощта – нулево прекъсване за гостите." },
              { name: "Театър Нова Сцена", text: "Седалките изглеждат като нови преди премиера." },
            ].map((r,i)=> (
              <Card key={i} className="bg-white/5 border-white/10 rounded-2xl">
                <CardContent className="p-6">
                  <p className="text-sm text-slate-200">“{r.text}”</p>
                  <div className="mt-4 text-xs text-slate-400">— {r.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>*/}

      {/* Contact */}
      <section id="contact" className="py-20 ">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">{t.contactTitle}</h2>
              <p className="mt-3 text-slate-300">{t.contactSub}</p>
              <div className="mt-6 space-y-3 text-slate-200">
                <div className="flex items-center gap-3"><Phone className="h-5 w-5"/> <a href="tel:+359 89 7341313" className="hover:underline">+359 89 7341313</a></div>
                <div className="flex items-center gap-3"><Mail className="h-5 w-5"/> <a href="mailto:contact@magicleon.bg" className="hover:underline">contact@magicleon.bg</a></div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5"/> София, България</div>
                <div className="flex items-center gap-3"><Instagram className="h-5 w-5"/> @magicleon • <Facebook className="h-5 w-5 ml-2"/> /magicleon</div>
              </div>
            </div>
              <LeadForm t={t} lang={lang} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3"> 
            <Logo className="h-8" />
            <span className="text-xs text-slate-400">© {year} MAGICLEON. All rights reserved.</span>
          </div>
          <div className="flex gap-2">
          <div className="text-xs text-slate-400 cursor-pointer hover:underline" onClick={()=>window.open("Terms.html")}> {t.footerLegalUse}</div>
          <div className="text-xs text-slate-400 cursor-pointer hover:underline" onClick={()=>window.open("Privacy.html")}> {t.footerLegalPrivate}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LangSwitch({ lang, setLang }: { lang: 'bg'|'en'; setLang: (l:'bg'|'en')=>void }){
  return (
    <div className="flex items-center gap-2 text-xs">
      <Globe className="h-4 w-4"/>
      <button onClick={()=>setLang('bg')} className={`px-2 py-1 rounded-lg transition-colors ${lang==='bg'?'bg-black text-white':'bg-gray-200 text-black hover:bg-gray-300'}`}>BG</button>
      <button onClick={()=>setLang('en')} className={`px-2 py-1 rounded-lg transition-colors ${lang==='en'?'bg-black text-white hover:bg-gray-900':'bg-gray-200 text-black hover:bg-gray-300'}`}>EN</button>
    </div>
  );
}

function ensureMeta(name: string){
  const key = name.startsWith('og:') ? 'property' : 'name';
  let el = document.querySelector(`meta[${key}='${name}']`) as HTMLMetaElement | null;
  if (!el){ el = document.createElement('meta'); el.setAttribute(key, name); document.head.appendChild(el); }
  return el!;
}

function LeadForm({ compact = false, t, closeSlot, lang = 'bg' }: { compact?: boolean; t: typeof dict.bg; closeSlot?: React.ReactNode; lang?: 'bg' | 'en' }) {
  interface FormData {
    name: string;
    email: string;
    phone: string;
    message: string;
  }

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const successMessage =
    lang === "bg"
      ? "Успех: заявката беше изпратена успешно!"
      : "Success: your request was sent successfully!";
  const validationErrorMessage =
    lang === "bg"
      ? "Грешка: проверете въведените данни и опитайте отново."
      : "Error: please verify the details and try again.";
  const networkErrorMessage =
    lang === "bg"
      ? "Възникна проблем при изпращането. Моля, опитайте отново след малко."
      : "We couldn’t send the request. Please try again in a moment.";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "920e2249-68c9-440f-ad1d-30f1a1d361dc",
          to: "contact@magicleon.com",
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        alert(successMessage);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        alert(validationErrorMessage);
      }
    } catch {
      alert(networkErrorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const labels = {
    title: compact ? (t.claimSurvey ?? "Заяви оглед") : (t.contactTitle ?? "Свържете се с нас"),
    name: t.form?.name ?? "Име",
    email: t.form?.email ?? "Имейл",
    phone: t.form?.phone ?? "Телефон",
    message: t.form?.msg ?? "Съобщение",
    submit: t.form?.submit ?? "Изпрати запитване",
    submitting: "Изпращане...",
  };

  const containerClass = compact
    ? "relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-[#0A1730] via-[#0E2144] to-[#030a18] border border-cyan-400/20 shadow-2xl shadow-cyan-900/40 text-slate-100 px-6 py-7 sm:p-8"
    : "w-full max-w-md mx-auto rounded-2xl bg-white text-gray-900 shadow-2xl border border-slate-200/60 p-8";

  const showHeading = compact;

  const titleClass = compact
    ? "text-2xl font-semibold text-white text-center mb-5 pr-8"
    : "text-2xl font-semibold text-center text-slate-900 mb-4";

  const labelClass = compact
    ? "block text-sm font-medium text-slate-200"
    : "block text-sm font-medium text-slate-700";

  const inputClass = compact
    ? "w-full rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/70 focus:border-transparent transition"
    : "w-full rounded-xl bg-white border border-slate-200 px-3 py-2.5 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition";

  const formSpacingClass = compact ? "space-y-3" : "space-y-4";
  const textAreaRows = compact ? 3 : 4;

  return (
    <div className={containerClass}>
      {compact && closeSlot && (
        <div className="absolute right-4 top-4">
          {closeSlot}
        </div>
      )}
      {showHeading && (
        <h2 className={titleClass}>{labels.title}</h2>
      )}
      <form onSubmit={handleSubmit} className={formSpacingClass}>
        <div className="space-y-1">
          <label className={labelClass}>{labels.name}</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>{labels.email}</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>{labels.phone}</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>{labels.message}</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={textAreaRows}
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl font-semibold transition hover:brightness-110 disabled:opacity-50 shadow-lg shadow-cyan-500/20"
          style={{ backgroundColor: brand.accent, color: "#04111f" }}
        >
          {isSubmitting ? labels.submitting : labels.submit}
        </button>
      </form>
    </div>
  );
}












