import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  BadgeCheck, Heart, MapPin, Calendar, BookOpen, Ruler,
  ArrowRight, MessageCircle, HeartPulse, GraduationCap,
  Lock, EyeOff, Palette, Star, Target, ChevronDown, Facebook, Sparkles
} from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import GalleryPicker from "@/pages/gallery-picker";
import Gallery from "@/pages/gallery";
import { FloatingParticles } from "@/components/FloatingParticles";

const calculateTimeLeft = () => {
  const difference = +new Date("2026-05-30T00:00:00") - +new Date();
  if (difference > 0) {
    return {
      ngày: Math.floor(difference / (1000 * 60 * 60 * 24)),
      giờ: Math.floor((difference / (1000 * 60 * 60)) % 24),
      phút: Math.floor((difference / 1000 / 60) % 60),
      giây: Math.floor((difference / 1000) % 60),
    };
  }
  return {} as Record<string, number>;
};

const hobbies = [
  { label: "Vẽ", icon: "🎨" },
  { label: "Màu hồng", icon: "🩷" },
  { label: "Nhỏ nhắn", icon: "🌸" },
  { label: "Thư Sói", icon: "🐺" },
  { label: "11/11", icon: "✨" },
  { label: "Cổ Bì", icon: "🏡" },
];

function AnimatedCounter({ value, label, max }: { value: number; label: string; max: number }) {
  const percentage = (value / max) * 100;
  
  return (
    <div className="flex flex-col items-center relative">
      <div className="w-24 h-24 md:w-32 md:h-32 relative flex items-center justify-center mb-3 group">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="4" />
          <motion.circle 
            cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="4"
            strokeDasharray="283"
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: 283 - (283 * percentage) / 100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </svg>
        <div className="w-20 h-20 md:w-28 md:h-28 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shadow-inner border border-white/20">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={value}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-3xl md:text-4xl font-bold tabular-nums"
            >
              {String(value).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <span className="text-sm md:text-base uppercase tracking-wider font-semibold opacity-90">{label}</span>
    </div>
  );
}

function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );
    
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const nameLetters = "Minh Thư".split("");
  const taglineWords = "Nhỏ nhắn nhưng mạnh mẽ — như đoá hoa anh đào giữa chiều vàng.".split(" ");

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground selection:bg-primary/30">
      <FloatingParticles />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-rose-400 to-primary z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 flex justify-between items-center backdrop-blur-xl bg-background/50 border-b border-border/30">
        <a href="#home" className="text-xl font-serif font-bold text-primary flex items-center gap-1 group">
          Minh Thư <BadgeCheck className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" fill="currentColor" stroke="white" />
        </a>
        <div className="hidden md:flex gap-8 font-medium text-sm">
          {["about", "hobbies", "relationship", "exam"].map((id) => (
            <a 
              key={id} 
              href={`#${id}`} 
              className={`transition-all duration-300 relative ${activeSection === id ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}
            >
              {{about: "Giới thiệu", hobbies: "Sở thích", relationship: "Tình cảm", exam: "Mục tiêu"}[id]}
              {activeSection === id && (
                <motion.div layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </a>
          ))}
          <a href="/gallery" className="text-muted-foreground hover:text-primary transition-colors">Ảnh</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: yHero, opacity: opacityHero, scale: scaleHero }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background z-10" />
          <img src="/hero-bg.png" alt="Hero background" className="w-full h-full object-cover opacity-70 mix-blend-overlay" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          {/* Two main photos */}
          <div className="flex items-end justify-center gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -40, rotate: -3 }}
              animate={{ opacity: 1, x: 0, rotate: -4 }}
              transition={{ duration: 0.9, delay: 0.1, type: "spring" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/30 rounded-3xl blur-xl animate-pulse-glow"></div>
              <div className="w-36 h-48 md:w-48 md:h-64 rounded-3xl overflow-hidden border-4 border-white/60 shadow-2xl relative z-10 ring-2 ring-primary/30">
                <img src="/main1.png" alt="Minh Thư" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, type: "spring" }}
              className="relative -mb-4"
            >
              <div className="absolute inset-0 bg-rose-400/30 rounded-3xl blur-xl animate-pulse-glow"></div>
              <div className="w-44 h-60 md:w-60 md:h-80 rounded-3xl overflow-hidden border-4 border-white/70 shadow-2xl relative z-10 ring-2 ring-rose-300/40">
                <img src="/main2.png" alt="Minh Thư" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-background flex items-center justify-center shadow-lg z-20">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></div>
              </div>
            </motion.div>
          </div>

          <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/80 text-secondary-foreground text-xs font-semibold tracking-widest mb-6 backdrop-blur-md border border-white/20 shadow-sm uppercase">
            Digital Identity Card
          </span>
          
          <h1 className="text-5xl md:text-8xl font-bold font-serif mb-6 flex items-center justify-center gap-3 overflow-hidden">
            {nameLetters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={letter === " " ? "mr-4" : ""}
              >
                {letter}
              </motion.span>
            ))}
            <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, type: "spring" }}>
              <BadgeCheck className="w-10 h-10 md:w-14 md:h-14 text-blue-500 drop-shadow-md" fill="currentColor" stroke="white" />
            </motion.div>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-light mb-6 italic h-20 md:h-auto">
            {taglineWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            ))}
          </p>
          
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
            className="text-lg text-primary font-semibold mb-10 tracking-wider flex items-center justify-center gap-2"
          >
            <HeartPulse className="w-5 h-5 text-primary animate-heartbeat" /> Yêu V
          </motion.p>
          
          <motion.a 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2 }}
            href="#about" 
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary/90 text-primary-foreground hover:bg-primary transition-all shadow-xl hover:shadow-primary/30 hover:-translate-y-1 font-medium backdrop-blur-md"
          >
            Khám phá thêm <ArrowRight className="w-4 h-4 animate-bounce-x" />
          </motion.a>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Cuộn</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 md:px-12 max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Hồ sơ cá nhân</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-rose-300 rounded-full"></div>
            </motion.div>

            <div className="space-y-4">
              {[
                { icon: <span className="font-serif font-bold text-2xl">T</span>, label: "Biệt danh", value: "Thư Sói 🐺" },
                { icon: <Calendar className="w-6 h-6" />, label: "Ngày sinh", value: "11/11/2011" },
                { icon: <MapPin className="w-6 h-6" />, label: "Quê quán", value: "Cổ Bì, Bình Giang, TP Hải Phòng" },
                { icon: <BookOpen className="w-6 h-6" />, label: "Học vấn", value: "THCS Cổ Bì" },
                { icon: <Ruler className="w-6 h-6" />, label: "Ngoại hình", value: "~1m50 | ~37kg" },
                { icon: <Palette className="w-6 h-6" />, label: "Màu yêu thích", value: "Hồng 🩷" },
              ].map(({ icon, label, value }, i) => (
                <motion.div 
                  key={label} 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 100 }}
                  className="flex items-center gap-5 p-5 rounded-2xl glass-card hover:bg-white/60 dark:hover:bg-black/60 transition-all group cursor-default hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-500 shadow-inner">
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">{label}</p>
                    <p className="font-semibold text-xl">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Avatar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary via-rose-400 to-lavender-400 rounded-[2.5rem] blur-xl opacity-30 animate-pulse-glow"></div>
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden relative shadow-2xl border-[6px] border-white/50 p-2 glass-card">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
                <img
                  src="/main2.png"
                  alt="Minh Thư"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div>
                    <h3 className="text-white font-serif text-3xl font-bold mb-1 flex items-center gap-2">Minh Thư <BadgeCheck className="w-6 h-6 text-blue-400" fill="white" stroke="currentColor"/></h3>
                    <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]"></span> Đang online
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hobbies & Personality Section */}
      <section id="hobbies" className="py-32 px-6 md:px-12 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10"></div>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-6 animate-float-slow" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Sở thích & Tính cách</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-rose-300 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: "🎨", title: "Vẽ", desc: "Thư yêu thích nghệ thuật và thể hiện bản thân qua nét vẽ — mỗi bức tranh là một câu chuyện riêng." },
              { icon: "🩷", title: "Màu Hồng", desc: "Màu sắc yêu thích — nhẹ nhàng, dịu dàng và đầy sức sống, giống như chính con người Minh Thư vậy." },
              { icon: "🐺", title: "Thư Sói", desc: "Biệt danh nói lên tất cả — nhỏ nhắn nhưng có tinh thần mạnh mẽ và cá tính riêng không lẫn vào đâu được." }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="glass-card rounded-[2rem] p-8 text-center hover:-translate-y-3 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group"
              >
                <div className="text-6xl mb-6 group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-500 drop-shadow-lg inline-block">{item.icon}</div>
                <h3 className="font-serif font-bold text-2xl mb-3 text-primary">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-4 justify-center">
            {hobbies.map(({ label, icon }, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, type: "spring", bounce: 0.5 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card border border-primary/20 text-base font-semibold text-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer shadow-sm"
              >
                <span className="text-xl">{icon}</span> {label}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Relationship Section */}
      <section id="relationship" className="py-32 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-secondary/30 -skew-y-2 transform origin-top-left -z-10"></div>
        
        {/* Floating tiny hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-400/30 text-2xl"
              initial={{ x: Math.random() * window.innerWidth, y: 1000 }}
              animate={{ y: -100, x: `+=${Math.random() * 100 - 50}`, rotate: 360 }}
              transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: "linear", delay: Math.random() * 10 }}
            >
              ❤️
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block p-4 rounded-full bg-rose-100/50 backdrop-blur-md mb-8 shadow-inner border border-rose-200/50">
              <HeartPulse className="w-16 h-16 text-rose-500 animate-heartbeat drop-shadow-md" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-10 text-foreground">Góc nhỏ bí mật</h2>

            <div className="glass-card p-8 md:p-14 rounded-[3rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-100/20 via-transparent to-rose-200/20 animate-shimmer mix-blend-overlay"></div>
              
              {/* Locked / blurred content */}
              <div className="relative mb-10 py-10 rounded-2xl border border-white/20 bg-white/10 shadow-inner">
                <div className="select-none pointer-events-none blur-[6px] opacity-40 space-y-4">
                  <div className="flex items-center justify-center gap-3 text-3xl font-semibold">
                    <Heart className="w-8 h-8 text-rose-500" fill="currentColor" />
                    <span className="font-serif italic">██████ ████ ████████████</span>
                    <Heart className="w-8 h-8 text-rose-500" fill="currentColor" />
                  </div>
                  <p className="text-muted-foreground text-xl">Ngày bắt đầu: ██/██/████ — Kỷ niệm: ████████████</p>
                  <p className="text-muted-foreground text-lg">████████████████████████████████████████████</p>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
                    className="w-20 h-20 rounded-full bg-white/80 backdrop-blur-md border border-rose-100 shadow-xl flex items-center justify-center cursor-help"
                  >
                    <Lock className="w-10 h-10 text-rose-400" />
                  </motion.div>
                  <span className="text-sm font-semibold text-rose-600 bg-white/80 backdrop-blur-md px-5 py-2 rounded-full border border-rose-100 flex items-center gap-2 shadow-md tracking-wider uppercase">
                    <EyeOff className="w-4 h-4" /> Không công khai
                  </span>
                </div>
              </div>

              <div className="w-2/3 h-px bg-gradient-to-r from-transparent via-border to-transparent mx-auto my-8"></div>

              <p className="text-xl text-muted-foreground mb-10 font-serif italic">
                Muốn biết thêm về chuyện tình cảm của Thư? <br className="hidden md:block"/>Nhắn tin hoặc liên hệ trực tiếp nhé 😉
              </p>

              <a
                href="https://www.facebook.com/anhh.thhu.6537147"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 transition-all font-semibold shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 text-lg"
              >
                <Facebook className="w-6 h-6" /> Nhắn tin với Minh Thư
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Countdown / Exam Section */}
      <section id="exam" className="py-32 px-6 md:px-12 max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[3rem] p-10 md:p-20 text-white text-center relative overflow-hidden shadow-2xl border border-white/20 animate-gradient-xy bg-gradient-to-br from-primary via-rose-400 to-purple-400"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/hero-bg.png')] opacity-20 bg-cover mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]"></div>

          <div className="relative z-10">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <GraduationCap className="w-24 h-24 mx-auto mb-8 drop-shadow-lg text-white" />
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-md">Kỳ thi vào Cấp 3</h2>
            
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-10 mt-2 shadow-inner border border-white/30">
              <Target className="w-5 h-5 text-yellow-300" />
              <span className="font-semibold text-base md:text-lg tracking-wide">Mục tiêu: Trường THPT Đường An</span>
            </div>
            
            <p className="text-xl md:text-2xl font-light opacity-90 mb-16 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              Thời gian đếm ngược đến dấu mốc quan trọng nhất! Cố lên Minh Thư! 💪
            </p>

            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              {Object.keys(timeLeft).length > 0 ? (
                <>
                  <AnimatedCounter value={timeLeft.ngày} label="Ngày" max={365} />
                  <AnimatedCounter value={timeLeft.giờ} label="Giờ" max={24} />
                  <AnimatedCounter value={timeLeft.phút} label="Phút" max={60} />
                  <AnimatedCounter value={timeLeft.giây} label="Giây" max={60} />
                </>
              ) : (
                <div className="text-4xl font-bold bg-white/20 p-8 rounded-3xl backdrop-blur-md border border-white/30">
                  🎉 Kỳ thi đã bắt đầu! Chúc Thư thi thật tốt! 🌟
                </div>
              )}
            </div>

            <p className="mt-20 text-2xl italic opacity-90 font-serif drop-shadow-md">
              "Thành công không đến từ may mắn,<br className="md:hidden"/> nó đến từ sự nỗ lực không ngừng nghỉ."
            </p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center border-t border-border/50 relative z-10 bg-background/50 backdrop-blur-md mt-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-center gap-4 mb-8">
            <a href="https://www.facebook.com/anhh.thhu.6537147" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-blue-600 hover:bg-blue-50 transition-all hover:-translate-y-1">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          
          <div className="text-foreground flex items-center justify-center gap-2 font-serif font-bold text-2xl mb-4 group cursor-pointer">
            © 2026 MINH THƯ 
            <motion.span whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.5 }} className="inline-block relative">
               <span className="absolute inset-0 bg-blue-400 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></span>
               <BadgeCheck className="w-7 h-7 text-blue-500 relative z-10" fill="currentColor" stroke="white" />
            </motion.span>
          </div>
          <p className="text-sm text-muted-foreground font-medium tracking-widest uppercase">Thiết kế với 🩷 và sự chân thành</p>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/gallery" component={Gallery} />
        <Route path="/gallery-picker" component={GalleryPicker} />
        <Route component={Home} />
      </Switch>
    </WouterRouter>
  );
}

export default App;
