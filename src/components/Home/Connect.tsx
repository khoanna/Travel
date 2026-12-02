"use client";

import Link from "next/link";
import { WHATSAPP_NUMBER, FACEBOOK_HREF } from "@/lib/contact";
// (Removed the unused next/image import to prevent linting warnings)

/** tiny WhatsApp svg (không cần thêm thư viện) */
function Connect(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
            <path
                fill="#25D366"
                d="M19.11 6.2a9.74 9.74 0 0 1 6.74 9.31c0 5.39-4.37 9.76-9.76 9.76a9.7 9.7 0 0 1-4.69-1.2l-3.36 1.1a1 1 0 0 1-1.28-1.25l1.04-3.4A9.7 9.7 0 0 1 9.2 8.38a9.75 9.75 0 0 1 9.91-2.18Z"
            />
            <path
                fill="#fff"
                d="M22.7 19.65c-.16.44-.94.84-1.4.9-.36.05-.83.1-2.68-.55-2.25-.85-3.7-2.95-3.82-3.09-.11-.14-.9-1.2-.9-2.3 0-1.1.57-1.64.77-1.86.2-.22.44-.27.58-.27.14 0 .29 0 .42.01.13.01.31-.05.48.36.16.4.55 1.37.6 1.47.05.1.08.22.01.36-.07.13-.11.22-.22.34-.1.12-.22.27-.32.36-.1.09-.21.2-.09.4.12.2.54.88 1.17 1.43.81.72 1.5.94 1.71 1.04.22.1.35.08.48-.05.13-.13.56-.66.7-.88.14-.22.29-.19.48-.11.2.08 1.23.58 1.44.68.21.1.35.16.4.25.06.09.06.53-.09.97Z"
            />
        </svg>
    );
}

/** tiny Facebook svg (không cần thêm thư viện) */
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
    );
}

type Person = {
    src: string;
    alt: string;
};

type ContactUsProps = {
    title?: string;
    subtitle?: string;
    description?: string;
    ctaText?: string;
    ctaHref?: string;
    whatsappNumber?: string; 
    whatsappHref?: string;   
    facebookUrl?: string; // <-- Added to fix the TypeScript error
    people?: Person[];
};

export default function ContactUs({
    title = "Contact Our Expert Team Today and\nSee Where It Takes You.",
    subtitle = "",
    description = "Share your ideas with our local expert team – we’re here to listen and help you shape a meaningful journey through Indochina.",
    ctaText = "Let’s Plan Together",
    ctaHref = "/tailor",
    whatsappNumber = WHATSAPP_NUMBER,
    facebookUrl = FACEBOOK_HREF,
}: ContactUsProps) {
    // Strip spaces and special characters for a valid WhatsApp API link
    const cleanWhatsapp = whatsappNumber.replace(/\D/g, "");

    return (
        <section className="w-full bg-rose-50 py-12 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
                <div className="grid w-full grid-cols-1 gap-10 text-center lg:grid-cols-12 lg:gap-12 lg:text-left items-center">
                    
                    {/* Content Left Column */}
                    <div className="flex flex-col items-center lg:items-start lg:col-span-6 xl:col-span-6">
                        {subtitle ? (
                            <p className="mb-4 inline-flex rounded-full bg-white/70 px-4 py-1.5 text-sm font-semibold text-blue-600 ring-1 ring-rose-200">
                                {subtitle}
                            </p>
                        ) : null}

                        <h2 className="whitespace-pre-line text-3xl font-extrabold leading-tight text-neutral-900 md:text-4xl lg:text-5xl">
                            {title}
                        </h2>

                        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-700">
                            {description}
                        </p>
                    </div>

                    {/* CTA Right Column */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-end gap-4 items-center lg:col-span-6 xl:col-span-6">
                        
                        {/* Primary CTA */}
                        <Link
                            href={ctaHref}
                            className="flex w-full sm:w-auto items-center justify-center rounded-full bg-blue-600 px-8 py-3.5 text-base font-bold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-rose-50"
                        >
                            {ctaText}
                        </Link>

                        {/* Secondary CTA: WhatsApp */}
                        <a
                            href={`https://wa.me/${cleanWhatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white/80 pr-5 pl-2 py-2 text-sm font-semibold text-neutral-800 ring-1 ring-neutral-200 transition-all hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-rose-50"
                            aria-label={`Chat with us on WhatsApp at ${whatsappNumber}`}
                        >
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600 ring-1 ring-green-100 transition-colors group-hover:bg-green-500 group-hover:text-white">
                                {/* Used the custom Connect SVG here */}
                                <Connect className="h-6 w-6" /> 
                            </span>
                            <div className="leading-tight text-left">
                                <div className="text-[11px] text-neutral-500 font-bold uppercase tracking-wider">Chat with us</div>
                                <div className="text-base font-bold text-neutral-900 leading-none mt-0.5">{whatsappNumber}</div>
                            </div>
                        </a>

                        {/* Tertiary CTA: Facebook */}
                        <a
                            href={facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white/80 pr-5 pl-2 py-2 text-sm font-semibold text-neutral-800 ring-1 ring-neutral-200 transition-all hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-rose-50"
                            aria-label="Visit our Facebook page"
                        >
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                {/* Used the custom Facebook SVG here */}
                                <FacebookIcon className="h-5 w-5" /> 
                            </span>
                            <div className="leading-tight text-left">
                                <div className="text-[11px] text-neutral-500 font-bold uppercase tracking-wider">Follow us</div>
                                <div className="text-base font-bold text-neutral-900 leading-none mt-0.5">Facebook</div>
                            </div>
                        </a>

                    </div>
                </div>
            </div>
        </section>
    );
}
