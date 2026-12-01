"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import { gsap } from "gsap";

export interface AccordionItem {
  image: string;
  label: string;
  link?: string;
  caption?: string;
}

export interface AccordionGalleryProps {
  items: AccordionItem[];
  defaultIndex?: number;
  /** Part de l'espace occupée par le panneau ouvert (0 → 1). */
  expandRatio?: number;
  trigger?: "hover" | "click";
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  height?: number | string;
  gap?: number;
  radius?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/**
 * Galerie "accordéon" : un panneau s'ouvre au survol/clic pendant que les autres se referment.
 * Animations GSAP (flex-grow, filtre, parallaxe et inclinaison de la photo ouverte).
 */
export default function AccordionGallery({
  items,
  defaultIndex = 0,
  expandRatio = 0.5,
  trigger = "hover",
  accentColor = "#ffffff",
  overlayColor = "#060010",
  textColor = "#ffffff",
  grayscale = true,
  showLabels = true,
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  height = 460,
  gap = 10,
  radius = 16,
  orientation = "horizontal",
  className = "",
}: AccordionGalleryProps) {
  const [active, setActive] = useState(Math.min(defaultIndex, items.length - 1));
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const revealed = useRef(false);

  const n = items.length;
  const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
  const grow = (ratio / (1 - ratio)) * Math.max(n - 1, 1);
  const vertical = orientation === "vertical";

  // Entrée progressive (stagger) quand la galerie devient visible.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
    gsap.set(panels, { opacity: 0, y: 28 });
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed.current) {
          revealed.current = true;
          gsap.to(panels, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger });
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(root);
    return () => {
      obs.disconnect();
      gsap.killTweensOf(panels);
    };
  }, [stagger, n]);

  // Ouverture / fermeture des panneaux.
  useEffect(() => {
    items.forEach((_, i) => {
      const panel = panelRefs.current[i];
      const image = imageRefs.current[i];
      const label = labelRefs.current[i];
      const isActive = i === active;
      if (panel) gsap.to(panel, { flexGrow: isActive ? grow : 1, duration, ease, overwrite: "auto" });
      if (image) {
        gsap.to(image, {
          filter: grayscale && !isActive ? "grayscale(1) brightness(0.7)" : "grayscale(0) brightness(1)",
          scale: isActive ? 1.12 : 1.02,
          duration: duration + 0.1,
          ease,
          overwrite: "auto",
        });
      }
      if (label) {
        gsap.to(label, {
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 14,
          duration: duration * 0.7,
          delay: isActive ? duration * 0.35 : 0,
          ease,
          overwrite: "auto",
        });
      }
    });
  }, [active, grow, duration, ease, grayscale, items]);

  const handleMove = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>, i: number) => {
      if (i !== active) return;
      const panel = panelRefs.current[i];
      const image = imageRefs.current[i];
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      if (image && parallax > 0) {
        gsap.to(image, { x: -px * 40 * parallax, y: -py * 30 * parallax, duration: 0.5, ease: "power2.out", overwrite: "auto" });
      }
      if (tilt > 0) {
        gsap.to(panel, {
          rotateY: px * tilt,
          rotateX: -py * tilt,
          transformPerspective: 1000,
          duration: 0.5,
          ease: "power2.out",
        });
      }
    },
    [active, parallax, tilt],
  );

  const handleLeave = useCallback((i: number) => {
    const panel = panelRefs.current[i];
    const image = imageRefs.current[i];
    if (panel) gsap.to(panel, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
    if (image) gsap.to(image, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(i);
    }
    if (e.key === "ArrowRight" || e.key === "ArrowDown") setActive(Math.min(i + 1, n - 1));
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") setActive(Math.max(i - 1, 0));
  };

  return (
    <div
      ref={rootRef}
      className={className}
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        gap,
        height,
        width: "100%",
        perspective: 1400,
      }}
    >
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <div
            key={`${item.label}-${i}`}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            aria-label={item.label}
            onMouseEnter={trigger === "hover" ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            onMouseMove={(e) => handleMove(e, i)}
            onMouseLeave={() => handleLeave(i)}
            style={
              {
                position: "relative",
                flex: `${i === Math.min(defaultIndex, n - 1) ? grow : 1} 1 0%`,
                minWidth: 0,
                minHeight: 0,
                overflow: "hidden",
                borderRadius: radius,
                cursor: "pointer",
                border: `1px solid ${isActive ? accentColor : "rgba(255,255,255,0.12)"}`,
                transition: "border-color .4s ease",
                transformStyle: "preserve-3d",
                willChange: "flex-grow, transform",
                background: overlayColor,
              } as CSSProperties
            }
          >
            <div
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
              style={{
                position: "absolute",
                inset: "-4%",
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                willChange: "transform, filter",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(to top, ${overlayColor} 0%, ${overlayColor}99 28%, transparent 62%)`,
                pointerEvents: "none",
              }}
            />
            {showLabels && (
              <div
                ref={(el) => {
                  labelRefs.current[i] = el;
                }}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "1.25rem 1.4rem",
                  color: textColor,
                  opacity: 0,
                }}
              >
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.25rem, 2.4vw, 1.8rem)", fontWeight: 600 }}>
                  {item.label}
                </div>
                {item.caption && (
                  <p style={{ margin: "0.3rem 0 0", fontSize: "0.9rem", opacity: 0.8, maxWidth: 420 }}>{item.caption}</p>
                )}
                {item.link && isActive && (
                  <Link
                    href={item.link}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      marginTop: "0.7rem",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      color: accentColor,
                      borderBottom: `1px solid ${accentColor}`,
                      paddingBottom: 2,
                    }}
                  >
                    Découvrir →
                  </Link>
                )}
              </div>
            )}
            {!isActive && showLabels && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: vertical ? "1rem" : "50%",
                  bottom: vertical ? "50%" : "1.2rem",
                  transform: vertical ? "translateY(50%)" : "translateX(-50%)",
                  color: textColor,
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  writingMode: vertical ? "horizontal-tb" : "vertical-rl",
                  opacity: 0.85,
                  pointerEvents: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
