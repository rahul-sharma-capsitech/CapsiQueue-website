"use client";

import { ComponentType } from "react";
import { useHorizontalPin } from "@/lib/useHorizontalPin";
import Container from "../common/Container/Container";
import { CalendarIcon, ClockIcon, CrowdIcon, SettingIcon } from "@/Assets/Icons/Icons";

type Item = {
    title: string;
    Icon: ComponentType<{ className?: string }>;
    highlight?: boolean;
};

const ITEMS: Item[] = [
    { title: "Overcrowded Waiting Areas", Icon: CrowdIcon },
    { title: "Missed Appointments & No-Shows", Icon: CalendarIcon },
    { title: "Long Waiting Lines", Icon: ClockIcon },
    { title: "Manual Queue Management", Icon: SettingIcon, highlight: true },
];

export function ProblemSection() {
    const { sectionRef, trackRef } = useHorizontalPin<
        HTMLElement,
        HTMLDivElement
    >();
    return (
        <>
            <section className="relative z-10">
                <Container>
                    <div>
                        {/* Small Heading */}
                        <div className="mb-4 inline-flex items-center gap-3 text-xs font-medium tracking-wide text-[#8D8D8D] sm:text-sm">
                            <span className="h-px w-6 bg-[#8D8D8D]" aria-hidden="true" />
                            <span>Problems</span>
                        </div>

                        {/* Main Headline */}
                        <h2
                            id="hero-heading"
                            className="font-bold tracking-tight leading-[1.12] text-[35px] md:text-[45px] lg:text-[65px]"
                        >
                            <span className="block font-secondary bg-[linear-gradient(180deg,#000000_0%,#666666_100%)] bg-clip-text text-transparent]">
                                Still Managing Customers,<br className="hidden md:block" />
                                <span className="bg-[linear-gradient(81.89deg,#107777_6.18%,#0AADAD_93.82%)] bg-clip-text text-transparent">
                                    The Old Way?
                                </span>
                            </span>
                        </h2>

                        {/* Sub-headline */}
                        <p className="mt-5 text-[13px] leading-relaxed text-[#505050] sm:text-sm">
                            Long waiting lines, missed opportunities, crowded waiting areas, and manual <br className="hidden md:block" /> customer handling creates frustration for both businesses and customers.
                        </p>
                    </div>
                </Container>
            </section>
            <section
                ref={sectionRef}
                aria-label="Common queue problems"
                className="relative px-5 pb-16 md:px-12 motion-safe:lg:px-0 motion-safe:lg:pb-0"
            >
                <div className="motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:h-screen motion-safe:lg:items-center motion-safe:lg:overflow-hidden">
                    <div
                        ref={trackRef}
                        className="grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-4 motion-safe:lg:flex motion-safe:lg:w-max motion-safe:lg:gap-5 motion-safe:lg:px-[72px] motion-safe:lg:will-change-transform m-auto"
                    >
                        {ITEMS.map(({ title, Icon, highlight }) => (
                            <article
                                key={title}
                                className={[
                                    "flex aspect-square w-full max-w-[512px] flex-col items-center justify-center gap-4 rounded-full border p-9 text-center",
                                    "motion-safe:lg:w-[clamp(300px,24vw,380px)] motion-safe:lg:max-w-none motion-safe:lg:shrink-0",
                                    highlight
                                        ? "border-[#c02c2c] bg-[#c02c2c] text-white"
                                        : "border-[#d9d9d5] text-[#1d1d1b]",
                                ].join(" ")}
                            >
                                <Icon className="h-14 w-14" />
                                <h3 className="max-w-[12ch] text-[8] font-medium leading-snug font-secondary">
                                    {title}
                                </h3>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <section className="flex justify-center px-5 py-24 md:px-12 lg:py-12 leading-[initial]">
                <p className="max-w-[34ch] text-center text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold font-secondary">
                    Caspi Queue replaces outdated manual processes with{" "}
                    <span className="bg-[linear-gradient(81.89deg,#107777_6.18%,#0AADAD_93.82%)] bg-clip-text text-transparent">
                        a smart digital queue and scheduling platform designed for modern businesses.
                    </span>
                </p>
            </section>
        </>
    )
}