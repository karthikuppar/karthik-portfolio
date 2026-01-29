import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

interface RippleButtonProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    color?: string;
}

export const RippleButton: React.FC<RippleButtonProps> = ({ href, children, className, color = "#26D962" }) => {
    const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();
        setRipples([...ripples, { x, y, id }]);
        setTimeout(() => {
            setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 1000);
    };

    return (
        <Link
            href={href}
            className={`relative overflow-hidden isolate ${className}`}
            onClick={handleClick as any}
        >
            <span className="relative z-10">{children}</span>
            <AnimatePresence>
                {ripples.map((ripple) => (
                    <motion.span
                        key={ripple.id}
                        initial={{ width: 0, height: 0, opacity: 0.5 }}
                        animate={{ width: 500, height: 500, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            position: "absolute",
                            left: ripple.x,
                            top: ripple.y,
                            transform: "translate(-50%, -50%)",
                            borderRadius: "50%",
                            backgroundColor: color,
                            pointerEvents: "none",
                            zIndex: 0,
                        }}
                    />
                ))}
            </AnimatePresence>
        </Link>
    );
};
