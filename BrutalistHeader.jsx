"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const NAV_ITEMS = ["SHOP", "COLLECTIONS", "EDITORIAL", "ABOUT", "CONTACT"];

const CART_COUNT = 3;

export default function BrutalistHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Shrink nav on scroll
  useEffect(() => {
    const unsub = scrollY.on("change", (y) => setScrolled(y > 60));
    return unsub;
  }, [scrollY]);

  const navHeight = useTransform(scrollY, [0, 80], [96, 56]);
  const logoSize = useTransform(scrollY, [0, 80], [2.2, 1.35]);

  const staggerContainer = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.07, delayChildren: 0.1 },
    },
  };

  const itemVariant = {
    hidden: { y: -32, opacity: 0, skewY: -3 },
    show: {
      y: 0,
      opacity: 1,
      skewY: 0,
      transition: { type: "spring", stiffness: 280, damping: 22 },
    },
  };

  const mobileMenuVariant = {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
    show: {
      clipPath: "inset(0 0 0% 0)",
      opacity: 1,
      transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      clipPath: "inset(0 0 100% 0)",
      opacity: 0,
      transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <div
      style={{
        fontFamily: "'Bebas Neue', 'Impact', 'Arial Black', sans-serif",
        background: "#0f0f0f",
        minHeight: "100vh",
        color: "#e8e8e8",
      }}
    >
      {/* ── TOP TICKER ── */}
      <div
        style={{
          background: "#1a1ff0",
          overflow: "hidden",
          height: 30,
          display: "flex",
          alignItems: "center",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          style={{ display: "flex", whiteSpace: "nowrap", gap: "5rem" }}
        >
          {Array(8)
            .fill(null)
            .map((_, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 13,
                  letterSpacing: "0.25em",
                  color: "#fff",
                }}
              >
                FREE SHIPPING OVER $150 &nbsp;✦&nbsp; NEW DROP: SS25 CAPSULE &nbsp;✦&nbsp; USE CODE BRUTAL20 FOR 20% OFF &nbsp;✦&nbsp;
              </span>
            ))}
        </motion.div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <motion.header
        style={{
          height: navHeight,
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#0f0f0f",
          borderBottom: scrolled ? "2px solid #1a1ff0" : "2px solid transparent",
          display: "flex",
          alignItems: "center",
          transition: "border-color 0.3s",
        }}
      >
        <div
          style={{
            maxWidth: 1440,
            width: "100%",
            margin: "0 auto",
            padding: "0 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* LOGO */}
          <motion.div
            style={{ fontSize: `${logoSize.get()}rem`, lineHeight: 1 }}
            animate={{ fontSize: scrolled ? "1.35rem" : "2.2rem" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <span style={{ color: "#e8e8e8", letterSpacing: "-0.02em" }}>
              BRUT
            </span>
            <span style={{ color: "#1a1ff0" }}>AL</span>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#1a1ff0",
                marginLeft: 4,
                marginBottom: 2,
                verticalAlign: "middle",
              }}
            />
          </motion.div>

          {/* DESKTOP NAV */}
          <motion.nav
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            style={{
              display: "flex",
              gap: "2.5rem",
              alignItems: "center",
            }}
            className="desktop-nav"
          >
            {NAV_ITEMS.map((item) => (
              <motion.a
                key={item}
                variants={itemVariant}
                href="#"
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: scrolled ? "1rem" : "1.1rem",
                  letterSpacing: "0.15em",
                  color: "#e8e8e8",
                  textDecoration: "none",
                  position: "relative",
                  paddingBottom: 2,
                  transition: "font-size 0.3s",
                }}
                whileHover={{
                  color: "#1a1ff0",
                  transition: { duration: 0.15 },
                }}
              >
                {item}
                <motion.span
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    height: 2,
                    background: "#1a1ff0",
                    width: "0%",
                  }}
                  whileHover={{ width: "100%", transition: { duration: 0.2 } }}
                />
              </motion.a>
            ))}
          </motion.nav>

          {/* RIGHT ICONS */}
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.1, color: "#1a1ff0" }}
              whileTap={{ scale: 0.92 }}
              style={{
                background: "none",
                border: "none",
                color: "#e8e8e8",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" />
              </svg>
            </motion.button>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              style={{
                background: "none",
                border: "none",
                color: "#e8e8e8",
                cursor: "pointer",
                padding: 0,
                position: "relative",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{
                  position: "absolute",
                  top: -6,
                  right: -8,
                  background: "#1a1ff0",
                  color: "#fff",
                  fontSize: 10,
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: "0.05em",
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                }}
              >
                {CART_COUNT}
              </motion.span>
            </motion.button>

            {/* Hamburger */}
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: "none",
                border: "2px solid #e8e8e8",
                color: "#e8e8e8",
                cursor: "pointer",
                padding: "4px 10px",
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
              whileHover={{ borderColor: "#1a1ff0", color: "#1a1ff0" }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={
                    menuOpen
                      ? i === 1
                        ? { opacity: 0, scaleX: 0 }
                        : i === 0
                        ? { rotate: 45, y: 8 }
                        : { rotate: -45, y: -8 }
                      : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.25 }}
                  style={{
                    display: "block",
                    width: 22,
                    height: 2,
                    background: "currentColor",
                  }}
                />
              ))}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ── FULL-SCREEN MOBILE / EXPANDED MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuVariant}
            initial="hidden"
            animate="show"
            exit="exit"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "#0a0a0a",
              zIndex: 99,
              display: "flex",
              flexDirection: "column",
              padding: "7rem 3rem 3rem",
            }}
          >
            <motion.nav
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              style={{ flex: 1 }}
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.div key={item} variants={itemVariant}>
                  <a
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontFamily: "'Bebas Neue', Impact, sans-serif",
                      fontSize: "clamp(3rem, 8vw, 7rem)",
                      letterSpacing: "-0.01em",
                      color: i % 2 === 0 ? "#e8e8e8" : "#1a1ff0",
                      textDecoration: "none",
                      display: "block",
                      lineHeight: 1.05,
                      borderBottom: "1px solid #222",
                      paddingBottom: "0.3rem",
                      marginBottom: "0.3rem",
                    }}
                  >
                    <span style={{ color: "#555", fontSize: "1.2rem", marginRight: "1rem" }}>
                      0{i + 1}
                    </span>
                    {item}
                  </a>
                </motion.div>
              ))}
            </motion.nav>
            <div
              style={{
                display: "flex",
                gap: "2rem",
                borderTop: "1px solid #222",
                paddingTop: "1.5rem",
              }}
            >
              {["INSTAGRAM", "TWITTER", "TIKTOK"].map((s) => (
                <a
                  key={s}
                  href="#"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "0.85rem",
                    letterSpacing: "0.2em",
                    color: "#555",
                    textDecoration: "none",
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO SECTION ── */}
      <section
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "5rem 2rem 2rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          alignItems: "start",
        }}
      >
        {/* HERO TEXT */}
        <div>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "0.85rem",
              letterSpacing: "0.3em",
              color: "#1a1ff0",
              marginBottom: "1rem",
            }}
          >
            SS25 — NEW COLLECTION
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40, skewY: 4 }}
            animate={{ opacity: 1, y: 0, skewY: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "clamp(4rem, 9vw, 9rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              margin: 0,
              color: "#e8e8e8",
            }}
          >
            WEAR THE
            <br />
            <span style={{ color: "#1a1ff0", WebkitTextStroke: "2px #1a1ff0", color: "transparent" }}>
              STRUCTURE
            </span>
            <br />
            OF FORM
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{
              fontFamily: "'Courier New', monospace",
              fontSize: "0.9rem",
              color: "#666",
              marginTop: "1.5rem",
              maxWidth: 360,
              lineHeight: 1.7,
            }}
          >
            Brutalist apparel engineered for those who reject the decorative.
            Form follows function. Every seam is intentional.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            style={{ marginTop: "2.5rem", display: "flex", gap: "1rem" }}
          >
            <motion.a
              href="#"
              whileHover={{ background: "#1a1ff0", color: "#fff", x: 3 }}
              whileTap={{ scale: 0.96 }}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1rem",
                letterSpacing: "0.2em",
                padding: "0.9rem 2.5rem",
                background: "#e8e8e8",
                color: "#0f0f0f",
                textDecoration: "none",
                border: "2px solid #e8e8e8",
                transition: "background 0.2s, color 0.2s",
                display: "inline-block",
              }}
            >
              SHOP NOW
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ background: "#1a1ff0", borderColor: "#1a1ff0", color: "#fff" }}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1rem",
                letterSpacing: "0.2em",
                padding: "0.9rem 2.5rem",
                background: "transparent",
                color: "#e8e8e8",
                textDecoration: "none",
                border: "2px solid #444",
                transition: "all 0.2s",
                display: "inline-block",
              }}
            >
              LOOKBOOK
            </motion.a>
          </motion.div>
        </div>

        {/* HERO VISUAL PLACEHOLDER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          style={{
            aspectRatio: "3/4",
            background: "#151515",
            border: "1px solid #2a2a2a",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Grid overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(#1a1ff015 1px, transparent 1px), linear-gradient(90deg, #1a1ff015 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.4em",
              color: "#333",
            }}
          >
            PRODUCT IMAGE
          </span>
          {/* Corner marks */}
          {["top-left", "top-right", "bottom-left", "bottom-right"].map((corner) => (
            <span
              key={corner}
              style={{
                position: "absolute",
                [corner.includes("top") ? "top" : "bottom"]: 12,
                [corner.includes("left") ? "left" : "right"]: 12,
                width: 16,
                height: 16,
                borderTop: corner.includes("top") ? "2px solid #1a1ff0" : "none",
                borderBottom: corner.includes("bottom") ? "2px solid #1a1ff0" : "none",
                borderLeft: corner.includes("left") ? "2px solid #1a1ff0" : "none",
                borderRight: corner.includes("right") ? "2px solid #1a1ff0" : "none",
              }}
            />
          ))}
          {/* Label badge */}
          <motion.div
            animate={{ rotate: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            style={{
              position: "absolute",
              top: 20,
              left: 20,
              background: "#1a1ff0",
              padding: "4px 12px",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              color: "#fff",
            }}
          >
            NEW DROP
          </motion.div>
        </motion.div>
      </section>

      {/* ── MARQUEE DIVIDER ── */}
      <div
        style={{
          borderTop: "2px solid #1a1ff0",
          borderBottom: "2px solid #1a1ff0",
          overflow: "hidden",
          margin: "4rem 0",
          padding: "0.6rem 0",
          background: "#0a0a0a",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          style={{ display: "flex", gap: "4rem", whiteSpace: "nowrap" }}
        >
          {Array(6)
            .fill(null)
            .map((_, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "2.5rem",
                  letterSpacing: "0.1em",
                  color: i % 2 === 0 ? "#e8e8e8" : "#1a1ff0",
                }}
              >
                STRUCTURE &nbsp;✦&nbsp; FORM &nbsp;✦&nbsp; FUNCTION &nbsp;✦&nbsp; MATERIAL &nbsp;✦&nbsp;
              </span>
            ))}
        </motion.div>
      </div>

      {/* ── PRODUCT GRID ── */}
      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "0 2rem 6rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2rem",
            borderBottom: "1px solid #222",
            paddingBottom: "1rem",
          }}
        >
          <h2
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              letterSpacing: "0.05em",
              margin: 0,
              color: "#e8e8e8",
            }}
          >
            FEATURED DROPS
          </h2>
          <a
            href="#"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "0.85rem",
              letterSpacing: "0.2em",
              color: "#1a1ff0",
              textDecoration: "none",
            }}
          >
            VIEW ALL →
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1px",
            background: "#222",
            border: "1px solid #222",
          }}
        >
          {[
            { name: "STRUCTURE JACKET", price: "$340", tag: "BESTSELLER" },
            { name: "FORM TROUSERS", price: "$210", tag: "NEW" },
            { name: "FUNCTION TEE", price: "$95", tag: null },
            { name: "MATERIAL HOODIE", price: "$275", tag: "LOW STOCK" },
          ].map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ zIndex: 2 }}
              style={{
                background: "#0f0f0f",
                padding: "1.5rem",
                cursor: "pointer",
                position: "relative",
              }}
            >
              {/* Product image placeholder */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                style={{
                  aspectRatio: "3/4",
                  background: `hsl(${230 + i * 15}, ${10 + i * 3}%, ${8 + i * 2}%)`,
                  marginBottom: "1rem",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid #1a1a1a",
                }}
              >
                <span style={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#2a2a2a", letterSpacing: "0.2em" }}>
                  IMG
                </span>
                {product.tag && (
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: product.tag === "BESTSELLER" ? "#1a1ff0" : product.tag === "LOW STOCK" ? "#c0392b" : "#222",
                      padding: "3px 10px",
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "0.7rem",
                      letterSpacing: "0.15em",
                      color: "#fff",
                    }}
                  >
                    {product.tag}
                  </div>
                )}
              </motion.div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "1.1rem",
                    letterSpacing: "0.08em",
                    margin: 0,
                    color: "#e8e8e8",
                  }}
                >
                  {product.name}
                </p>
                <span
                  style={{
                    fontFamily: "'Courier New', monospace",
                    fontSize: "0.9rem",
                    color: "#1a1ff0",
                  }}
                >
                  {product.price}
                </span>
              </div>
              <motion.button
                whileHover={{ background: "#1a1ff0", color: "#fff" }}
                style={{
                  marginTop: "0.75rem",
                  width: "100%",
                  padding: "0.6rem",
                  background: "transparent",
                  border: "1px solid #333",
                  color: "#888",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "0.8rem",
                  letterSpacing: "0.2em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                ADD TO CART
              </motion.button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
