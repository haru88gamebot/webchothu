import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Home, User, Sparkles, Heart, GraduationCap, Images, Gift, BadgeCheck, ChevronRight } from "lucide-react";

interface Props {
  onDonate: () => void;
}

const links = [
  { href: "#home", label: "Trang chủ", icon: Home },
  { href: "#about", label: "Giới thiệu", icon: User },
  { href: "#hobbies", label: "Sở thích", icon: Sparkles },
  { href: "#relationship", label: "Tình cảm", icon: Heart },
  { href: "#exam", label: "Mục tiêu", icon: GraduationCap },
  { href: "/gallery", label: "Bộ ảnh", icon: Images, isLink: true },
];

export function HamburgerMenu({ onDonate }: Props) {
  const [open, setOpen] = useState(false);

  const handleNav = (href: string, isLink?: boolean) => {
    setOpen(false);
    if (isLink) {
      window.location.href = href;
    } else {
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen(true)}
        className="flex flex-col gap-[5px] p-2 rounded-xl hover:bg-primary/10 transition-colors group"
        aria-label="Menu"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-[2.5px] bg-foreground rounded-full origin-left"
            style={{ width: i === 1 ? "18px" : "24px" }}
            whileHover={{ width: "24px" }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 35 }}
              className="fixed top-0 left-0 h-full w-80 z-[100] bg-background/95 backdrop-blur-2xl border-r border-border/40 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-border/30">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-serif font-bold text-primary">Minh Thư</span>
                  <BadgeCheck className="w-5 h-5 text-blue-500" fill="currentColor" stroke="white" />
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                {links.map(({ href, label, icon: Icon, isLink }, i) => (
                  <motion.button
                    key={href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => handleNav(href, isLink)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 rounded-2xl text-left hover:bg-primary/10 hover:text-primary transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-base">{label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </motion.button>
                ))}
              </nav>

              {/* Donate Button */}
              <div className="px-4 py-6 border-t border-border/30">
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => { setOpen(false); onDonate(); }}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-primary text-white font-bold text-base shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all"
                >
                  <Gift className="w-5 h-5" />
                  Góp tiền nuôi Thư Sói 🐺
                </motion.button>
                <p className="text-center text-xs text-muted-foreground mt-3">Ủng hộ Thư thêm động lực mỗi ngày 🩷</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
