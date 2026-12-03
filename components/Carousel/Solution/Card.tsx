import Image, { type StaticImageData } from 'next/image';
import React from 'react';

interface CardProps {
    title?: string;
    image?: string | StaticImageData;
    description?: string;
    className?: string;
}

const Card: React.FC<CardProps> = ({
    title = "Digital Queue Management",
    image,
    description = "Allow customers to join queues remotely through QR codes, Links, Kiosks, or staff-assisted registrations.",
    className = "",
}) => {
    return (
        <div
            className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 p-8 md:p-12 bg-white rounded-3xl max-w-5xl mx-auto ${className}`}
        >
            {/* Left Side: Visual Graphic */}
            <div className="relative w-full aspect-square rounded-[2.5rem] flex items-center justify-center p-6">
                {/* Inner White Card */}
                <div className="relative w-full h-full rounded-3xl flex flex-col items-center justify-center p-6">
                    {/* Image */}
                    <div className="relative mb-6">
                        {image && <Image src={image} alt="Queue" fill />}
                    </div>
                </div>
            </div>

            {/* Right Side: Text Content */}
            <div className="flex-1 text-center md:text-left max-w-md">
                <h2 className="text-3xl md:text-[2.5rem] font-semibold text-neutral-800 leading-tight mb-4">
                    {title}
                </h2>
                <p className="text-neutral-500 text-base md:text-lg leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default Card;