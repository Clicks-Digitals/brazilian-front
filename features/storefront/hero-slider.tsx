"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocale } from "@/features/i18n/locale-provider";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/cn";
import type { Banner } from "@/types/api";

const HERO_DESKTOP = "/assets/hero/hero.mp4?v=3";
const HERO_MOBILE = "/assets/hero/hero-mobile.mp4?v=3";
const HERO_POSTER = "/assets/hero/hero-poster.jpg?v=3";

function heroSrc() {
  if (typeof window === "undefined") return HERO_MOBILE;
  return window.matchMedia("(max-width: 767px)").matches ? HERO_MOBILE : HERO_DESKTOP;
}

function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = heroSrc();
    if (video.getAttribute("src") !== src) {
      video.src = src;
      video.load();
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");

    const play = () => {
      const attempt = video.play();
      if (attempt) attempt.catch(() => {});
    };

    play();
    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);
    video.addEventListener("canplaythrough", play);

    const onInteract = () => play();
    window.addEventListener("touchstart", onInteract, { passive: true });
    window.addEventListener("click", onInteract);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else video.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(video);

    return () => {
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
      video.removeEventListener("canplaythrough", play);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("click", onInteract);
      io.disconnect();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero-film absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={HERO_POSTER}
      src={HERO_MOBILE}
      aria-hidden
    />
  );
}

export function HeroSlider({ banners: _banners }: { banners: Banner[] }) {
  const { locale, t } = useLocale();
  const isAr = locale === "ar";
  const marquee = [
    t("marqueeTurkish"),
    t("marqueeFilter"),
    t("marqueeEspresso"),
    t("marqueeArabic"),
    t("marqueeCapsules"),
    t("statArabica"),
    t("marqueeSlow"),
    t("marqueeSince", { year: BRAND.established }),
  ];

  return (
    <>
      <section
        data-hero
        className="home-hero relative isolate h-[68svh] min-h-[68svh] overflow-hidden md:h-[calc(100svh-var(--nav-h))] md:min-h-[calc(100svh-var(--nav-h))]"
      >
        <HeroFilm />
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15",
            isAr ? "md:bg-gradient-to-l md:from-black/70 md:via-black/25 md:to-black/10" : "md:bg-gradient-to-r md:from-black/70 md:via-black/25 md:to-black/10",
          )}
        />

        <div
          className={cn(
            "relative z-10 mx-auto flex h-full w-full max-w-[80rem] items-end px-6 py-12 md:px-10 md:py-20",
            isAr ? "justify-end" : "justify-start",
          )}
        >
          <div className={cn("max-w-xl", isAr ? "text-right" : "text-left")}>
            <h1 className="font-display text-[2.15rem] font-bold leading-[1.12] text-white sm:text-5xl md:text-6xl">
              {isAr ? BRAND.nameAr : BRAND.name}
            </h1>
            <p className="mt-3 font-subtitle text-base text-white/90 md:text-xl">
              {isAr ? BRAND.name : BRAND.nameAr}
            </p>
            <p
              className={cn(
                "font-subtitle mt-5 max-w-md text-sm leading-relaxed text-white md:text-base",
                isAr && "ms-auto",
              )}
            >
              {t("heroCopy", { year: BRAND.established })}
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center justify-center bg-gold px-8 py-3.5 text-sm font-bold text-forest transition duration-300 hover:bg-white"
            >
              {t("shopTheCollection")}
            </Link>
          </div>
        </div>
      </section>

      <div
        className="hero-marquee-wrap overflow-hidden border-y border-cream/10 bg-forest-dark py-4"
        dir="ltr"
      >
        <div className="hero-marquee flex w-max items-center gap-10">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-10" aria-hidden={copy > 0}>
              {marquee.map((item) => (
                <div key={`${copy}-${item}`} className="flex items-center gap-10">
                  <span className="whitespace-nowrap text-sm uppercase tracking-[0.14em] text-cream">{item}</span>
                  <span className="size-[5px] shrink-0 rounded-full bg-gold" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
