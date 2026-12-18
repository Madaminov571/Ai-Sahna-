"use client";

import { useState } from "react";
import {
  ArrowRight, Sparkles, Video, Image as ImageIcon, MessageCircle,
  WandSparkles, Menu, X, Globe2, Play, Layers3, Zap
} from "lucide-react";

type Lang = "UZ" | "EN" | "RU";

const copy = {
  UZ: {
    nav: ["Imkoniyatlar", "Qanday ishlaydi", "Narxlar"],
    badge: "Yangi avlod sun’iy intellekti",
    titleA: "G‘oyalaringizni",
    titleB: "haqiqiy sahnaga",
    titleC: "aylantiring.",
    desc: "Video, rasm va matn yaratish — barchasi bitta aqlli platformada. Tasavvuringizga chegara qo‘ymang.",
    start: "Bepul boshlash",
    explore: "Imkoniyatlarni ko‘rish",
    studio: "AI Studio",
    prompt: "Bugun nimani yaratamiz?",
    promptHint: "G‘oyangizni shu yerga yozing...",
    create: "Yaratish",
    tools: "Ijodiy imkoniyatlar",
    toolsDesc: "Bitta platforma. Cheksiz imkoniyatlar.",
    video: "AI Video",
    videoDesc: "Matndan qisqa videolar yarating.",
    image: "AI Image",
    imageDesc: "Tasavvuringizdagi rasmlarni yarating.",
    chat: "AI Chat",
    chatDesc: "Savollaringizga aqlli javoblar oling.",
    soon: "Tez orada",
    footer: "G‘oyalar uchun yangi sahna."
  },
  EN: {
    nav: ["Features", "How it works", "Pricing"],
    badge: "Next-generation artificial intelligence",
    titleA: "Turn your ideas",
    titleB: "into a real stage",
    titleC: "for creation.",
    desc: "Create videos, images and text — all in one intelligent platform. Your imagination has no limits.",
    start: "Get started free",
    explore: "Explore features",
    studio: "AI Studio",
    prompt: "What shall we create today?",
    promptHint: "Describe your idea here...",
    create: "Create",
    tools: "Creative tools",
    toolsDesc: "One platform. Endless possibilities.",
    video: "AI Video",
    videoDesc: "Turn text prompts into short videos.",
    image: "AI Image",
    imageDesc: "Create images from your imagination.",
    chat: "AI Chat",
    chatDesc: "Get intelligent answers to your questions.",
    soon: "Coming soon",
    footer: "A new stage for ideas."
  },
  RU: {
    nav: ["Возможности", "Как это работает", "Тарифы"],
    badge: "Искусственный интеллект нового поколения",
    titleA: "Превратите идеи",
    titleB: "в настоящую сцену",
    titleC: "для творчества.",
    desc: "Создавайте видео, изображения и тексты — всё на одной интеллектуальной платформе.",
    start: "Начать бесплатно",
    explore: "Возможности",
    studio: "AI Studio",
    prompt: "Что создадим сегодня?",
    promptHint: "Опишите свою идею...",
    create: "Создать",
    tools: "Творческие инструменты",
    toolsDesc: "Одна платформа. Безграничные возможности.",
    video: "AI Video",
    videoDesc: "Создавайте короткие видео из текста.",
    image: "AI Image",
    imageDesc: "Создавайте изображения по своей идее.",
    chat: "AI Chat",
    chatDesc: "Получайте умные ответы на вопросы.",
    soon: "Скоро",
    footer: "Новая сцена для ваших идей."
  }
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("UZ");
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const t = copy[lang];

  const cards = [
    { icon: Video, name: t.video, desc: t.videoDesc, tag: "VIDEO", tone: "violet" },
    { icon: ImageIcon, name: t.image, desc: t.imageDesc, tag: "IMAGE", tone: "blue" },
    { icon: MessageCircle, name: t.chat, desc: t.chatDesc, tag: "CHAT", tone: "pink" },
  ];

  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="AI Sahna home">
          <span className="brand-mark"><Sparkles size={20} /></span>
          <span>AI<span className="brand-light">SAHNA</span></span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {t.nav.map((item, i) => <a key={item} href={i === 0 ? "#features" : i === 1 ? "#studio" : "#footer"} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>

        <div className="header-actions">
          <div className="language">
            <Globe2 size={15} />
            <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label="Select language">
              <option value="UZ">UZ</option>
              <option value="EN">EN</option>
              <option value="RU">RU</option>
            </select>
          </div>
          <a className="header-cta" href="#studio">{t.start}<ArrowRight size={16} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" />{t.badge}</div>
          <h1>{t.titleA}<br /><span className="gradient-text">{t.titleB}</span><br />{t.titleC}</h1>
          <p className="hero-desc">{t.desc}</p>
          <div className="hero-buttons">
            <a className="primary-btn" href="#studio">{t.start}<ArrowRight size={18} /></a>
            <a className="secondary-btn" href="#features"><Play size={16} />{t.explore}</a>
          </div>
          <div className="hero-note"><span className="avatars">✦ ◈ ✧</span> <span>AI-powered creative platform</span></div>
        </div>

        <div className="visual-wrap">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="visual-card">
            <div className="visual-top"><span className="tiny-logo"><Sparkles size={14} /></span><span>SAHNA / 001</span><span className="status"><i /> LIVE</span></div>
            <div className="visual-art">
              <div className="art-sun" />
              <div className="art-mountain mountain-back" />
              <div className="art-mountain mountain-front" />
              <div className="art-floor" />
              <div className="art-caption">IMAGINE<br /><b>BEYOND.</b></div>
              <div className="art-spark spark-a">✦</div><div className="art-spark spark-b">✧</div>
            </div>
            <div className="visual-bottom"><span><WandSparkles size={14} /> AI GENERATED</span><span>4K · CREATIVE</span></div>
          </div>
          <div className="float-chip chip-top"><Zap size={15} /> Powered by AI</div>
          <div className="float-chip chip-bottom"><Layers3 size={15} /> All tools in one place</div>
        </div>
        <div className="hero-bottom-line"><span>01 / CREATIVE UNIVERSE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="studio-section" id="studio">
        <div className="section-kicker"><span /> {t.studio}</div>
        <div className="studio-panel">
          <div className="studio-heading"><div><h2>{t.prompt}</h2><p>Bring your imagination to life with AI.</p></div><span className="studio-icon"><Sparkles /></span></div>
          <div className="prompt-box">
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t.promptHint} />
            <button onClick={() => alert(lang === "UZ" ? "AI yaratish xizmati keyingi bosqichda ulanadi." : lang === "RU" ? "Генерация AI будет подключена на следующем этапе." : "AI generation will be connected in the next stage.")} disabled={!prompt.trim()}>{t.create}<ArrowRight size={17} /></button>
          </div>
          <div className="prompt-foot"><span><Sparkles size={13} /> AI Sahna creative engine</span><span>0 / 500</span></div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-kicker"><span /> 02 — EXPLORE</div>
        <div className="section-heading"><div><h2>{t.tools}</h2><p>{t.toolsDesc}</p></div><span className="heading-mark">✳</span></div>
        <div className="feature-grid">
          {cards.map((card) => {
            const Icon = card.icon;
            return <article className={`feature-card ${card.tone}`} key={card.name}>
              <div className="card-top"><span className="feature-icon"><Icon size={22} /></span><span className="card-tag">{card.tag}</span></div>
              <div><h3>{card.name}</h3><p>{card.desc}</p></div>
              <div className="card-bottom"><span>{t.soon}</span><ArrowRight size={18} /></div>
            </article>;
          })}
        </div>
      </section>

      <footer id="footer"><a className="brand" href="#"><span className="brand-mark"><Sparkles size={18} /></span><span>AI<span className="brand-light">SAHNA</span></span></a><p>{t.footer}</p><span>© 2026 AI SAHNA</span></footer>
    </main>
  );
}
