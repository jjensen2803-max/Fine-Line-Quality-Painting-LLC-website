/**
 * Fine Line Quality Painting — Home Page
 * Design: Clean Professional Service (DirtyMint-inspired)
 * Colors: Deep navy (#brand-navy) + warm teal-blue (#brand-teal) + amber CTA (#brand-amber)
 * Fonts: Oswald (display) + Nunito (body)
 * Layout: Sticky nav → Hero → Contact bar → Packages → Testimonials → Services grid → About → CTA → Footer
 */

import { useState, useEffect, useRef } from "react";
import { Phone, Mail, MapPin, Star, ChevronRight, Check, X, Menu, ArrowRight, Facebook, Instagram, Youtube } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import ExpandableHeroButton from "@/components/ui/ExpandableHeroButton";

// ── Image CDN URLs ──────────────────────────────────────────────────────────
const HERO_IMG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663508921019/HwnvQhasufawSQTD.png";
const HERO_VIDEO = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663508921019/eGWBsqZFFYNsBZFe.mp4";
const INTERIOR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/interior-painting-Q8qUoAhCQmh97th6bViFJf.webp";
const EXTERIOR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/exterior-painting-gAXNuN64aGiRjkQSj8hU8T.webp";
const CABINET_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/cabinet-painting-DoYcEcUfpbVeFG5LfWzDQd.webp";

// ── Data ────────────────────────────────────────────────────────────────────
const SERVICES = [
  { title: "Exterior Painting", desc: "Transform your home's curb appeal with a flawless exterior paint job.", img: EXTERIOR_IMG },
  { title: "Interior Painting", desc: "Fresh, clean interior paint that breathes new life into every room.", img: INTERIOR_IMG },
  { title: "Cabinet Painting", desc: "Revive your kitchen or bathroom cabinets with a smooth, durable finish.", img: CABINET_IMG },
  { title: "Deck & Fence Staining", desc: "Protect and beautify your outdoor wood surfaces with premium stains.", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/qAuZccZxJSzT_f5b3633a.jpg" },
  { title: "Commercial Painting", desc: "Professional painting services for offices, retail, and commercial spaces.", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/S6QL1mtxCTBk_c95c3398.jpg" },
  { title: "Drywall Repair", desc: "Seamless drywall patching and repair before every paint job.", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/BrA21LuRCxxG_13fa913a.jpg" },
];

const PACKAGES = [
  {
    label: "FINE FINISH",
    headline: "Standard Package",
    sub: "SOLID VALUE & QUALITY",
    cta: "Request Standard Package Quote",
    desc: "Affordable, professional painting for a clean, lasting look.",
    features: ["Standard high-quality paint", "Minor surface prep (patching, light sanding)", "2-coat coverage", "Full cleanup included"],
    missing: [],
    highlight: false,
  },
  {
    label: "ELITE COAT",
    headline: "Premium Package",
    sub: "THE SMART UPGRADE",
    cta: "Request Premium Package Quote",
    desc: "Upgrade to a flawless, durable finish with expert prep work.",
    features: ["Everything in Standard", "High-quality, long-lasting paint", "Advanced surface prep (cracks, sanding, minor drywall)", "2-coat coverage for durability", "Trim & minor accent work included"],
    missing: [],
    highlight: true,
  },
  {
    label: "SIGNATURE FINISH",
    headline: "Platinum Package",
    sub: "ULTIMATE WORRY-FREE EXPERIENCE",
    cta: "Request Platinum Package Quote",
    desc: "The ultimate hassle-free painting experience with top-tier results.",
    features: ["Everything in Premium", "Full prep: sanding, caulking, priming", "Top-of-the-line paint with extended durability", "Custom accents, textures & decorative finishes", "Follow-up touch-up included"],
    missing: [],
    highlight: false,
  },
];

const TESTIMONIALS = [
  { name: "Michelle Rasmussen", date: "October 2025", rating: 5, text: "Clint and his boys did a great job! They showed up on the actual scheduled date, their preparation work was outstanding, and they went above and beyond to find the right products for the various surfaces we needed painted. They were clean, efficient and pleasant to be around. Clint even reframed and installed a new exterior door for us. We would highly recommend their services and hope to have them return in the future." },
  { name: "Fred Roberts", date: "June 2025", rating: 5, text: "Painted all of the inside of my home. Clint was extremely easy to work with. No problem with adjusting or adding on to original bid. Put on two coats and the job is truly excellent. Had to move a lot of heavy furniture and it was put back in the exact location it was in. This is definitely a case of you pay for what you get. Would highly recommend if you want a very professional job done by someone that is meticulous and very personable and easy to do business with." },
  { name: "Krista Klein", date: "May 2025", rating: 5, text: "I have worked with Fine Line on a few jobs. One was a 1892 house that we restored. It had terrible flaking exterior paint and a lot of challenges. Clint did an excellent job with the old wood exterior. He is easy to work with, listens to what the customer wants and makes helpful suggestions for ways to achieve. He also painted the interior which was all new surfaces. I also had him paint interior of a different old house where windows were replaced and new wood trim needed to somewhat match the old walls with a natural unpainted finish. Again he did an excellent job — beautiful work. They are perhaps not the cheapest solution but if you want a real professional with professional results, I highly recommend Fine Line Quality Painting." },
  { name: "Sarah Bilbao", date: "April 2025", rating: 5, text: "I hired Clint to repaint the main living areas of my home shortly after moving to the Cache Valley. Clint was very thorough in his initial bid, asking many questions about my preferences and giving great insight and suggestions. On the job he was super considerate of my home and always very orderly and tidy. He came everyday until my job was done. I always felt like my project was top on his priority list. He has an eye for detail and my paint is gorgeous! He is professional, knowledgeable and has many years of experience. I have hired several painters over the years and none have come close to the exceptional quality I received from Fine Line." },
  { name: "Brock Jensen", date: "April 2025", rating: 5, text: "Great quality. He cares more about the quality of the job than most people I've seen." },
  { name: "Becky Sorensen", date: "April 2026", rating: 5, text: "Clint has remodeled my bathrooms, painted my kitchen, dining room, living room and hallway. He is very picky and makes sure everything is perfectly finished. He also build a loft in our shed with tote storage! We have loved everything he has done for us." },
  { name: "Linda Hansen", date: "April 2026", rating: 5, text: "Clint Jensen finished the ceiling in our kitchen. He did a beautiful job. We are very pleased and would recommend him to anyone who needs painting and remodeling work done. He very friendly and pleasant and very meticulous. Ken and Linda Hansen." },
  { name: "Melissa Daseler", date: "May 2026", rating: 5, text: "Clint at fine line painting was easy to work with, professional, clean, and respectful to the property. Very pleased at the job that was done. Would definitely recommend." },
  { name: "Natalie Foster", date: "April 2026", rating: 5, text: "Perfection every time! I can't ever find a flaw and he is super efficient." },
  { name: "Cheryl Gregory", date: "April 2026", rating: 5, text: "Clint was great to work with. He had great suggestions and the knowledge to make our remodeling easier. Always happy to work with him." },
  { name: "Richard Rawlinson", date: "June 2026", rating: 5, text: "Clint is an exceptional craftsman. We have had him do a number of substantial projects for us. On one project, which was a bathroom remodel, he completed the entire project while we were out of town. He is detail oriented, with great communication skills. We trust Clint when we are home or away for his attention to detail, a fair price and his honesty. If you use Clint you can be assured the project will be done right, done very well and done on time. We have used Clint for finish work, painting, bathroom remodel and stair and floor replacement and repair. We are always satisfied!! If I could I would give Clint 10 stars ⭐" },
  { name: "Arlene Butler", date: "April 2026", rating: 5, text: "Left a 5-star photo review — no written comment." },
];

// ── Animated section wrapper ─────────────────────────────────────────────────
function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

// ── Star rating ──────────────────────────────────────────────────────────────
function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} className={i < count ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
      ))}
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [selectedReview, setSelectedReview] = useState<null | typeof TESTIMONIALS[0]>(null);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const reviewsContainerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const scrollPosRef = useRef(0);
  const pausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    
    // Disable parallax on mobile for smooth performance
    if (isMobile) return;
    
    let animationFrameId: number | null = null;
    let lastScrollY = 0;
    let lastParallaxOffset = 0;

    const onScroll = () => {
      lastScrollY = window.scrollY;
      
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(() => {
          setScrolled(lastScrollY > 20);
          const newOffset = lastScrollY * 0.5;
          if (Math.abs(newOffset - lastParallaxOffset) > 1) {
            setParallaxOffset(newOffset);
            lastParallaxOffset = newOffset;
          }
          animationFrameId = null;
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  // Keep pausedRef in sync with state
  useEffect(() => {
    pausedRef.current = carouselPaused;
  }, [carouselPaused]);

  // Keep modalOpenRef in sync with selectedReview state
  useEffect(() => {
    modalOpenRef.current = !!selectedReview;
  }, [selectedReview]);

  // Drag-to-scroll logic
  useEffect(() => {
    const container = reviewsContainerRef.current;
    if (!container) return;

    const startDrag = (clientX: number) => {
      isDraggingRef.current = true;
      dragStartXRef.current = clientX;
      dragStartScrollRef.current = scrollPosRef.current;
      pausedRef.current = true;
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };

    const onDrag = (clientX: number) => {
      if (!isDraggingRef.current) return;
      const delta = dragStartXRef.current - clientX;
      let newPos = dragStartScrollRef.current + delta;
      // Keep within bounds for seamless loop
      const halfWidth = container.scrollWidth / 2;
      if (newPos < 0) newPos += halfWidth;
      if (newPos >= halfWidth) newPos -= halfWidth;
      scrollPosRef.current = newPos;
      container.scrollLeft = newPos;
    };

    const endDrag = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      // Wait 1 second then resume (use ref to avoid stale closure)
      resumeTimerRef.current = setTimeout(() => {
        if (!modalOpenRef.current) pausedRef.current = false;
      }, 1000);
    };

    // Mouse events
    const onMouseDown = (e: MouseEvent) => { startDrag(e.clientX); };
    const onMouseMove = (e: MouseEvent) => { if (isDraggingRef.current) { e.preventDefault(); onDrag(e.clientX); } };
    const onMouseUp = () => endDrag();
    const onMouseLeave = () => { if (isDraggingRef.current) endDrag(); };

    // Touch events
    const onTouchStart = (e: TouchEvent) => { startDrag(e.touches[0].clientX); };
    const onTouchMove = (e: TouchEvent) => { if (isDraggingRef.current) onDrag(e.touches[0].clientX); };
    const onTouchEnd = () => endDrag();

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('mouseleave', onMouseLeave);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd);

    return () => {
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('mouseleave', onMouseLeave);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Smooth continuous auto-scroll carousel using requestAnimationFrame
  useEffect(() => {
    const container = reviewsContainerRef.current;
    if (!container) return;

    const speed = 0.6; // pixels per frame (~36px/sec at 60fps)

    const step = () => {
      if (!pausedRef.current) {
        scrollPosRef.current += speed;
        // Infinite loop: when we've scrolled past the first half (original set), jump back seamlessly
        const halfWidth = container.scrollWidth / 2;
        if (scrollPosRef.current >= halfWidth) {
          scrollPosRef.current -= halfWidth;
        }
        container.scrollLeft = scrollPosRef.current;
      }
      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);
    return () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-body">      {/* ── STICKY NAV ───────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/40 backdrop-blur-md border-b border-white/20 shadow-lg mx-4 md:mx-6 mt-4 rounded-full md:rounded-full">
        <div className="flex items-center justify-between h-20 md:h-24 px-4 md:px-6">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/CompanylogoFitted-Picsart-BackgroundRemover_d324a1be.png" alt="Fine Line Quality Painting" className="h-24 md:h-28" style={{ imageRendering: 'crisp-edges' }} />
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-24 text-base font-semibold font-body text-brand-navy">
            <button onClick={() => scrollTo("services")} className="hover:text-brand-teal transition-colors">Services</button>
            <button onClick={() => scrollTo("packages")} className="hover:text-brand-teal transition-colors">Packages</button>
            <button onClick={() => scrollTo("reviews")} className="hover:text-brand-teal transition-colors">Reviews</button>
            <button onClick={() => scrollTo("about")} className="hover:text-brand-teal transition-colors">About</button>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a href="tel:+12088526553" className="btn-amber text-base hidden sm:inline-flex">
              <Phone size={15} />
              Call Us
            </a>
            <button className="md:hidden text-brand-navy p-0 hover:text-brand-teal transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              <Menu size={24} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="fixed md:hidden top-24 left-4 right-4 bg-white/95 backdrop-blur-md border border-white/30 px-4 py-4 flex flex-col gap-3 shadow-2xl rounded-2xl z-50">
            {["services", "packages", "reviews", "about"].map((id) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-left font-semibold text-brand-navy capitalize py-2 border-b border-gray-100 hover:text-brand-teal transition-colors">
                {id}
              </button>
            ))}
            <a href="tel:+12088526553" className="btn-amber text-sm mt-2 justify-center">
              <Phone size={15} /> Call Us
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      {/* Mobile: min-h so it fills the screen; Desktop: 16:9 aspect ratio */}
      <section
        className="relative w-full flex items-center overflow-hidden"
        style={{
          minHeight: 'min(56.25vw, 100svh - 4rem)',
          paddingTop: '4rem',
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${HERO_IMG})`,
              backgroundSize: 'cover',
              // On mobile, shift focus to the left (interior space) since bucket is off-screen right
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
              transform: `translateY(${parallaxOffset}px)`,
              willChange: 'transform',
            }}
          />
          {/* Strong left-side gradient for text contrast — stronger on mobile */}
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.04_240/0.75)] via-[oklch(0.15_0.04_240/0.55)] to-[oklch(0.15_0.04_240/0.15)] md:from-[oklch(0.15_0.04_240/0.65)] md:via-[oklch(0.15_0.04_240/0.45)] md:to-transparent" />
        </div>
        <div className="relative container py-12 md:py-24 lg:py-32">
          <div className="max-w-2xl">
            <FadeInUp>
              <p className="section-label text-white/80 mb-3">Locally Owned & Operated</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-7xl text-white uppercase leading-none mb-4 md:mb-6">
                Your Local<br />
                <span style={{ color: "var(--brand-amber)" }}>Painting</span><br />
                Experts
              </h1>
              <p className="text-white/90 text-base md:text-xl font-body font-light mb-6 md:mb-8 max-w-lg leading-relaxed">
                Professional residential and commercial painting services based in Preston, Idaho. Interior and exterior painting with flawless results, delivered on time, every time—backed by our satisfaction guarantee.
              </p>
              <ExpandableHeroButton />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ── CONTACT BAR ────────────────────────────────────────────────── */}
      <section id="contact" className="relative z-10 -mt-1">
        <div className="container">
          <div className="bg-white rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 overflow-hidden border border-gray-100">
            <a href="tel:+12088526553" className="flex flex-col items-center gap-2 py-8 px-6 hover:bg-brand-light transition-colors group">
              <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center group-hover:bg-white transition-colors">
                <Phone size={22} className="text-brand-teal" />
              </div>
              <span className="font-display font-semibold text-brand-navy text-sm uppercase tracking-wide">Phone Number</span>
              <span className="font-body font-bold text-brand-navy text-lg">(208) 852-6553</span>
            </a>
<a href="mailto:clint@finelinequalitypainting.com" className="flex flex-col items-center gap-2 py-8 px-6 hover:bg-brand-light transition-colors group">
              <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center group-hover:bg-white transition-colors">
                <Mail size={32} className="text-brand-teal" />
              </div>
              <span className="font-display font-semibold text-brand-navy text-sm uppercase tracking-wide">Email</span>
              <span className="font-body font-bold text-brand-navy text-lg">clint@finelinequalitypainting.com</span>
            </a>
            <button onClick={() => scrollTo('service-area-map')} className="flex flex-col items-center gap-2 py-8 px-6 hover:bg-brand-light transition-colors group cursor-pointer bg-white border-0">
              <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center group-hover:bg-white transition-colors">
                <MapPin size={22} className="text-brand-teal" />
              </div>
              <span className="font-display font-semibold text-brand-navy text-sm uppercase tracking-wide">Service Area</span>
              <span className="font-body font-bold text-brand-navy text-lg">Cache Valley & Surrounding Areas</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ──────────────────────────────────────────────── */}
      <section id="services" className="py-20 bg-brand-light">
        <div className="container">
          <FadeInUp className="text-center mb-12">
            <p className="section-label mb-2">Services</p>
            <h2 className="section-heading text-4xl md:text-5xl">Services We Provide</h2>
          </FadeInUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc, i) => (
              <FadeInUp key={svc.title} delay={i * 80}>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] group cursor-pointer shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                  <img src={svc.img} alt={svc.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.22_0.05_240/0.85)] via-[oklch(0.22_0.05_240/0.3)] to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h3 className="font-display font-bold text-white text-xl uppercase mb-1">{svc.title}</h3>
                    <p className="font-body text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{svc.desc}</p>
                  </div>
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight size={16} className="text-white" />
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES ───────────────────────────────────────────────────── */}
      <section id="packages" className="py-20 bg-brand-light">
        <div className="container">
          <FadeInUp className="text-center mb-12">
            <p className="section-label mb-2">Save More</p>
            <h2 className="section-heading text-4xl md:text-5xl">Our Painting Packages</h2>
            <p className="font-body text-gray-500 mt-4 max-w-xl mx-auto">Choose the package that fits your project. All packages include premium paint and professional prep work.</p>
          </FadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGES.map((pkg, i) => (
              <FadeInUp key={pkg.label} delay={i * 100}>
                <div className={`rounded-2xl p-8 flex flex-col gap-5 h-full border transition-all hover:-translate-y-1 hover:shadow-xl ${pkg.highlight ? "bg-brand-navy text-white border-brand-navy shadow-lg scale-[1.02]" : "bg-white border-gray-100 shadow-md"}`}>
                  <div>
                    <p className={`font-display font-semibold text-sm uppercase tracking-widest mb-1 ${pkg.highlight ? "text-brand-amber" : "text-brand-teal"}`}>{pkg.label}</p>
                    <p className={`font-display font-bold text-3xl ${pkg.highlight ? "text-white" : "text-brand-navy"}`}>{pkg.headline}</p>
                    <p className={`font-display text-sm font-semibold uppercase tracking-wide mt-1 ${pkg.highlight ? "text-white/70" : "text-gray-400"}`}>{pkg.sub}</p>
                    {pkg.desc && <p className={`font-body text-sm mt-3 ${pkg.highlight ? "text-white/80" : "text-gray-500"}`}>{pkg.desc}</p>}
                  </div>
                  <ul className="flex flex-col gap-3 flex-1">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 font-body text-sm">
                        <Check size={16} className={pkg.highlight ? "text-brand-amber shrink-0" : "text-brand-teal shrink-0"} />
                        <span className={pkg.highlight ? "text-white/90" : "text-gray-600"}>{f}</span>
                      </li>
                    ))}
                    {pkg.missing.map((f) => (
                      <li key={f} className="flex items-center gap-3 font-body text-sm">
                        <X size={16} className="text-red-400 shrink-0" />
                        <span className={pkg.highlight ? "text-white/50 line-through" : "text-gray-400 line-through"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => scrollTo("request-form")} className={`${pkg.highlight ? "btn-amber" : "btn-teal"} justify-center text-sm w-full`}>
                    {pkg.cta || "Get Your Quote"}
                  </button>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOOGLE REVIEWS SECTION ─────────────────────────────────────── */}
      <section id="reviews" className="py-20 bg-white">
        <div className="container">
          <FadeInUp className="text-center mb-12">
            <p className="section-label text-brand-teal mb-2">See What Your</p>
            <h2 className="font-display font-bold text-5xl md:text-6xl text-brand-navy uppercase tracking-tight mb-8">Neighbors Are Saying</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} className="fill-brand-amber text-brand-amber" />
                  ))}
                </div>
                <p className="font-body font-semibold text-brand-navy text-lg">5.0 rating on Google</p>
              </div>
              <a href="https://maps.app.goo.gl/rQF9ViNbfqwiy26E9" target="_blank" rel="noopener noreferrer" className="bg-brand-navy hover:bg-brand-navy/90 text-white font-semibold py-3 px-8 rounded-full inline-flex items-center gap-2 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Leave us a review
              </a>
            </div>
          </FadeInUp>
          {/* Infinite smooth-scroll carousel — pauses on click, cards open modal */}
          <div
            ref={reviewsContainerRef}
            className="overflow-x-hidden mt-12 -mx-4"
            style={{ cursor: isDraggingRef.current ? 'grabbing' : 'grab' }}
          >
            <div className="flex gap-6 pb-4" style={{ width: 'max-content' }}>
              {/* Render cards twice for seamless infinite loop */}
              {[...TESTIMONIALS, ...TESTIMONIALS].map((review, i) => (
                <div
                  key={i}
                  onClick={(e) => {
                    // Only open modal if mouse didn't move much (real click, not drag)
                    const moved = Math.abs(dragStartXRef.current - (e.clientX || 0));
                    if (moved > 5) return;
                    setSelectedReview(review);
                    setCarouselPaused(true);
                  }}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100 flex flex-col h-64 cursor-pointer hover:scale-[1.02] active:scale-[0.99]"
                  style={{ userSelect: 'none' }}
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} size={16} className="fill-brand-amber text-brand-amber" />
                    ))}
                  </div>
                  <p className="font-body text-gray-600 text-sm leading-relaxed mb-4 flex-1 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical' as const }}>"{review.text}"</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="font-display font-semibold text-brand-navy text-sm">{review.name}</p>
                      <p className="font-body text-gray-400 text-xs">{review.date}</p>
                    </div>
                    <span className="text-brand-teal text-xs font-semibold">Read more →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Review modal */}
          {selectedReview && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}
              onClick={() => { setSelectedReview(null); setCarouselPaused(false); }}
            >
              <div
                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative"
                onClick={e => e.stopPropagation()}
              >
                <button
                  onClick={() => { setSelectedReview(null); setCarouselPaused(false); }}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
                  aria-label="Close"
                >
                  <X size={22} />
                </button>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(selectedReview.rating)].map((_, j) => (
                    <Star key={j} size={20} className="fill-brand-amber text-brand-amber" />
                  ))}
                </div>
                <p className="font-body text-gray-700 text-base leading-relaxed mb-6">"{selectedReview.text}"</p>
                <div>
                  <p className="font-display font-bold text-brand-navy">{selectedReview.name}</p>
                  <p className="font-body text-gray-400 text-sm">{selectedReview.date} · Google Review</p>
                </div>
              </div>
            </div>
          )}

          <style>{`
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
        </div>
      </section>

      {/* ── 4 STEP PROCESS ─────────────────────────────────────────────── */}
      <section id="process" className="py-20 bg-brand-navy text-white">
        <div className="container">
          <FadeInUp className="text-center mb-16">
            <p className="section-label mb-2 text-brand-teal">Our Process</p>
            <h2 className="section-heading text-4xl md:text-5xl text-white">Our 4-Step Painting Process</h2>
            <p className="font-body text-white/70 mt-4 max-w-xl mx-auto">We follow a proven, meticulous process to deliver flawless results every time.</p>
          </FadeInUp>

          {/* Steps Container */}
          <div className="relative">
            {/* Progress Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-brand-teal via-brand-amber to-brand-teal" />

            {/* Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
              {[
                {
                  num: "01",
                  title: "Prep",
                  desc: "We thoroughly prepare surfaces by cleaning, sanding, and protecting furniture and fixtures. Proper prep is the foundation of a flawless finish.",
                },
                {
                  num: "02",
                  title: "Prime",
                  desc: "We apply high-quality primer to ensure excellent paint adhesion and coverage. This step guarantees a smooth, long-lasting finish.",
                },
                {
                  num: "03",
                  title: "Paint",
                  desc: "Our expert painters apply premium paint with precision, using professional techniques for even coverage and a flawless appearance.",
                },
                {
                  num: "04",
                  title: "Inspect",
                  desc: "We perform a detailed quality inspection to ensure every surface meets our high standards before we consider the job complete.",
                },
              ].map((step, i) => (
                <FadeInUp key={step.num} delay={i * 100}>
                  <div className="relative md:pt-24">
                    {/* Step Number Circle */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="w-20 h-20 rounded-full bg-brand-teal flex items-center justify-center relative z-10">
                        <span className="font-display font-bold text-3xl text-brand-navy">{step.num}</span>
                      </div>
                    </div>
                    {/* Step Content */}
                    <div className="text-center">
                      <h3 className="font-display font-bold text-2xl text-brand-teal mb-3 uppercase">{step.title}</h3>
                      <p className="font-body text-white/80 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <FadeInUp delay={400}>
            <div className="flex justify-center mt-12">
              <a href="#request-form" onClick={(e) => { e.preventDefault(); scrollTo("request-form"); }} className="btn-amber text-base">Get Your Free Quote</a>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ── ABOUT / WHY CHOOSE US ───────────────────────────────────────── */}
      <section id="about" className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeInUp>
              <p className="section-label mb-3">About Us</p>
              <h2 className="section-heading text-4xl md:text-5xl mb-6">
                Bringing Color &amp;<br />
                <span className="text-brand-teal">Craftsmanship</span><br />
                to Your Home
              </h2>
              <p className="font-body text-gray-600 leading-relaxed mb-6">
                As a locally owned and operated painting company, we take pride in every brushstroke. Our team of skilled professionals treats every project — big or small — with the same level of care and attention to detail.
              </p>
              <p className="font-body text-gray-600 leading-relaxed mb-8">
                We use only premium paints from trusted brands like Benjamin Moore, Sherwin-Williams, and PPG. Every project includes thorough prep work, clean lines, and a final walkthrough to ensure your complete satisfaction.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { stat: "500+", label: "Homes Painted" },
                  { stat: "20+", label: "Years Experience" },
                  { stat: "5.0★", label: "Google Rating" },
                  { stat: "100%", label: "Satisfaction Guarantee" },
                ].map((item) => (
                  <div key={item.label} className="bg-brand-light rounded-xl p-4 text-center">
                    <p className="font-display font-bold text-3xl text-brand-navy">{item.stat}</p>
                    <p className="font-body text-sm text-gray-500 mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </FadeInUp>
            <FadeInUp delay={150}>
              <div className="space-y-5">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/owners_cropped_0b938c26.png" alt="Fine Line Quality Painting Owners" className="w-full h-auto object-cover" />
                </div>
                <div className="bg-brand-light rounded-2xl p-5">
                  <p className="font-display font-bold text-base text-brand-navy uppercase tracking-wide mb-2">Meet the Owners</p>
                  <p className="font-body text-sm text-gray-600 leading-relaxed"><span className="font-semibold text-brand-navy">Clint and Katie Jensen</span> bring over 20 years of hands-on experience in the painting industry. Committed to delivering quality craftsmanship and exceptional customer service on every project, they ensure your satisfaction is always the priority.</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-brand-navy uppercase mb-3">What Sets Fine Line Apart?</h3>
                  <div className="space-y-2">
                    {[
                      { title: "Licensed & Insured", desc: "Fully licensed, bonded, and insured for your peace of mind." },
                      { title: "Premium Materials", desc: "Top-rated paints and primers for lasting results." },
                      { title: "Meticulous Prep Work", desc: "Proper preparation is key to a lasting paint job." },
                      { title: "Satisfaction Guarantee", desc: "Not satisfied? We'll make it right. No questions asked." },
                      { title: "Transparent Pricing", desc: "Free estimates with no hidden fees." },
                    ].map((item, i) => (
                      <div key={item.title} className="flex gap-2 p-2 rounded-lg hover:bg-brand-light transition-colors">
                        <div className="w-5 h-5 rounded-full bg-brand-teal flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={10} className="text-white" />
                        </div>
                        <div>
                          <p className="font-display font-semibold text-brand-navy text-xs uppercase tracking-wide">{item.title}</p>
                          <p className="font-body text-xs text-gray-500 leading-tight">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ───────────────────────────────────────────── */}
      <section className="py-20 bg-brand-navy">
        <div className="container text-center">
          <FadeInUp>
            <p className="section-label text-brand-amber mb-3">Limited Availability</p>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white uppercase mb-4">
              Book Your Free Estimate Today!
            </h2>
            <p className="font-body text-white/70 text-lg max-w-xl mx-auto mb-8">
              Spring and summer spots are filling fast. Call us now or request a quote online — we'll be in touch as soon as possible.
            </p>
            <div className="flex justify-center">
              <a href="tel:+12088526553" className="btn-amber text-base px-8 py-4">
                <Phone size={18} /> Call Now
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>
 {/* ── SERVICE AREA MAP SECTION ───────────────────────────────────── */}
      <section id="service-area-map" className="py-20 bg-brand-light">
        <div className="container">
          <FadeInUp className="text-center mb-12">
            <p className="section-label mb-2">Service Coverage</p>
            <h2 className="section-heading text-4xl md:text-5xl">Serving Northern Utah & Idaho</h2>
            <p className="font-body text-gray-500 mt-4 max-w-xl mx-auto">Based in Preston, Idaho, Fine Line Quality Painting provides professional painting services throughout a 75-mile service radius. We proudly serve Preston, Logan, Brigham City, Bear Lake, Pocatello, Montpelier, and surrounding communities with the same commitment to excellence and attention to detail.</p>
          </FadeInUp>
          <FadeInUp>
            <div className="rounded-2xl overflow-hidden shadow-lg w-full max-w-4xl h-[400px] md:h-[500px] mx-auto bg-white border border-gray-200">
              <ServiceAreaMap />
            </div>
          </FadeInUp>

        </div>
      </section>

      {/* ── CONTACT FORM SECTION ───────────────────────────────────────── */}
      <section id="contact-form" className="py-20 bg-white">
        <div className="container">
          <FadeInUp className="text-center mb-12">
            <p className="section-label mb-2">Get Your Free Estimate</p>
            <h2 className="section-heading text-4xl md:text-5xl">Tell Us About Your Project</h2>
            <p className="font-body text-gray-500 mt-4 max-w-xl mx-auto">Fill out the form below and upload any photos or documents. We'll review your project details and reach out to you shortly.</p>
          </FadeInUp>
          <div className="max-w-2xl mx-auto bg-brand-light rounded-2xl p-8 md:p-12 shadow-lg">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="bg-[oklch(0.17_0.04_240)] text-white py-14">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663508921019/dbiUaJVB8QHehKpaZhYPfv/CompanylogoFitted_7e0c6795.png" alt="Fine Line Quality Painting" className="h-10" />
              </div>
              <p className="font-body text-sm text-white/60 leading-relaxed mb-5">
                Fine Line Quality Painting — Your trusted local painting experts. Quality results, every time.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: <Instagram size={18} />, href: "#" },
                  { icon: <Facebook size={18} />, href: "https://www.facebook.com/profile.php?id=61575120666448" },
                  { icon: <Youtube size={18} />, href: "#" },
                ].map((s, i) => (
                  <a key={i} href={s.href} className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-teal flex items-center justify-center transition-colors">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">Company</h4>
              <ul className="space-y-2">                {["About Us", "Services", "Reviews", "Contact"].map((item) => (
                  <li key={item}><a href="#" className="font-body text-sm text-white/70 hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">Services</h4>
              <ul className="space-y-2">
                {["Exterior Painting", "Interior Painting", "Cabinet Painting", "Deck & Fence Staining", "Commercial Painting"].map((item) => (
                  <li key={item}><a href="#" className="font-body text-sm text-white/70 hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Areas */}
            <div>
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">Areas Served</h4>
              <ul className="space-y-2">
                {["Logan, UT", "Preston, ID", "Brigham City, UT", "Bear Lake Area", "Pocatello, ID", "Montpelier, ID"].map((item) => (
                  <li key={item}><a href="#" className="font-body text-sm text-white/70 hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="font-body text-sm text-white/40">© 2026 Fine Line Quality Painting. All rights reserved.</p>
            <div className="flex gap-5">
              {["Terms of Service", "Privacy Policy"].map((item) => (
                <a key={item} href="#" className="font-body text-xs text-white/40 hover:text-white/70 transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
