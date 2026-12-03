"use client";

import { Suspense, useEffect, useState } from "react";
import { Arrow } from "@/Assets/Icons/Icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";
import Container from "@/components/common/Container/Container";

const links = [
    { href: "/", label: "Home" },
    { href: "/industries", label: "Industries" },
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blogs" },
    { href: "/contact-us", label: "Contact Us" },
    { href: "/pricing", label: "Pricing" }
];

function isLinkActive(pathname: string | null, href: string): boolean {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinksList({
    variant,
    pathname,
    onNavigate,
}: {
    variant: "desktop" | "mobile";
    pathname: string | null;
    onNavigate?: () => void;
}) {
    const isDesktop = variant === "desktop";

    return (
        <ul
            className={
                isDesktop
                    ? "hidden lg:flex gap-6 text-sm font-medium"
                    : "mt-6 flex flex-1 flex-col gap-2 overflow-y-auto"
            }
        >
            {links.map((l) => {
                const isActive = isLinkActive(pathname, l.href);
                const borderClass = isActive ? "border-[#168888] text-[#168888]" : "border-transparent";

                return (
                    <li key={l.href}>
                        <Link
                            href={l.href}
                            onClick={onNavigate}
                            aria-current={isActive ? "page" : undefined}
                            className={
                                isDesktop
                                    ? `inline-block border-y-2 border-t-transparent py-0.5 text-[#2B2B2B] font-normal hover:text-[#168888] transition-all duration-300 ease-in-out ${borderClass}`
                                    : "block rounded-xl px-4 py-3 text-base font-normal text-[#2B2B2B] transition-colors hover:bg-[#EEEEEECC] hover:text-[#168888]"
                            }
                        >
                            {isDesktop ? (
                                l.label
                            ) : (
                                <span className={`inline-block border-b-2 pb-0.5 ${borderClass}`}>
                                    {l.label}
                                </span>
                            )}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}

function ActiveNavLinks({
    variant,
    onNavigate,
}: {
    variant: "desktop" | "mobile";
    onNavigate?: () => void;
}) {
    const pathname = usePathname();
    return <NavLinksList variant={variant} pathname={pathname} onNavigate={onNavigate} />;
}

export default function Navbar() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    useEffect(() => {
        if (!isDrawerOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsDrawerOpen(false);
            }
        };

        const mediaQuery = window.matchMedia("(min-width: 1024px)");
        const handleViewportChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setIsDrawerOpen(false);
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        mediaQuery.addEventListener("change", handleViewportChange);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
            mediaQuery.removeEventListener("change", handleViewportChange);
        };
    }, [isDrawerOpen]);

    const closeDrawer = () => setIsDrawerOpen(false);

    return (
        <header className="mt-4">
            <Container>
                <nav className="flex items-center justify-between gap-6 bg-[#EEEEEECC] rounded-[35px] px-6 lg:gap-0 lg:bg-transparent lg:rounded-[0px] lg:px-[0px]">
                    <div className="flex items-center lg:gap-6 lg:bg-[#EEEEEECC] lg:rounded-[35px] lg:px-6 lg:py-4">
                        <Link href="/" className="text-lg font-bold">
                            <Image
                                src="/navbar-logo.svg"
                                loading="eager"
                                alt="Capsi Queue Logo"
                                width={123}
                                height={26}
                            />
                        </Link>
                        <Suspense fallback={<NavLinksList variant="desktop" pathname={null} />}>
                            <ActiveNavLinks variant="desktop" />
                        </Suspense>
                    </div>
                    <div className="hidden lg:block">
                        <Button variant="light" icon={<Arrow />} className="bg-[#202020]! text-[#FFFFFF]! shadow-[inset_0px_8px_24px_-16px_#0000001F,inset_0px_-24px_32px_0px_#4A4A4A1F,inset_0px_0px_12px_0px_#B9B9B9,0px_11px_32px_-16px_#00000036,0px_0px_16px_-8px_#0000001F,0px_2px_4px_-8px_#00000014]">Book a Demo</Button>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsDrawerOpen(true)}
                        aria-label="Open navigation menu"
                        aria-expanded={isDrawerOpen}
                        aria-controls="mobile-nav-drawer"
                        className="lg:hidden inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEEEEECC] text-[#2B2B2B] transition-colors hover:bg-[#e2e2e2] cursor-pointer"
                    >
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M4 7H20M4 12H20M4 17H20"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </nav>
            </Container>

            {/* Mobile & Tablet Drawer Backdrop */}
            <div
                onClick={closeDrawer}
                aria-hidden="true"
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${isDrawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
            />

            {/* Mobile & Tablet Right Drawer */}
            <aside
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                aria-hidden={!isDrawerOpen}
                inert={!isDrawerOpen}
                className={`fixed top-0 right-0 z-50 flex h-dvh w-[min(85vw,320px)] flex-col bg-white p-6 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${isDrawerOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
                    }`}
            >
                <div className="flex items-center justify-between border-b border-black/10 pb-4">
                    <Link href="/" onClick={closeDrawer}>
                        <Image
                            src="/navbar-logo.svg"
                            alt="Capsi Queue Logo"
                            width={123}
                            height={26}
                        />
                    </Link>
                    <button
                        type="button"
                        onClick={closeDrawer}
                        aria-label="Close navigation menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EEEEEECC] text-[#2B2B2B] transition-colors hover:bg-[#e2e2e2] cursor-pointer"
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M6 6L18 18M18 6L6 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </div>

                <Suspense fallback={<NavLinksList variant="mobile" pathname={null} onNavigate={closeDrawer} />}>
                    <ActiveNavLinks variant="mobile" onNavigate={closeDrawer} />
                </Suspense>

                <div className="mt-auto border-t border-black/10 pt-5">
                    <Button
                        variant="light"
                        icon={<Arrow />}
                        className="w-full"
                        onClick={closeDrawer}
                    >
                        Book a Demo
                    </Button>
                </div>
            </aside>
        </header>
    );
}