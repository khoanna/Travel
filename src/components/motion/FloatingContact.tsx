"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X } from "lucide-react";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa";
import { SiZalo } from "react-icons/si";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";
import {
  WHATSAPP_HREF,
  WHATSAPP_NUMBER,
  ZALO_HREF,
  ZALO_NUMBER,
  FACEBOOK_HREF,
  FACEBOOK_HANDLE,
} from "@/lib/contact";

/**
 * Bottom-left speed-dial: a gold trigger that fans out WhatsApp, Zalo + Facebook
 * quick-contact buttons with labels. Reduced-motion safe.
 */
export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotionSafe();

  const actions = [
    {
      key: "whatsapp",
      href: WHATSAPP_HREF,
      label: `Chat on WhatsApp`,
      sub: WHATSAPP_NUMBER,
      bg: "bg-[#25D366]",
      icon: <FaWhatsapp className="h-6 w-6" />,
    },
    {
      key: "zalo",
      href: ZALO_HREF,
      label: "Chat on Zalo",
      sub: ZALO_NUMBER,
      bg: "bg-[#0068FF]",
      icon: <SiZalo className="h-6 w-6" />,
    },
    {
      key: "facebook",
      href: FACEBOOK_HREF,
      label: "Message on Facebook",
      sub: FACEBOOK_HANDLE,
      bg: "bg-[#1877F2]",
      icon: <FaFacebookF className="h-5 w-5" />,
    },
  ];

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3">
      <AnimatePresence>
        {open &&
          actions.map((a, i) => (
            <motion.a
              key={a.key}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${a.label} (${a.sub})`}
              className="group flex items-center gap-3"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.8 }}
              transition={{ duration: 0.22, delay: reduced ? 0 : i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className={`relative grid h-14 w-14 place-items-center rounded-full text-white shadow-lg ring-1 ring-black/10 transition-transform group-hover:scale-105 ${a.bg}`}
              >
                {a.key === "whatsapp" && (
                  <span className={`absolute inset-0 rounded-full ${a.bg} opacity-60 motion-safe:animate-ping`} />
                )}
                <span className="relative">{a.icon}</span>
              </span>
              <span className="rounded-xl bg-ink/90 px-3 py-2 text-left leading-tight text-ivory shadow-lg backdrop-blur">
                <span className="block text-sm font-semibold">{a.label}</span>
                <span className="block text-xs text-ivory/70">{a.sub}</span>
              </span>
            </motion.a>
          ))}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close contact menu" : "Contact us"}
        className="relative grid h-16 w-16 place-items-center rounded-full bg-gold text-ink shadow-xl ring-1 ring-black/10 transition-transform hover:scale-105 active:scale-95"
      >
        {!open && !reduced && (
          <span className="absolute inset-0 rounded-full bg-gold opacity-50 motion-safe:animate-ping" />
        )}
        <span className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X className="h-7 w-7" />
              </motion.span>
            ) : (
              <motion.span
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <MessageCircle className="h-7 w-7" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </button>
    </div>
  );
}
