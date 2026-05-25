import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  BadgeCheck, Heart, MapPin, Calendar, BookOpen, Ruler,
  ArrowRight, MessageCircle, HeartPulse, GraduationCap,
  Lock, EyeOff, Palette, Star, Target
} from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import GalleryPicker from "@/pages/gallery-picker";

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


function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 flex justify-between items-center backdrop-blur-md bg-background/60 border-b border-border/50">
        <a href="#home" className="text-xl font-serif font-bold text-primary flex items-center gap-1">
          Minh Thư <BadgeCheck className="w-5 h-5 text-blue-500" fill="currentColor" stroke="white" />
        </a>
        <div className="hidden md:flex gap-6 font-medium text-sm">
          <a href="#about" className="hover:text-primary transition-colors">Giới thiệu</a>
          <a href="#hobbies" className="hover:text-primary transition-colors">Sở thích</a>
          <a href="#relationship" className="hover:text-primary transition-colors">Tình cảm</a>
          <a href="#exam" className="hover:text-primary transition-colors">Mục tiêu</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: yHero, opacity: opacityHero }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
          <img src="/hero-bg.png" alt="Hero background" className="w-full h-full object-cover opacity-60" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/80 text-secondary-foreground text-xs font-semibold tracking-wider mb-6 backdrop-blur-sm">
              DIGITAL IDENTITY CARD
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4 flex items-center justify-center gap-3">
              Minh Thư <BadgeCheck className="w-10 h-10 text-blue-500" fill="currentColor" stroke="white" />
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light mb-4 italic">
              "Nhỏ nhắn nhưng mạnh mẽ — như đoá hoa anh đào giữa chiều vàng."
            </p>
            <p className="text-base text-primary font-semibold mb-8 tracking-wide">
              ❤️ Yêu V
            </p>
            <a href="#about" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl">
              Khám phá thêm <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Hồ sơ cá nhân</h2>
              <div className="w-20 h-1 bg-primary rounded-full"></div>
            </div>

            <div className="space-y-4">
              {[
                { icon: <span className="font-serif font-bold text-xl">T</span>, label: "Biệt danh", value: "Thư Sói 🐺" },
                { icon: <Calendar className="w-6 h-6" />, label: "Ngày sinh", value: "11/11/2011" },
                { icon: <MapPin className="w-6 h-6" />, label: "Quê quán", value: "Cổ Bì, Bình Giang, TP Hải Phòng" },
                { icon: <BookOpen className="w-6 h-6" />, label: "Học vấn", value: "THCS Cổ Bì" },
                { icon: <Ruler className="w-6 h-6" />, label: "Ngoại hình", value: "~1m50 | ~37kg" },
                { icon: <Palette className="w-6 h-6" />, label: "Màu yêu thích", value: "Hồng 🩷" },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                    <p className="font-semibold text-lg">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden relative shadow-2xl">
              <img
                src="/avatar.jpg"
                alt="Minh Thư"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-full -z-10 blur-3xl opacity-50"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary/30 rounded-full -z-10 blur-3xl opacity-50"></div>
          </div>
        </motion.div>
      </section>

      {/* Hobbies & Personality Section */}
      <section id="hobbies" className="py-20 px-6 md:px-12 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <Star className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Sở thích & Tính cách</h2>
            <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-card border border-border rounded-3xl p-6 shadow-md text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="font-serif font-bold text-xl mb-2">Vẽ</h3>
              <p className="text-muted-foreground text-sm">Thư yêu thích nghệ thuật và thể hiện bản thân qua nét vẽ — mỗi bức tranh là một câu chuyện riêng.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card border border-border rounded-3xl p-6 shadow-md text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">🩷</div>
              <h3 className="font-serif font-bold text-xl mb-2">Màu Hồng</h3>
              <p className="text-muted-foreground text-sm">Màu sắc yêu thích — nhẹ nhàng, dịu dàng và đầy sức sống, giống như chính con người Minh Thư vậy.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-card border border-border rounded-3xl p-6 shadow-md text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">🐺</div>
              <h3 className="font-serif font-bold text-xl mb-2">Thư Sói</h3>
              <p className="text-muted-foreground text-sm">Biệt danh nói lên tất cả — nhỏ nhắn nhưng có tinh thần mạnh mẽ và cá tính riêng không lẫn vào đâu được.</p>
            </motion.div>
          </div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {hobbies.map(({ label, icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-background border border-primary/30 text-sm font-medium text-primary shadow-sm hover:bg-primary/5 transition-colors"
              >
                {icon} {label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Relationship Section */}
      <section id="relationship" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left -z-10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <HeartPulse className="w-16 h-16 text-destructive mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Tình trạng mối quan hệ</h2>

            <div className="bg-card border border-border p-8 md:p-12 rounded-[2rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-destructive/5 rounded-full blur-3xl"></div>

              {/* Locked / blurred content */}
              <div className="relative mb-8 py-6">
                <div className="select-none pointer-events-none blur-sm opacity-60 space-y-3">
                  <div className="flex items-center justify-center gap-2 text-2xl font-semibold">
                    <Heart className="w-6 h-6 text-destructive" fill="currentColor" />
                    <span className="font-serif italic">██████ ████ ████████████</span>
                    <Heart className="w-6 h-6 text-destructive" fill="currentColor" />
                  </div>
                  <p className="text-muted-foreground text-lg">Ngày bắt đầu: ██/██/████ — Kỷ niệm: ████████████████</p>
                  <p className="text-muted-foreground">████████████████████████████████████████████</p>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-background/90 backdrop-blur-sm border border-border shadow-lg flex items-center justify-center">
                    <Lock className="w-8 h-8 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-foreground bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border flex items-center gap-1.5 shadow-sm">
                    <EyeOff className="w-3.5 h-3.5" /> Không công khai
                  </span>
                </div>
              </div>

              <div className="w-full h-px bg-border my-6"></div>

              <p className="text-lg text-muted-foreground mb-8">
                Muốn biết thêm về chuyện tình cảm của Thư? Nhắn tin hoặc liên hệ trực tiếp nhé 😉
              </p>

              <a
                href="https://www.facebook.com/anhh.thhu.6537147"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all font-medium shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" /> Nhắn tin với Minh Thư
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Countdown / Exam Section */}
      <section id="exam" className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-primary to-primary/80 rounded-[3rem] p-8 md:p-16 text-primary-foreground text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/hero-bg.png')] opacity-10 bg-cover mix-blend-overlay"></div>

          <div className="relative z-10">
            <GraduationCap className="w-20 h-20 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2">Kỳ thi vào Cấp 3</h2>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 mt-2">
              <Target className="w-4 h-4" />
              <span className="font-semibold text-sm tracking-wide">Mục tiêu: Trường THPT Đường An</span>
            </div>
            <p className="text-xl md:text-2xl font-light opacity-90 mb-12">
              Thời gian đếm ngược đến dấu mốc quan trọng nhất! Cố lên Minh Thư! 💪
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {Object.keys(timeLeft).length > 0 ? (
                Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col items-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-3 shadow-inner border border-white/30">
                      <span className="text-4xl md:text-5xl font-bold tabular-nums">{String(value).padStart(2, "0")}</span>
                    </div>
                    <span className="text-sm md:text-base uppercase tracking-wider font-semibold opacity-90">{unit}</span>
                  </div>
                ))
              ) : (
                <div className="text-3xl font-bold">Kỳ thi đã bắt đầu! Chúc Thư thi thật tốt! 🌟</div>
              )}
            </div>

            <p className="mt-12 text-lg italic opacity-80 font-serif">
              "Thành công không đến từ may mắn, nó đến từ sự nỗ lực không ngừng nghỉ."
            </p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-border">
        <p className="text-muted-foreground flex items-center justify-center gap-2 font-medium text-lg">
          © 2026 MINH THƯ <BadgeCheck className="w-5 h-5 text-blue-500" fill="currentColor" stroke="white" />
        </p>
        <p className="text-sm text-muted-foreground mt-2 opacity-60">All rights reserved.</p>
      </footer>

      <Toaster />
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/gallery-picker" component={GalleryPicker} />
        <Route component={Home} />
      </Switch>
    </WouterRouter>
  );
}

export default App;
