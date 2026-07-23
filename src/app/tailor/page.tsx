'use client';

import { useMemo, useState } from 'react';
import {
    CalendarDays, Users, DollarSign, Hotel, Phone, Mail, UserRound, Globe2, RotateCcw, SendHorizontal,
} from 'lucide-react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import TrustStrip from '@/components/Home/TrustStrip';

const TAILOR_SHEET_URL = process.env.NEXT_PUBLIC_TAILOR_SHEET_URL || '';

type Option = { label: string; value: string };

export default function TailorPage() {
    const [submitting, setSubmitting] = useState(false);
    const [toast, setToast] = useState<{ type: 'ok' | 'err', msg: string } | null>(null);

    const travelWithOptions: Option[] = useMemo(() => ([
        { label: 'Solo', value: 'Solo' },
        { label: 'Couple', value: 'Couple' },
        { label: 'Family', value: 'Family' },
        { label: 'Friends', value: 'Friends' },
        { label: 'Company/Group', value: 'Company' },
    ]), []);

    const durationOptions: Option[] = useMemo(() => ([
        '2–3 Days', '4–6 Days', '7–10 Days', '11–14 Days', '15+ Days',
    ].map(t => ({ label: t, value: t }))), []);

    const budgetPlaceholder = '($ - USD) excluding international flights';

    const findUsOptions: Option[] = useMemo(() => ([
        'Google', 'Facebook', 'TikTok', 'Friend/Referral', 'Other',
    ].map(t => ({ label: t, value: t }))), []);

    const countryOptions: Option[] = useMemo(() => ([
        'Vietnam', 'United States', 'Australia', 'Singapore', 'Japan', 'France', 'Germany', 'India', 'United Kingdom', 'Canada', 'Other',
    ].map(t => ({ label: t, value: t }))), []);

    /** Submit to Google Sheet */
    async function onSubmit(form: HTMLFormElement) {
        if (!TAILOR_SHEET_URL) {
            setToast({ type: 'err', msg: 'Chưa cấu hình NEXT_PUBLIC_TAILOR_SHEET_URL' });
            return;
        }
        setSubmitting(true);
        setToast(null);
        try {
            const data = new FormData(form);

            const payload = {
                destinations: String("Vietnam"),
                timestamp: new Date().toISOString(),
                travel_with: String(data.get('travel_with') || ''),
                start_date: String(data.get('start_date') || ''),
                duration: String(data.get('duration') || ''),
                budget: String(data.get('budget') || ''),
                hotel: String(data.get('hotel') || ''),
                adults: String(data.get('adults') || ''),
                children_5_10: String(data.get('children_5_10') || ''),
                infants_0_4: String(data.get('infants_0_4') || ''),
                notes: String(data.get('notes') || ''),

                title: String(data.get('title') || ''),
                name: String(data.get('name') || ''),
                email: String(data.get('email') || ''),
                phone: String(data.get('phone') || ''),
                hear_about: String(data.get('hear_about') || ''),
                country: String(data.get('country') || ''),
            };

            const res = await fetch(TAILOR_SHEET_URL, {
                method: 'POST',
                headers: { 'Content-Type': "text/plain;charset=utf-8" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setToast({ type: 'ok', msg: 'Gửi yêu cầu thành công! Chúng tôi sẽ liên hệ trong 2 giờ.' });
            alert("✅ Your inquiry has been sent! We'll get back to you soon.");
            form.reset();
        } catch (e: unknown) {
            const err = e as Error;
            setToast({
                type: 'err',
                msg: `Gửi thất bại. ${err?.message || ''}`,
            });
        } finally {
            setSubmitting(false);
            form.reset();
        }
    }

    return (
        <section className="mx-auto w-full bg-ivory">
            {/* ── Aspirational Hero ── */}
            <div className="relative isolate h-[60vh] md:h-[70vh] w-full overflow-hidden bg-forest">
                <Image
                    src="/Home/HomeBanner.webp"
                    alt="Design your own Vietnam journey"
                    fill
                    priority
                    className="object-cover object-center opacity-35"
                    sizes="100vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-forest/80" />
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                    <SectionHeading
                        kicker="Tailor-made"
                        title="Design your own Vietnam"
                        subtitle="Tell us your dates and dreams — we'll send a personal quote within 2 hours, no obligation."
                        className="[&_h2]:text-ivory [&_span]:text-gold [&_p]:text-ivory/80"
                    />
                </div>
            </div>

            {/* ── TOAST ── */}
            {toast && (
                <div className={`mx-auto mt-6 max-w-3xl rounded-2xl p-4 text-sm ${toast.type === 'ok'
                    ? 'bg-jade/10 text-forest ring-1 ring-jade/30'
                    : 'bg-ink/5 text-ink ring-1 ring-ink/20'
                    }`}>
                    {toast.msg}
                </div>
            )}

            {/* ── Form ── */}
            <form
                className="mt-10 space-y-10 px-6 sm:px-8 md:px-12 lg:px-36 pb-16"
                onSubmit={(e) => { e.preventDefault(); onSubmit(e.currentTarget); }}
                onReset={() => { setToast(null); }}
            >
                {/* SECTION 1 */}
                <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/10 shadow-sm">
                    <SectionHeader index={1} title="Your Travel Plan" subtitle="Let us know your condition and wish! The more information you give, the better we tailor the itinerary to your needs." />

                    <div className="mt-6 grid grid-cols-1 gap-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <Select label="Who will be travelling with you?" name="travel_with" required options={travelWithOptions} />
                            <Input label="Preferred start date of your trip" name="start_date" type="date" icon={<CalendarDays className="h-4 w-4" />} />
                            <Select label="Duration of your trip" name="duration" required options={durationOptions} />
                        </div>

                        <Input label="Estimated Budget (per person)" name="budget" placeholder={budgetPlaceholder} icon={<DollarSign className="h-4 w-4" />} />

                        <FieldLabel label="Preferred hotel standard" required />
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                            {['3-Star', '4-Star', '5-Star', 'Suite/Villa'].map(v => (
                                <label key={v} className="flex items-center gap-3 rounded-xl border border-ink/15 bg-white px-4 py-3 hover:bg-ivory cursor-pointer">
                                    <input type="radio" name="hotel" value={v} className="h-4 w-4 accent-forest" />
                                    <span className="font-medium text-ink">{v}</span>
                                </label>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <Input label="Number of Adults" name="adults" type="number" min="0" icon={<Users className="h-4 w-4" />} required />
                            <Input label="Number of Children (5–10)" name="children_5_10" type="number" min="0" icon={<Users className="h-4 w-4" />} />
                            <Input label="Number of Infants (0–4)" name="infants_0_4" type="number" min="0" icon={<Users className="h-4 w-4" />} />
                        </div>

                        <Textarea label="Anything else we should know?" name="notes" placeholder="Tell us about your dream itinerary, dietary needs, preferred hotels or anything else." />
                    </div>
                </div>

                {/* SECTION 2 */}
                <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/10 shadow-sm">
                    <SectionHeader index={2} title="Your Personal Information" subtitle="We respect your privacy — your information is used to tailor your trip and communicate with you." />

                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Select label="Title" name="title" required options={['Mr.', 'Ms.', 'Mrs.', 'Mx.'].map(t => ({ label: t, value: t }))} />
                        <Input label="Your Name" name="name" placeholder="Your name" icon={<UserRound className="h-4 w-4" />} required />
                        <Input label="Email" name="email" type="email" placeholder="name@domain.com" icon={<Mail className="h-4 w-4" />} required />
                        <Input label="Phone/Whatsapp Number" name="phone" placeholder="Your phone number with country code" icon={<Phone className="h-4 w-4" />} required />
                        <Select label="How did you find us?" name="hear_about" options={findUsOptions} />
                        <Select label="Country of Residence" name="country" required iconLeft={<Globe2 className="h-4 w-4" />} options={countryOptions} />
                    </div>

                    <div className="mt-6 flex flex-col-reverse items-stretch gap-3 md:flex-row md:items-center md:justify-between">
                        <button
                            type="reset"
                            className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-2.5 font-semibold text-ink hover:bg-ivory transition-colors"
                        >
                            <RotateCcw className="h-4 w-4" /> Reset
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink shadow-sm hover:brightness-105 disabled:opacity-60 transition-all"
                        >
                            {submitting ? 'Sending...' : 'Get My Tailor-Made Itinerary'}
                            <SendHorizontal className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </form>

            {/* ── TrustStrip ── */}
            <TrustStrip />

            {/* ── Process ── */}
            <ProcessBlock />
        </section>
    );
}

/* ── Sub-components ── */

function SectionHeader({ index, title, subtitle }: { index: number; title: string; subtitle?: string }) {
    return (
        <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest font-bold text-ivory ring-1 ring-forest/30">
                {index}
            </span>
            <div>
                <h2 className="font-display text-xl font-bold text-ink md:text-2xl">{title}</h2>
                {subtitle && <p className="mt-1 text-sm text-neutral-600">{subtitle}</p>}
            </div>
        </div>
    );
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
    return (
        <div className="text-sm font-semibold text-forest">
            {label} {required && <span className="text-gold">*</span>}
        </div>
    );
}

function Input({
    label, name, type = 'text', placeholder, icon, min,
    required,
}: { label: string; name: string; type?: string; placeholder?: string; icon?: React.ReactNode; min?: string; required?: boolean }) {
    return (
        <label className="group block">
            <span className="mb-1.5 block text-sm font-semibold text-forest">
                {label} {required && <span className="text-gold">*</span>}
            </span>
            <div className="relative">
                {icon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">{icon}</span>}
                <input
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    min={min}
                    required={required}
                    className={`w-full rounded-xl border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-neutral-400 focus:border-gold focus:ring-4 focus:ring-gold/30 transition-colors ${icon ? 'pl-9' : ''}`}
                />
            </div>
        </label>
    );
}

function Select({
    label, name, options, required, iconLeft,
}: { label: string; name: string; options: Option[]; required?: boolean; iconLeft?: React.ReactNode }) {
    return (
        <label className="group block">
            <span className="mb-1.5 block text-sm font-semibold text-forest">
                {label} {required && <span className="text-gold">*</span>}
            </span>
            <div className="relative">
                {iconLeft && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">{iconLeft}</span>}
                <select
                    name={name}
                    required={required}
                    className={`w-full appearance-none rounded-xl border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink outline-none focus:border-gold focus:ring-4 focus:ring-gold/30 transition-colors ${iconLeft ? 'pl-9' : ''}`}
                >
                    <option value="">—Please choose an option—</option>
                    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </div>
        </label>
    );
}

function Textarea({ label, name, placeholder }: { label: string; name: string; placeholder?: string }) {
    return (
        <label className="group block">
            <span className="mb-1.5 block text-sm font-semibold text-forest">{label}</span>
            <textarea
                name={name}
                placeholder={placeholder}
                rows={5}
                className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-neutral-400 focus:border-gold focus:ring-4 focus:ring-gold/30 transition-colors"
            />
        </label>
    );
}

function ProcessBlock() {
    const steps = [
        {
            title: 'Imagine Your Dream Trip',
            desc: "Tell us about your travel dreams, personal preferences, and aspirations – we're here to bring them to life.",
        },
        {
            title: 'Collaborate and Refine',
            desc: 'Work closely with your consultant, sharing feedback to create your ideal itinerary.',
        },
        {
            title: 'Securely Book Your Trip',
            desc: 'Confirm your itinerary and place a deposit to secure your journey.',
        },
    ];

    return (
        <div className="mx-auto mt-16 max-w-6xl px-6 pb-20 text-center">
            <span className="rounded-full bg-forest/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-forest ring-1 ring-forest/20">
                Our Consultant Process
            </span>
            <h3 className="mt-4 font-display text-3xl font-bold text-ink md:text-4xl">
                How we make your dream trip come true
            </h3>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
                {steps.map((s, i) => (
                    <div key={i} className="rounded-3xl bg-white p-6 ring-1 ring-ink/10 shadow-sm">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold font-bold text-ink mb-4">
                            {i + 1}
                        </div>
                        <div className="font-display text-lg font-semibold text-ink">{s.title}</div>
                        <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
