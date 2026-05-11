/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, ReactNode, useRef } from 'react';
import { ArrowUpRight, Minus } from 'lucide-react';
import { AnimatedHeading, FadeIn } from './components/Animations';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoUrl = "https://d8j0ntlcm91z4.cloudfront.net/user_3BM2PUxG8RiOCOVf1PSDAa5PjtI/hf_20260511_015226_f1e06f5f-8cb3-4780-bd37-9114b64f1240.mp4";

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.currentTime >= 11) {
      videoRef.current.pause();
    }
  };

  return (
    <main className="relative w-full bg-stone-950 text-[#f5f2ed]">
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative h-screen min-h-[800px] w-full overflow-hidden">
        {/* Background Video */}
        <video
          ref={videoRef}
          onTimeUpdate={handleTimeUpdate}
          autoPlay
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out"
          style={{ transform: `scale(${1 + scrollY * 0.0005})` }}
          src={videoUrl}
        />

        {/* Global Nav */}
        <nav className="fixed inset-x-0 top-0 z-50 px-6 py-6 transition-all duration-300">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            {/* Logo */}
            <div className="font-display text-2xl font-light tracking-widest text-white/90">
              vela armon
            </div>

            {/* Links */}
            <div className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.2em] md:flex">
              {['Home', 'About', 'Portfolio', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="transition-opacity hover:opacity-100 opacity-60">
                  {item}
                </a>
              ))}
            </div>

            <div className="w-10 md:hidden"></div>
          </div>
        </nav>

        {/* Hero Content Overlay */}
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-12 lg:px-20">
          {/* Main Titles */}
          <div className="relative pointer-events-none flex flex-col items-start mb-12">
            <div className="font-display text-[10vw] leading-[0.8] tracking-tighter opacity-90 drop-shadow-2xl md:text-[12vw]">
              vela
            </div>
            <div className="flex justify-start -mt-[2vw]">
              <div className="font-display text-[10vw] leading-[0.8] tracking-widest opacity-90 drop-shadow-2xl md:text-[12vw]">
                armon
              </div>
            </div>
          </div>

          {/* Bottom Controls / Stats */}
          <div className="flex flex-col items-end gap-12 lg:flex-row lg:items-end lg:justify-between">
            {/* Left: Contact Pill */}
            <div className="flex items-center gap-6">
              <div className="max-w-[120px] text-[9px] font-medium uppercase tracking-[0.2em] leading-loose opacity-60">
                A sculptural form rising above the ordinary
              </div>
              <button className="group liquid-glass flex items-center gap-3 rounded-full bg-white/5 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-white border border-white/20 transition-all hover:bg-white hover:text-black">
                Contact us
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white transition-transform group-hover:rotate-45 group-hover:bg-black group-hover:text-white">
                  <ArrowUpRight size={12} />
                </div>
              </button>
            </div>

            {/* Right: Stats Grid */}
            <div className="flex gap-3">
              {[
                { val: '15', label: 'Years of Experience' },
                { val: '120', label: 'Homes Delivered' }
              ].map((stat, i) => (
                <div key={i} className="liquid-glass flex aspect-square w-28 flex-col items-center justify-center rounded-3xl text-center backdrop-blur-2xl border border-white/10">
                  <span className="font-display text-2xl font-light">{stat.val}</span>
                  <span className="mt-1 max-w-[80px] text-[8px] uppercase tracking-widest opacity-40">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section Transition Cut-out */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-24 bg-stone-950 section-cutout"></div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="relative bg-stone-950 px-6 py-32 md:px-12 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn delay={200}>
            <div className="font-display text-[12vw] leading-none tracking-tighter md:text-[8vw]">
              about us
            </div>
            <div className="mt-4 flex gap-8 text-[10px] uppercase tracking-[0.3em] opacity-40">
              <span>Vision</span>
              <span>Design</span>
              <span>Heritage</span>
            </div>
          </FadeIn>

          <div className="mt-20">
            <FadeIn delay={400} className="max-w-4xl">
              <div className="font-accent text-3xl font-light leading-relaxed tracking-tight text-white/90 md:text-5xl lg:text-6xl">
                We develop <span className="opacity-40 italic">contemporary</span> residences where architecture, 
                light and landscape exist in perfect balance. Our focus is not just to build houses – 
                but to create spaces that elevate living.
              </div>
            </FadeIn>

            {/* Glass Effect Photo Bubbler */}
            <div className="mt-32 relative flex flex-wrap justify-center gap-8 md:gap-12">
              {[
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80"
              ].map((img, i) => (
                <div key={i} className={i % 2 === 0 ? '-mt-8' : 'mt-8'}>
                  <FadeIn delay={400 + i * 150} className="relative group">
                    <div className="liquid-glass relative aspect-[4/5] w-48 overflow-hidden rounded-[80px] border border-white/20 p-2 transition-all duration-500 hover:scale-105 md:w-64">
                      <div className="h-full w-full overflow-hidden rounded-[70px]">
                        <img 
                          src={img} 
                          className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" 
                          alt="Residental project" 
                        />
                      </div>
                    </div>
                    {/* Decorative tag inside bubble floating on hover */}
                    <div className="absolute -bottom-4 -right-2 z-20 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="liquid-glass rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-3xl">
                        Project 0{i+1}
                      </div>
                    </div>
                  </FadeIn>
                </div>
              ))}
            </div>

            <div className="mt-32 flex flex-col justify-between gap-12 border-t border-white/5 pt-12 md:flex-row">
              <FadeIn delay={600} className="max-w-[320px] text-[12px] leading-relaxed tracking-wide text-white/40">
                <p>
                  By integrating innovative technologies and sustainable solutions, we ensure long-term value for both homeowners and investors. We believe that true luxury is found in the details that often go unnoticed.
                </p>
              </FadeIn>
              <FadeIn delay={800} className="max-w-[320px] text-[12px] leading-relaxed tracking-wide text-white/40">
                <p>
                  By uniting vision, precision and craftsmanship, we deliver exceptional residences that reflect confidence and quality. Each project is a testament to our commitment to architectural integrity.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY SECTION */}
      <section id="why" className="relative min-h-screen bg-stone-900 pb-32">
        {/* Curvy Top Transition */}
        <div className="absolute inset-x-0 -top-24 z-20 h-24 bg-stone-900 section-cutout-top"></div>

        <div className="relative mx-auto max-w-7xl px-6 pt-40 md:px-12 lg:px-20">
          <div className="lg:grid lg:grid-cols-[450px,1fr] lg:gap-20">
            {/* Left Col: Headings */}
            <div className="relative">
              <FadeIn className="sticky top-40">
                <div className="font-display text-[15vw] leading-[0.8] tracking-tighter md:text-[8vw]">
                  whu
                </div>
                <div className="pl-12 font-display text-[15vw] leading-[0.8] tracking-tighter md:text-[8vw] text-bronze">
                  vela
                </div>
                <div className="pl-24 font-display text-[15vw] leading-[0.8] tracking-tighter md:text-[8vw]">
                  armon
                </div>
                <div className="mt-8 max-w-[240px] text-[10px] uppercase leading-loose tracking-[0.2em] opacity-40">
                  Architecture that remains relevant beyond trends and seasons.
                </div>
              </FadeIn>
            </div>

            {/* Right Col: Feature Gloss Cards */}
            <div className="mt-20 flex flex-col gap-8 lg:mt-0">
              {[
                { title: 'Architectural experience shaped by years of refined practice.', delay: 200 },
                { title: 'Consistently executed residences with clarity and precision.', delay: 400 },
                { title: 'Every residence shaped around your vision and lifestyle.', delay: 600, inverted: true },
                { title: 'Selected textures and finishes that endure beyond trends.', delay: 800, image: true },
              ].map((card, i) => (
                <div key={i} className={i % 2 === 0 ? 'self-start' : 'self-end'}>
                  <FadeIn delay={card.delay} className={`relative max-w-sm ${card.inverted ? 'ml-auto' : ''}`}>
                    <div className={`high-gloss rounded-[40px] p-10 backdrop-blur-2xl ${card.inverted ? 'bg-cream text-stone-900' : ''}`}>
                      <p className={`text-sm font-medium leading-relaxed tracking-wide ${card.inverted ? '' : 'opacity-80'}`}>
                        {card.title}
                      </p>
                    </div>
                    {card.image && (
                      <div className="absolute -right-12 -bottom-12 h-40 w-40 overflow-hidden rounded-[40px] border border-white/10 glass shadow-2xl">
                         <img src="https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=300&q=80" className="h-full w-full object-cover grayscale" alt="" />
                      </div>
                    )}
                  </FadeIn>
                </div>
              ))}
              
              {/* Floating concept card */}
              <FadeIn delay={1000} className="self-end mt-20">
                <div className="high-gloss group relative h-64 w-64 overflow-hidden rounded-[48px] border border-white/20 p-8 transition-transform hover:scale-105">
                  <div className="relative z-10 flex h-full flex-col justify-end">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] leading-relaxed opacity-60">
                      From concept to completion – seamless and transparent.
                    </p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80" className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale transition-opacity group-hover:opacity-40" alt="" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>

        {/* Footer Accent */}
        <div className="mt-40 flex justify-center pb-12 opacity-40">
           <div className="font-display text-[10px] uppercase tracking-[0.5em] flex items-center gap-4">
              <Minus size={12} />
              Vela Armon Residenes
              <Minus size={12} />
           </div>
        </div>
      </section>
    </main>
  );
}

