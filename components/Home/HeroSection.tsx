"use client";

import { useState } from "react";
import Container from "../common/Container/Container";
import Button from "../Button";
import { Arrow, DemoArrow } from "@/Assets/Icons/Icons";

type QueueStatus = "serving" | "next" | "queue";

interface QueueItem {
    id: string;
    token: string;
    subLabel: string;
    name: string;
    status: QueueStatus;
    staffName?: string;
    waitTime: string;
    price?: string;
    services?: string[];
}

const DEMO_CUSTOMERS = [
    { name: "Anish", subLabel: "#Queue", staffName: "Manish", price: "₹500", services: ["Hair cut", "Facial"] },
    { name: "Mohan", subLabel: "Booking", staffName: "Manish", price: "₹450", services: ["Hair cut"] },
    { name: "Rishiraj", subLabel: "#Queue", staffName: "Rahul", price: "₹600", services: ["Hair cut", "Beard"] },
    { name: "Priya", subLabel: "#Queue", staffName: "Manish", price: "₹450", services: ["Hair cut", "Facial"] },
    { name: "Vikram", subLabel: "#Queue", staffName: "Rahul", price: "₹600", services: ["Hair cut", "Beard"] },
    { name: "Neha", subLabel: "Booking", staffName: "Anita", price: "₹350", services: ["Facial"] },
    { name: "Arjun", subLabel: "#Queue", staffName: "Manish", price: "₹500", services: ["Hair cut", "Facial"] },
];

const TRUSTED_INDUSTRIES = [
    "Service Businesses",
    "Clinics",
    "Salon",
    "Retail Stores",
    "Banks",
    "Government Offices",
];

function formatStatCount(value: number): string {
    return value.toString().padStart(2, "0");
}

function ServingMetaIcon({ type }: { type: "staff" | "time" | "price" }) {
    if (type === "staff") {
        return (
            <svg className="h-3.5 w-3.5 shrink-0 text-[#8C8C8C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 19.5a7.5 7.5 0 0 1 15 0" />
            </svg>
        );
    }
    if (type === "time") {
        return (
            <svg className="h-3.5 w-3.5 shrink-0 text-[#8C8C8C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V12l3 1.75" />
            </svg>
        );
    }
    return (
        <svg className="h-3.5 w-3.5 shrink-0 text-[#8C8C8C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="2.75" y="5.25" width="18.5" height="13.5" rx="2.25" />
            <path strokeLinecap="round" d="M2.75 9.75h18.5" />
        </svg>
    );
}

function StatSubCard({
    label,
    value,
    iconBg,
    icon,
}: {
    label: string;
    value: number;
    iconBg: string;
    icon: React.ReactNode;
}) {
    return (
        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-[#FFFFFFE5] p-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between gap-1.5">
                <span className="text-[11px] font-medium text-gray-500 whitespace-nowrap">
                    {label}
                </span>
                <span
                    className={`flex shrink-0 items-center justify-center rounded-full ${iconBg}`}
                    aria-hidden="true"
                >
                    {icon}
                </span>
            </div>
            <p className="mt-1.5 text-lg font-bold tracking-tight text-[#1f2937] sm:text-xl">
                {formatStatCount(value)}
            </p>
        </div>
    );
}

function QueueItemRow({ item }: { item: QueueItem }) {
    if (item.status === "serving") {
        const services = item.services ?? DEMO_CUSTOMERS[0].services;
        return (
            <li className="flex items-center justify-between gap-3 rounded-2xl border border-[#F0F0F0] bg-white px-6 py-4">
                <div className="flex items-stretch gap-4 min-w-0">
                    <div className="flex shrink-0 flex-col items-center justify-center border-r border-[#F0F0F0] pr-4">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border-[7px] border-[#F6FFED] bg-[#D9F7BE] text-lg font-semibold text-[#389E0D]">
                            {item.token}
                        </span>
                        <span className="mt-1 text-[11px] font-medium text-[#8C8C8C]">
                            {item.subLabel}
                        </span>
                    </div>

                    <div className="flex min-w-0 flex-col justify-center">
                        <p className="truncate text-[15px] font-semibold leading-snug text-[#1f2937]">
                            {item.name}
                        </p>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#595959]">
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <ServingMetaIcon type="staff" />
                                <span>{item.staffName ?? "Manish"}</span>
                            </span>
                            <span className="h-3 w-px bg-[#E5E5E5]" aria-hidden="true" />
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <ServingMetaIcon type="time" />
                                <span>{item.waitTime}</span>
                            </span>
                            <span className="h-3 w-px bg-[#E5E5E5]" aria-hidden="true" />
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <ServingMetaIcon type="price" />
                                <span>{item.price ?? "₹500"}</span>
                            </span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            {services.map((service) => (
                                <span
                                    key={service}
                                    className="inline-flex items-center rounded-full border border-[#F0F0F0] bg-[#FAFAFA] px-3 py-1 text-[11px] font-medium text-[#262626]"
                                >
                                    {service}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <span className="shrink-0 rounded-full bg-[#D9F7BE] px-5 py-2 text-xs font-medium text-[#1f2937]">
                    Serving
                </span>
            </li>
        );
    }

    const isNext = item.status === "next";

    return (
        <li className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white mx-4 my-2 px-3.5 py-3">
            <div className="flex items-center gap-3 min-w-0">
                <div className="flex flex-col items-center shrink-0">
                    <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${isNext
                            ? "bg-amber-100 text-amber-700"
                            : "bg-gray-100 text-gray-700"
                            }`}
                    >
                        {item.token}
                    </span>
                </div>

                <div className="min-w-0">
                    <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-[#1f2937]">
                            {item.name}
                        </p>
                        {isNext && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                                Next
                            </span>
                        )}
                    </div>
                    <p className="text-[11px] text-gray-400">{item.subLabel}</p>
                </div>
            </div>

            <p className="shrink-0 text-[11px] text-gray-400">
                Waiting Time:{" "}
                <span className="font-medium text-gray-700">{item.waitTime}</span>
            </p>
        </li>
    );
}

export function HeroSection() {
    const [queue, setQueue] = useState<QueueItem[]>([]);
    const [stats, setStats] = useState({
        allVisits: 0,
        served: 0,
    });
    const [nextTokenCounter, setNextTokenCounter] = useState(1);
    const [highlightDemo, setHighlightDemo] = useState(false);

    const waitingCount = Math.max(0, queue.length - 1);

    const handleAddCustomer = () => {
        const guest = DEMO_CUSTOMERS[(nextTokenCounter - 1) % DEMO_CUSTOMERS.length];
        const newItem: QueueItem = {
            id: `customer-${nextTokenCounter}`,
            token: `${nextTokenCounter}`,
            subLabel: guest.subLabel,
            name: guest.name,
            status: queue.length === 0 ? "serving" : queue.length === 1 ? "next" : "queue",
            staffName: guest.staffName,
            waitTime: `${Math.max(10, queue.length * 5)} mins`,
            price: guest.price,
            services: guest.services,
        };

        setQueue((prev) => [...prev, newItem]);
        setStats((prev) => ({
            ...prev,
            allVisits: prev.allVisits + 1,
        }));
        setNextTokenCounter((prev) => prev + 1);
    };

    const handleServeNext = () => {
        if (queue.length === 0) return;

        const updated = queue.slice(1).map((item, index) => {
            if (index === 0) {
                return {
                    ...item,
                    status: "serving" as const,
                    staffName: item.staffName ?? "Manish",
                    price: item.price ?? "₹500",
                    services: item.services ?? DEMO_CUSTOMERS[0].services,
                };
            }
            if (index === 1) {
                return { ...item, status: "next" as const };
            }
            return { ...item, status: "queue" as const };
        });

        setQueue(updated);
        setStats((prev) => ({
            ...prev,
            served: prev.served + 1,
        }));
    };

    const handleDemoPrompt = () => {
        setHighlightDemo(true);
        setTimeout(() => setHighlightDemo(false), 700);
    };

    return (
        <section
            aria-labelledby="hero-heading"
            className="relative z-10 overflow-hidden py-12 sm:py-16 lg:py-24"
        >
            <Container>
                <div className="mx-auto flex flex-col items-center justify-between gap-14 px-2 sm:px-4 lg:flex-row lg:gap-12 xl:gap-16">
                    {/* Left Side: Typography & Content */}
                    <div className="w-full text-left lg:w-3/5">
                        {/* Small Heading */}
                        <div className="mb-4 inline-flex items-center gap-3 text-xs font-medium tracking-wide text-[#8D8D8D] sm:text-sm">
                            <span className="h-px w-6 bg-[#8D8D8D]" aria-hidden="true" />
                            <span>Queue Management</span>
                        </div>

                        {/* Main Headline */}
                        <h1
                            id="hero-heading"
                            className="font-bold tracking-tight leading-[1.12] text-[55px] md:text-[65px] lg:text-[95px]"
                        >
                            <span className="block font-secondary bg-[linear-gradient(180deg,#000000_0%,#666666_100%)] bg-clip-text text-transparent]">
                                Simplify{" "}
                                <span className="bg-[linear-gradient(81.89deg,#107777_6.18%,#0AADAD_93.82%)] bg-clip-text text-transparent">
                                    Operations
                                </span>
                            </span>
                            <span className="mt-1 block font-secondary bg-[linear-gradient(180deg,#000000_0%,#666666_100%)] bg-clip-text text-transparent">
                                <span className="bg-[linear-gradient(81.89deg,#107777_6.18%,#0AADAD_93.82%)] bg-clip-text text-transparent">
                                    Elevate
                                </span>{" "}
                                Experience
                            </span>
                        </h1>

                        {/* Sub-headline */}
                        <p className="mt-5 text-[13px] leading-relaxed text-[#505050] sm:text-sm">
                            Reduce wait times, eliminate overcrowding, automate bookings, and
                            deliver exceptional customer experiences with Capsi Queue&apos;s
                            all-in-one queue management, appointment scheduling, and customers
                            flow platforms.
                        </p>

                        {/* Description */}
                        <p className="mt-4 text-[18px] leading-relaxed text-[#505050] sm:text-base">
                            Whether you run a Salon, Clinic, Service Center, Bank, Retail
                            Store, Government Office, or Hospitality Business, Capsi Queue
                            helps you manage customer journey from booking to service
                            completion all from a single dashboard.
                        </p>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <Button
                                variant="teal"
                                icon={<Arrow color="#fff" />}
                                className="bg-[linear-gradient(90deg,#148888_0%,#0E5757_100%)] shadow-[inset_0px_8px_24px_-16px_#FFFFFF1F,inset_0px_0px_12px_0px_#FFFFFF,0px_36px_32px_-16px_#14888836,0px_0px_16px_-8px_#1488881F,0px_2px_4px_-8px_#14888814]"
                            >
                                <span>Book a Demo</span>
                            </Button>

                            <button
                                type="button"
                                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white px-7 py-3.5 text-sm font-medium text-[#1f2937] shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98]"
                            >
                                Download App
                            </button>
                        </div>

                        {/* Trusted By Section */}
                        <div className="mt-10 flex items-center gap-3 text-xs sm:text-sm">
                            <span className="shrink-0 font-medium text-gray-500">
                                Trusted by
                            </span>
                            <div className="min-w-0 flex-1 max-w-lg overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
                                <div className="flex w-max animate-marquee text-gray-600 hover:[animation-play-state:paused] motion-reduce:animate-none">
                                    <span className="shrink-0 whitespace-nowrap pr-2">
                                        {TRUSTED_INDUSTRIES.join(", ")},
                                    </span>
                                    <span
                                        className="shrink-0 whitespace-nowrap pr-2"
                                        aria-hidden="true"
                                    >
                                        {TRUSTED_INDUSTRIES.join(", ")},
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Layered UI Demo Card */}
                    <div className="relative flex w-full flex-col items-center lg:w-2/5">
                        {/* Soft Ambient Teal Backdrop */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-x-6 -top-8 bottom-6 rounded-[40px]"
                        />

                        <div className="relative w-full max-w-[579px]">
                            {/* Background Rotated Card */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 rotate-5 scale-[1.03] rounded-3xl border border-[#DDDDDD] bg-[#FFFFFF4D]"
                            />

                            {/* Main Foreground Card */}
                            <div
                                className={`relative rounded-3xl border-[0.83px] border-[#DDDDDD] bg-[#FFFFFFCC] transition-all duration-300 sm:p-5 ${highlightDemo ? "ring-2 ring-[#0f766e]/40" : ""
                                    }`}
                            >
                                {/* A. Card Header (Stats Row) */}
                                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 bg-[var(--Fill-colorFillAlter,#00000005)] p-4 rounded-xl">
                                    <StatSubCard
                                        label="All Visits"
                                        value={stats.allVisits}
                                        iconBg="bg-sky-100 text-sky-600"
                                        icon={
                                            <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="26.4287" height="26.4287" rx="9.91078" fill="#E6F4FF" />
                                                <path d="M16.4979 13.6076C17.1821 13.6076 17.7368 14.1622 17.7368 14.8464V15.2594C17.7368 16.8876 16.201 18.563 13.6073 18.563C11.0135 18.563 9.47778 16.8876 9.47778 15.2594V14.8464C9.47778 14.1622 10.0324 13.6076 10.7166 13.6076H16.4979ZM16.4979 14.4335H10.7166C10.4886 14.4335 10.3037 14.6184 10.3037 14.8464V15.2594C10.3037 16.4467 11.4865 17.7371 13.6073 17.7371C15.7281 17.7371 16.9109 16.4467 16.9109 15.2594V14.8464C16.9109 14.6184 16.726 14.4335 16.4979 14.4335ZM13.6073 8.23926C14.8616 8.23926 15.8785 9.25612 15.8785 10.5105C15.8785 11.7648 14.8616 12.7817 13.6073 12.7817C12.3529 12.7817 11.3361 11.7648 11.3361 10.5105C11.3361 9.25612 12.3529 8.23926 13.6073 8.23926ZM13.6073 9.06516C12.809 9.06516 12.162 9.71225 12.162 10.5105C12.162 11.3087 12.809 11.9558 13.6073 11.9558C14.4055 11.9558 15.0526 11.3087 15.0526 10.5105C15.0526 9.71225 14.4055 9.06516 13.6073 9.06516Z" fill="#1677FF" />
                                            </svg>
                                        }
                                    />
                                    <StatSubCard
                                        label="Waiting"
                                        value={waitingCount}
                                        iconBg="bg-amber-100 text-amber-600"
                                        icon={
                                            <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="26.4287" height="26.4287" rx="9.91078" fill="#F5F5F5" />
                                                <g clipPath="url(#clip0_2812_10053)">
                                                    <path d="M8.65186 15.2594C8.65186 16.7482 9.93586 18.2764 12.1386 18.5272C11.9032 18.2362 11.7029 17.9155 11.5444 17.5716C10.2061 17.1863 9.47775 16.1911 9.47775 15.2594V14.8464C9.47775 14.6184 9.66264 14.4335 9.8907 14.4335H11.3005C11.382 14.1456 11.4911 13.8692 11.6248 13.6076H9.8907C9.20651 13.6076 8.65186 14.1622 8.65186 14.8464V15.2594ZM15.0526 10.5105C15.0526 10.7461 15.0167 10.9733 14.9501 11.1869C14.5489 11.251 14.1652 11.3676 13.8063 11.5295C14.0661 11.2682 14.2267 10.9081 14.2267 10.5105C14.2267 9.71225 13.5796 9.06516 12.7813 9.06516C11.9831 9.06516 11.336 9.71225 11.336 10.5105C11.336 11.3087 11.9831 11.9558 12.7813 11.9558C12.8964 11.9558 13.0084 11.9423 13.1157 11.9169C12.785 12.1424 12.4857 12.4105 12.2255 12.7132C11.2399 12.4653 10.5101 11.5731 10.5101 10.5105C10.5101 9.25612 11.527 8.23926 12.7813 8.23926C14.0357 8.23926 15.0526 9.25612 15.0526 10.5105ZM19.3885 15.6723C19.3885 17.7249 17.7246 19.3889 15.672 19.3889C13.6194 19.3889 11.9554 17.7249 11.9554 15.6723C11.9554 13.6198 13.6194 11.9558 15.672 11.9558C17.7246 11.9558 19.3885 13.6198 19.3885 15.6723ZM15.672 13.6076C15.4439 13.6076 15.259 13.7925 15.259 14.0205V15.6723C15.259 15.9004 15.4439 16.0853 15.672 16.0853H16.9108C17.1389 16.0853 17.3238 15.9004 17.3238 15.6723C17.3238 15.4443 17.1389 15.2594 16.9108 15.2594H16.0849V14.0205C16.0849 13.7925 15.9001 13.6076 15.672 13.6076Z" fill="black" fillOpacity="0.45" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_2812_10053">
                                                        <rect width="13.2144" height="13.2144" fill="white" transform="translate(6.60718 6.60742)" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                        }
                                    />
                                    <StatSubCard
                                        label="Served"
                                        value={stats.served}
                                        iconBg="bg-emerald-100 text-emerald-600"
                                        icon={
                                            <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="26.4287" height="26.4287" rx="9.91078" fill="#F5F5F5" />
                                                <g clipPath="url(#clip0_2812_10061)">
                                                    <path d="M8.65183 13.6075C8.65183 10.8707 10.8704 8.65207 13.6072 8.65207C16.344 8.65207 18.5626 10.8707 18.5626 13.6075C18.5626 16.3442 16.344 18.5628 13.6072 18.5628C10.8704 18.5628 8.65183 16.3442 8.65183 13.6075ZM13.6072 7.82617C10.4143 7.82617 7.82593 10.4145 7.82593 13.6075C7.82593 16.8004 10.4143 19.3887 13.6072 19.3887C16.8001 19.3887 19.3885 16.8004 19.3885 13.6075C19.3885 10.4145 16.8001 7.82617 13.6072 7.82617ZM15.964 12.6606C16.1252 12.4993 16.1252 12.2379 15.964 12.0766C15.8027 11.9153 15.5412 11.9153 15.38 12.0766L12.9878 14.4688L11.8345 13.3155C11.6732 13.1542 11.4117 13.1542 11.2505 13.3155C11.0892 13.4767 11.0892 13.7382 11.2505 13.8995L12.6958 15.3448C12.8571 15.506 13.1185 15.506 13.2798 15.3448L15.964 12.6606Z" fill="black" fillOpacity="0.45" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_2812_10061">
                                                        <rect width="13.2144" height="13.2144" fill="white" transform="translate(6.60718 6.60742)" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                        }
                                    />
                                </div>

                                {/* B. Card Body (Queue List) */}
                                <div
                                    className="mt-4 flex h-[463px] flex-col overflow-y-auto"
                                    aria-live="polite"
                                >
                                    {queue.length === 0 ? (
                                        <div className="flex flex-1 items-center justify-center px-6 text-center">
                                            <p className="text-sm font-medium text-[#8C8C8C]">
                                                Queue is empty — add customers to get started
                                            </p>
                                        </div>
                                    ) : (
                                        <ul className="flex flex-1 flex-col space-y-2.5">
                                            {queue.map((item) => (
                                                <QueueItemRow key={item.id} item={item} />
                                            ))}
                                            {queue.length === 1 && (
                                                <li className="flex flex-1 items-center justify-center px-6 text-center">
                                                    <p className="text-sm font-medium text-[#8C8C8C]">
                                                        No one else waiting.
                                                    </p>
                                                </li>
                                            )}
                                        </ul>
                                    )}
                                </div>

                                {/* C. Card Footer (Action Buttons) */}
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={handleAddCustomer}
                                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1f2937] px-4 py-3 text-xs font-medium text-white shadow-md transition-all hover:bg-black active:scale-[0.98] sm:text-sm"
                                    >
                                        <span>+ Add Customer</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleServeNext}
                                        disabled={queue.length === 0}
                                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-3 text-xs font-medium text-[#1f2937] shadow-xs transition-all hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                                    >
                                        <span>Serve Next &gt;</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 4. Floating Element (Under the Card) */}
                        <div className="mt-8 flex justify-center">
                            <div
                                onClick={handleDemoPrompt}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#585858] shadow-sm backdrop-blur-xs transition-transform hover:scale-[1.02]"
                            >
                                <DemoArrow />
                                <span>Interactive Demo - Try it</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section >
    );
}