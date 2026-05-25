import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { BadgeCheck, Heart, MapPin, Calendar, BookOpen, Ruler, ArrowRight, Clock, MessageCircle, HeartPulse, GraduationCap, Lock, EyeOff } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";

const calculateTimeLeft = () => {
  const difference = +new Date("2026-05-30T00:00:00") - +new Date();
  let timeLeft = {};

  if (difference > 0) {
    timeLeft = {
      ngày: Math.floor(difference / (1000 * 60 * 60 * 24)),
      giờ: Math.floor((difference / (1000 * 60 * 60)) % 24),
      phút: Math.floor((difference / 1000 / 60) % 60),
      giây: Math.floor((difference / 1000) % 60)
    };
  }
  return timeLeft as Record<string, number>;
};

function App() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 flex justify-between items-center backdrop-blur-md bg-background/60 border-b border-border/50">
        <a href="#home" className="text-xl font-serif font-bold text-primary flex items-center gap-1">
          Minh Thư <BadgeCheck className="w-5 h-5 text-blue-500" fill="currentColor" stroke="white" />
        </a>
        <div className="hidden md:flex gap-6 font-medium text-sm">
          <a href="#about" className="hover:text-primary transition-colors">Giới thiệu</a>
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
            <p className="text-xl md:text-2xl text-muted-foreground font-light mb-8 italic">
              "Petite, spirited, and ready to conquer the world."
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
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="font-serif font-bold text-xl">T</span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Biệt danh</p>
                  <p className="font-semibold text-lg">Thư Sói</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Ngày sinh</p>
                  <p className="font-semibold text-lg">11/11/2011</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Quê quán</p>
                  <p className="font-semibold text-lg">Cổ Bì, Bình Giang, TP Hải Phòng</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Học vấn</p>
                  <p className="font-semibold text-lg">THCS Cổ Bì</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Ruler className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Ngoại hình</p>
                  <p className="font-semibold text-lg">~1m50 | ~37kg <span className="text-muted-foreground text-sm font-normal italic">(nhỏ nhắn, đáng yêu)</span></p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[3/4] rounded-[2rem] bg-gradient-to-tr from-primary/20 to-secondary/40 overflow-hidden relative shadow-2xl p-4">
               <div className="w-full h-full rounded-[1.5rem] bg-background/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-center p-8">
                  <p className="font-serif text-2xl italic text-primary/80">"Soft yet confident — like fresh cherry blossoms with golden afternoon light."</p>
               </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-full -z-10 blur-3xl opacity-50"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary/30 rounded-full -z-10 blur-3xl opacity-50"></div>
          </div>
        </motion.div>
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

            <div className="bg-card border border-card-border p-8 md:p-12 rounded-[2rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-destructive/5 rounded-full blur-3xl"></div>

              {/* Locked / blurred content */}
              <div className="relative mb-8">
                {/* Blurred placeholder text */}
                <div className="select-none pointer-events-none blur-sm opacity-60 space-y-3">
                  <div className="flex items-center justify-center gap-2 text-2xl font-semibold">
                    <Heart className="w-6 h-6 text-destructive" fill="currentColor" />
                    <span className="font-serif italic">██████ ████ ████████████</span>
                    <Heart className="w-6 h-6 text-destructive" fill="currentColor" />
                  </div>
                  <p className="text-muted-foreground text-lg">Ngày bắt đầu: ██/██/████ — Kỷ niệm: ████████████████</p>
                  <p className="text-muted-foreground">████████████████████████████████████████████</p>
                </div>

                {/* Lock overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-lg flex items-center justify-center">
                    <Lock className="w-8 h-8 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-foreground bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border flex items-center gap-1">
                    <EyeOff className="w-3.5 h-3.5" /> Không công khai
                  </span>
                </div>
              </div>

              <div className="w-full h-px bg-border my-6"></div>

              <p className="text-lg text-muted-foreground mb-8">
                Muốn biết thêm về chuyện tình cảm của Thư? Nhắn tin hoặc liên hệ trực tiếp với Minh Thư nhé 😉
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

      {/* Countdown Section */}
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
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Kỳ thi vào Cấp 3</h2>
            <p className="text-xl md:text-2xl font-light opacity-90 mb-12">
              Thời gian đếm ngược đến dấu mốc quan trọng nhất! Cố lên Minh Thư!
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {Object.keys(timeLeft).length > 0 ? (
                Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col items-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-3 shadow-inner border border-white/30">
                      <span className="text-4xl md:text-5xl font-bold">{value}</span>
                    </div>
                    <span className="text-sm md:text-base uppercase tracking-wider font-semibold opacity-90">{unit}</span>
                  </div>
                ))
              ) : (
                <div className="text-3xl font-bold">Kỳ thi đã bắt đầu! Chúc Thư thi tốt! 🌟</div>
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
        <p className="text-muted-foreground flex items-center justify-center gap-2 font-medium">
          © 2026 MINH THƯ <BadgeCheck className="w-5 h-5 text-blue-500" fill="currentColor" stroke="white" />
        </p>
        <p className="text-sm text-muted-foreground mt-2 opacity-60">All rights reserved.</p>
      </footer>
      
      <Toaster />
    </div>
  );
}

export default App;