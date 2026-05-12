"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronDown, ArrowRight, X } from "lucide-react";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [lightboxData, setLightboxData] = useState<{src: string, caption: string} | null>(null);

  const contactLinks = {
    whatsapp: "https://wa.me/393356822470",
    phone: "tel:+393356822470",
    email: "mailto:info@deamalfi-re.com"
  };

  return (
    <div className="flex flex-col min-h-screen bg-deepblack text-white selection:bg-gold selection:text-white pb-16 md:pb-0">
      
      {/* 4. Improve header UX (Desktop & Mobile Minimal) */}
      <header className="fixed top-0 w-full z-40 flex justify-between items-center px-6 py-4 bg-gradient-to-b from-deepblack/80 to-transparent backdrop-blur-sm border-b border-white/5 transition-all">
        <div className="flex items-center gap-6">
          <Image src="/logo.svg" alt="Amalfi RE Logo" width={140} height={40} className="object-contain h-8 md:h-10 w-auto" />
          <div className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-white/50 border-l border-white/20 pl-6 mt-1">Private Dossier</div>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-white/70">
          <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">WhatsApp</a>
          <a href={contactLinks.phone} className="hover:text-gold transition-colors">Call</a>
          <a href={contactLinks.email} className="hover:text-gold transition-colors">Email</a>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/Affaccio - Arredo.png"
            alt="Amalfi Coast Property View"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deepblack/50 via-deepblack/20 to-deepblack" />
        </div>
        
        <div className="relative z-10 text-center px-6 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 font-light drop-shadow-lg"
          >
            Fabbricato Storico
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 text-gold tracking-widest uppercase text-xs md:text-sm"
          >
            <span>Castiglione, Amalfi Coast</span>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
        >
          <ChevronDown className="text-white/50" size={32} />
        </motion.div>
      </section>

      {/* 1. Value Cards (Replaces numeric stats) */}
      <section className="py-24 px-6 md:px-12 bg-deepblack border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
              <div className="flex flex-col border-t border-gold/30 pt-6">
                <span className="text-sm font-serif text-white mb-2 uppercase tracking-widest">Heritage</span>
                <span className="text-base font-light text-white/50 leading-relaxed">Historic Amalfi Coast fabric</span>
              </div>
              <div className="flex flex-col border-t border-gold/30 pt-6">
                <span className="text-sm font-serif text-white mb-2 uppercase tracking-widest">Panorama</span>
                <span className="text-base font-light text-white/50 leading-relaxed">Sea-view potential</span>
              </div>
              <div className="flex flex-col border-t border-gold/30 pt-6">
                <span className="text-sm font-serif text-white mb-2 uppercase tracking-widest">Vision</span>
                <span className="text-base font-light text-white/50 leading-relaxed">Conservative restoration concept</span>
              </div>
              <div className="flex flex-col border-t border-gold/30 pt-6">
                <span className="text-sm font-serif text-white mb-2 uppercase tracking-widest">Exclusivity</span>
                <span className="text-base font-light text-white/50 leading-relaxed">Private visual dossier</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Property Story */}
      <section className="py-32 px-6 md:px-12 bg-deepblack">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-5xl text-gold mb-8">A Timeless Legacy</h2>
            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-6">
              Nestled in the cliffs of Castiglione, this historic property represents a rare opportunity to own a piece of the Amalfi Coast's soul. With panoramic views stretching across the Mediterranean, it awaits a visionary touch to restore its former glory.
            </p>
            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed">
              We have commissioned a premium architectural study to showcase the true potential of this estate, transforming rustic bones into a modern luxury haven.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-deepblack pb-24">
        <FadeIn className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="relative aspect-video rounded-sm overflow-hidden border border-white/5 shadow-2xl">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/assets/Rinnovo facciata - Video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          </div>
        </FadeIn>
      </section>

      {/* 8. Image Exploration - The View (L'Affaccio) */}
      <section className="py-24 px-6 md:px-12 bg-zinc-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">The View (L'Affaccio)</h2>
              <p className="text-gold tracking-widest uppercase text-xs">Visual Progression</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-transparent hover:border-gold/30 transition-colors"
                onClick={() => setLightboxData({ src: "/assets/Affaccio - Originale.jpg", caption: "01. Current State — Overlooking the sea" })}
              >
                <Image src="/assets/Affaccio - Originale.jpg" alt="Original View" fill className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl tracking-wide text-white/90 mb-1">01. Current State</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Click to Expand</div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-transparent hover:border-gold/30 transition-colors"
                onClick={() => setLightboxData({ src: "/assets/Affaccio - Rinnovo.png", caption: "02. Conservative Restoration — Architectural framing" })}
              >
                <Image src="/assets/Affaccio - Rinnovo.png" alt="Renovated View" fill className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl tracking-wide text-white/90 mb-1">02. Conservative Restoration</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Click to Expand</div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-transparent hover:border-gold transition-colors"
                onClick={() => setLightboxData({ src: "/assets/Affaccio - Arredo.png", caption: "03. Furnished Vision — Luxury coastal living" })}
              >
                <Image src="/assets/Affaccio - Arredo.png" alt="Furnished View" fill className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl tracking-wide text-gold mb-1">03. Furnished Vision</div>
                  <div className="text-xs text-gold/50 uppercase tracking-widest">Click to Expand</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 8. Image Exploration - The Entrance (L'Entrata) */}
      <section className="py-24 px-6 md:px-12 bg-deepblack">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">The Entrance (L'Entrata)</h2>
              <p className="text-gold tracking-widest uppercase text-xs">Visual Progression</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-transparent hover:border-gold/30 transition-colors"
                onClick={() => setLightboxData({ src: "/assets/Entranta - Originale.jpg", caption: "01. Current State — The historic access point" })}
              >
                <Image src="/assets/Entranta - Originale.jpg" alt="Original Entrance" fill className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl tracking-wide text-white/90 mb-1">01. Current State</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Click to Expand</div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-transparent hover:border-gold/30 transition-colors"
                onClick={() => setLightboxData({ src: "/assets/Entranta - Rinnovo.png", caption: "02. Conservative Restoration — Preserving the masonry" })}
              >
                <Image src="/assets/Entranta - Rinnovo.png" alt="Renovated Entrance" fill className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl tracking-wide text-white/90 mb-1">02. Conservative Restoration</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Click to Expand</div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div 
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-transparent hover:border-gold transition-colors"
                onClick={() => setLightboxData({ src: "/assets/Entranta - Arredo.png", caption: "03. Furnished Vision — A welcoming luxury arrival" })}
              >
                <Image src="/assets/Entranta - Arredo.png" alt="Furnished Entrance" fill className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl tracking-wide text-gold mb-1">03. Furnished Vision</div>
                  <div className="text-xs text-gold/50 uppercase tracking-widest">Click to Expand</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Details Snapshot */}
      <section className="py-24 px-6 md:px-12 bg-zinc-900 border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 w-full relative aspect-square md:aspect-[4/3] overflow-hidden rounded-sm">
            <Image src="/assets/Rinnovo facciata - Foto.jpeg" alt="Facade Details" fill className="object-cover" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <FadeIn delay={0.2}>
              <h3 className="font-serif text-2xl md:text-4xl text-gold mb-6">Facade Restoration</h3>
              <p className="text-white/70 font-light leading-relaxed">
                The exterior concept respects the traditional aesthetic of the Amalfi Coast, preserving historical elements while upgrading materials for modern durability and elegance.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 9. Disclaimer */}
      <section className="py-16 bg-deepblack border-t border-white/5 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] text-white/30 uppercase tracking-[0.15em] leading-loose">
            Disclaimer: The visual simulations, 3D renderings, and renovation mockups shown on this page are indicative only. They do not constitute architectural, technical, or approved renovation plans. Final feasibility must be verified by qualified professionals and relevant authorities.
          </p>
        </div>
      </section>

      {/* 6. Improve Final CTA Section */}
      <section className="py-32 px-6 bg-zinc-950 relative overflow-hidden flex flex-col items-center">
        <div className="max-w-3xl mx-auto text-center relative z-10 flex flex-col items-center">
          <FadeIn>
            <Image src="/logo.svg" alt="Amalfi RE" width={80} height={40} className="mx-auto mb-10 opacity-70 object-contain h-10 w-auto" />
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">Request a Private Consultation</h2>
            
            <p className="text-white/60 text-lg mb-16 font-light leading-relaxed max-w-2xl mx-auto">
              Receive further information about the property, restoration potential, and private viewing opportunities with Amalfi RE.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-lg mx-auto mb-10">
              <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-gold text-deepblack px-8 py-4 rounded-sm font-medium tracking-widest uppercase text-xs flex justify-center items-center gap-3 hover:bg-white transition-colors">
                Contact on WhatsApp
                <ArrowRight size={16} />
              </a>
              <a href={contactLinks.email} className="w-full sm:w-auto border border-white/20 text-white px-8 py-4 rounded-sm font-medium tracking-widest uppercase text-xs flex justify-center items-center hover:border-gold hover:text-gold transition-colors">
                Email Amalfi RE
              </a>
            </div>
            
            <a href={contactLinks.phone} className="text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-gold transition-colors">
              Call +39 335 682 2470
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-deepblack border-t border-white/5 flex flex-col items-center pb-24 md:pb-12">
        <Image src="/logo.svg" alt="Amalfi RE Logo" width={60} height={20} className="opacity-30 object-contain h-6 w-auto mb-6" />
        <p className="text-white/30 text-[10px] tracking-widest uppercase">&copy; {new Date().getFullYear()} Amalfi RE. All rights reserved.</p>
      </footer>

      {/* 7. Mobile Sticky CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-deepblack/90 backdrop-blur-xl border-t border-white/10 p-3 z-40 flex justify-between gap-3 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex-1 bg-gold text-deepblack py-3 rounded-sm text-center font-medium tracking-widest uppercase text-[10px]">
          WhatsApp
        </a>
        <a href={contactLinks.phone} className="flex-1 border border-white/20 text-white py-3 rounded-sm text-center font-medium tracking-widest uppercase text-[10px]">
          Call
        </a>
      </div>

      {/* Lightbox Modal (Framer Motion) */}
      <AnimatePresence>
        {lightboxData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-12 cursor-zoom-out"
            onClick={() => setLightboxData(null)}
          >
            <button 
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white transition-colors"
              onClick={(e) => { e.stopPropagation(); setLightboxData(null); }}
            >
              <X size={32} strokeWidth={1} />
            </button>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="relative w-full max-w-6xl max-h-[80vh] aspect-square md:aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={lightboxData.src} 
                alt={lightboxData.caption} 
                fill 
                className="object-contain" 
                quality={100}
              />
            </motion.div>
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 text-center"
            >
              <p className="font-serif text-xl md:text-2xl text-white mb-2">{lightboxData.caption}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Click anywhere to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
