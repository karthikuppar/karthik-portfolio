import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X, Home, User, Briefcase, Zap, GraduationCap, Mail } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { href: "/", icon: Home, color: "#26D962" },
  { href: "/contact", icon: Mail, color: "#AA55FF" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <nav className="fixed top-1/2 right-6 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-3">
        {links.map((link, index) => {
          const isActive = location === link.href;
          const isHovered = hoveredIndex === index;
          const Icon = link.icon;

          return (
            <Link key={link.href} href={link.href}>
              <motion.div
                className="relative cursor-pointer"
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                animate={{
                  x: isHovered ? -10 : 0,
                  scale: isHovered ? 1.2 : 1,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  className="w-12 h-12 flex items-center justify-center rounded-full border-2 backdrop-blur-md"
                  style={{
                    borderColor: isActive || isHovered ? link.color : "rgba(255,255,255,0.2)",
                    backgroundColor: isActive ? link.color : "rgba(0,0,0,0.5)",
                    boxShadow: isActive || isHovered ? `0 0 20px ${link.color}` : "none",
                  }}
                  animate={{
                    rotate: isHovered ? [0, -10, 10, -10, 0] : 0,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon
                    size={20}
                    style={{
                      color: isActive ? "#000" : isHovered ? link.color : "#fff"
                    }}
                  />
                </motion.div>

                {isHovered && (
                  <motion.div
                    className="absolute right-full mr-4 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1 font-mono text-sm font-bold uppercase"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{
                      color: link.color,
                      textShadow: `0 0 10px ${link.color}`,
                    }}
                  >
                    {link.href === "/" ? "home" : link.href.slice(1)}
                  </motion.div>
                )}

                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border"
                    style={{ borderColor: link.color }}
                    initial={{ scale: 1, opacity: 0 }}
                    animate={isHovered ? {
                      scale: [1, 1.5 + i * 0.3],
                      opacity: [0.5, 0],
                    } : { scale: 1, opacity: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.1,
                      repeat: isHovered ? Infinity : 0,
                    }}
                  />
                ))}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 md:hidden w-14 h-14 flex items-center justify-center rounded-full"
        style={{
          background: "linear-gradient(135deg, #ccff00, #ff00ff)",
        }}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        data-testid="button-mobile-menu"
      >
        {isOpen ? <X size={24} color="#000" /> : <Menu size={24} color="#000" />}
      </motion.button>

      <motion.div
        initial={false}
        animate={isOpen ? { clipPath: "circle(150% at 90% 5%)" } : { clipPath: "circle(0% at 90% 5%)" }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed inset-0 z-40 md:hidden flex flex-col justify-center items-center gap-6"
        style={{
          background: "linear-gradient(135deg, #09090b 0%, #1a0a2e 50%, #09090b 100%)",
        }}
      >
        {links.map((link, index) => {
          const Icon = link.icon;
          return (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={link.href}
                className="flex items-center gap-4 text-3xl font-display font-black uppercase tracking-tighter"
                style={{ color: link.color }}
              >
                <Icon size={32} />
                <span>{link.href === "/" ? "home" : link.href.slice(1)}</span>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </>
  );
}
