import Image from "next/image";
import Container from "./common/Container/Container";
import Link from "next/link";

const linkHoverClass =
    "relative inline-block transition-all duration-300 ease-in-out hover:translate-x-[2px] hover:text-[#148888] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#148888] after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100";

const industryLinks = [
    { href: "#", label: "Salons & Beauty Clinics" },
    { href: "#", label: "Healthcare Clinics" },
    { href: "#", label: "Service Centers" },
    { href: "#", label: "Banks & Financial Services" },
    { href: "#", label: "Retail Stores" },
    { href: "#", label: "Government Offices" },
    { href: "#", label: "Hospitality & Restaurants" },
];

const navigationLinks = [
    { href: "#", label: "Industries" },
    { href: "#", label: "Contacts" },
    { href: "#", label: "About Us" },
    { href: "#", label: "Privacy Policies" },
    { href: "#", label: "Terms and Conditions" },
    { href: "#", label: "Community Guidelines" },
];

const socialLinks = [
    { href: "#", label: "Instagram" },
    { href: "#", label: "Facebook" },
];

export default async function Footer() {
    "use cache"
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 mt-auto pt-16 pb-8 text-[#1a1a1a]">
            <Container>
                {/* Top Footer Section - Navigation Columns */}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 border-t border-[#E2E2E2]">

                    {/* Column 1: INDUSTRIES */}
                    <div className="border-r border-[#E2E2E2] py-8">
                        <h4 className="mb-6 text-[0.75rem] font-semibold uppercase tracking-widest text-[#606060]">
                            Industries
                        </h4>
                        <ul className="space-y-1 text-base">
                            {industryLinks.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className={`${linkHoverClass} text-[1.5rem]`}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: NAVIGATION */}
                    <div className="border-r border-[#E2E2E2] py-8">
                        <h4 className="mb-6 text-[0.75rem] font-semibold uppercase tracking-widest text-[#606060]">
                            Navigation
                        </h4>
                        <ul className="space-y-1 text-base">
                            <li>
                                <a href="#" className="flex items-center font-medium text-[#148888] text-[1.5rem]">
                                    <span className="mr-3 h-[1px] w-6 bg-[#148888]"></span>
                                    Home
                                </a>
                            </li>
                            {navigationLinks.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className={`${linkHoverClass} text-[1.5rem]`}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: CONTACTS */}
                    <div className="border-r border-[#E2E2E2] py-8">
                        <h4 className="mb-6 text-[0.75rem] font-semibold uppercase tracking-widest text-[#606060]">
                            Contacts
                        </h4>
                        <ul className="space-y-1">
                            <li>
                                <a href="tel:+917877268296" className={`${linkHoverClass} text-lg font-light`}>
                                    +91 7877268296
                                </a>
                            </li>
                            <li>
                                <a href="mailto:info@capsiqueue.com" className={`${linkHoverClass} text-lg font-light`}>
                                    info@capsiqueue.com
                                </a>
                            </li>
                            <li className="pt-2 text-sm leading-relaxed text-[#606060]">
                                Capsitech Circle, Agro Food Park, RIICO Industrial Area, Boranada,Jodhpur 342012, INDIA
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: SOCIAL */}
                    <div className="py-8">
                        <h4 className="mb-6 text-[0.75rem] font-semibold uppercase tracking-widest text-[#606060]">
                            Social
                        </h4>
                        <ul className="space-y-1">
                            {socialLinks.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className={`${linkHoverClass} text-lg font-light`}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Footer Section - Logo & Copyright */}
                <div className="flex flex-col items-start justify-between gap-6 border-t border-[#E2E2E2] pt-8 sm:flex-row sm:items-center">

                    {/* Left: Logo */}
                    <div className="flex items-center gap-2">
                        <Link href="/" className="text-lg font-bold">
                            <Image
                                src="/navbar-logo.svg"
                                loading="eager"
                                alt="Capsi Queue Logo"
                                width={123}
                                height={26}
                            />
                        </Link>
                    </div>

                    {/* Right: Copyright Text */}
                    <p className="text-[10px] uppercase tracking-widest text-[#606060]">
                        © {currentYear} CapsiQueue — All rights reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
}