"use client";

import { useEffect, useRef } from "react";

/**
 * Pins a section while the user scrolls vertically and converts that
 * scroll into a horizontal translate of `trackRef`.
 * Active only on desktop (>=1024px) and when reduced motion is NOT requested.
 */
export function useHorizontalPin<
    S extends HTMLElement,
    T extends HTMLElement
>() {
    const sectionRef = useRef<S>(null);
    const trackRef = useRef<T>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const mq = window.matchMedia(
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
        );

        let dist = 0;
        let current = 0;
        let target = 0;
        let raf = 0;

        const progress = () => {
            const scrollable = section.offsetHeight - window.innerHeight || 1;
            const p = -section.getBoundingClientRect().top / scrollable;
            return Math.min(1, Math.max(0, p));
        };

        const tick = () => {
            current += (target - current) * 0.12; // easing
            if (Math.abs(target - current) < 0.3) current = target;
            track.style.transform = `translate3d(${-current}px,0,0)`;
            raf = current !== target ? requestAnimationFrame(tick) : 0;
        };

        const update = () => {
            target = progress() * dist;
            if (!raf) raf = requestAnimationFrame(tick);
        };

        const measure = () => {
            const endGap = Math.round(window.innerWidth * 0.05);
            dist = Math.max(0, track.scrollWidth - window.innerWidth + endGap);
            section.style.height = `${dist + window.innerHeight}px`;
            update();
        };

        const enable = () => {
            current = target = 0;
            window.addEventListener("scroll", update, { passive: true });
            window.addEventListener("resize", measure);
            measure();
        };

        const disable = () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", measure);
            cancelAnimationFrame(raf);
            raf = 0;
            section.style.height = "";
            track.style.transform = "";
        };

        const sync = () => (mq.matches ? enable() : disable());

        sync();
        mq.addEventListener("change", sync);
        window.addEventListener("load", measure);

        return () => {
            mq.removeEventListener("change", sync);
            window.removeEventListener("load", measure);
            disable();
        };
    }, []);

    return { sectionRef, trackRef };
}