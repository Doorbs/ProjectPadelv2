import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MapPin, Instagram, Mail, Calendar } from 'lucide-react';

// --- Tailwind Configuration & Styles ---
// In a real environment, these custom colors would be in tailwind.config.js
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;700&display=swap');

  :root {
    --color-oat: #F5F2EA;
    --color-matcha: #8A9A5B;
    --color-terracotta: #B06D53;
    --color-carbon: #1B1B1B;
    --color-sand: #E6DCCD;
  }

  body {
    background-color: var(--color-oat);
    color: var(--color-carbon);
    font-family: 'DM Sans', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;
  }

  .font-serif-italic {
    font-family: 'Playfair Display', serif;
    font-style: italic;
  }

  /* Custom Color Utilities */
  .bg-oat { background-color: var(--color-oat); }
  .bg-matcha { background-color: var(--color-matcha); }
  .bg-terracotta { background-color: var(--color-terracotta); }
  .bg-carbon { background-color: var(--color-carbon); }
  
  .text-oat { color: var(--color-oat); }
  .text-matcha { color: var(--color-matcha); }
  .text-terracotta { color: var(--color-terracotta); }
  .text-carbon { color: var(--color-carbon); }

  .border-terracotta { border-color: var(--color-terracotta); }

  /* Interactive Elements */
  .btn-hover-slide {
    transition: all 0.3s ease;
  }
  .btn-hover-slide:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

  /* Animations */
  .fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
    opacity: 0;
    transform: translateY(20px);
  }
  
  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .delay-100 { animation-delay: 0.1s; }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }

  /* Architectural Arch Utility (Section 4.1 of Guidelines) */
  .arch-top { border-radius: 200px 200px 0 0; }
  .arch-full { border-radius: 999px; }
`;

// --- Components ---

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#F5F2EA]/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo - High-Contrast Serif (Section 3.1) */}
        <a href="#" className={`text-2xl md:text-3xl font-bold tracking-tighter z-50 transition-colors ${isMenuOpen ? 'text-white' : 'text-carbon'}`}>
          <span className="font-serif-italic">Project</span> Padel
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {['Locations', 'Membership', 'The Sanctuary', 'Journal', 'Shop'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium uppercase tracking-widest hover:text-terracotta transition-colors text-carbon">
              {item}
            </a>
          ))}
          {/* CTA Button - Pill shaped (Arch motif) */}
          <button className="bg-carbon text-oat px-6 py-2 rounded-full text-xs uppercase tracking-widest hover:bg-terracotta transition-colors duration-300">
            Book a Court
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="md:hidden z-50 focus:outline-none"
        >
          {isMenuOpen ? <X size={32} className="text-oat" /> : <Menu size={32} className="text-carbon" />}
        </button>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-carbon z-40 flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-300">
            {['Locations', 'Membership', 'The Sanctuary', 'Journal', 'Shop'].map((item) => (
              <a key={item} href="#" className="text-3xl font-serif text-oat hover:text-matcha italic transition-colors">
                {item}
              </a>
            ))}
            <button className="mt-8 px-8 py-3 border border-oat text-oat rounded-full uppercase tracking-widest hover:bg-oat hover:text-carbon transition-colors">
              Player Portal
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background - Evoking 1980s Leisure / Clay Courts */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1530103862676-de3c9a59af38?q=80&w=2670&auto=format&fit=crop" 
          alt="Abstract Padel Aesthetic" 
          className="w-full h-full object-cover opacity-90"
        />
        {/* Tinting towards 'Oat' warmth */}
        <div className="absolute inset-0 bg-carbon/20 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <p className="text-oat uppercase tracking-[0.3em] text-xs md:text-sm mb-6 fade-in-up">
          Est. 2025 • The Sanctuary of Sport
        </p>
        <h1 className="text-6xl md:text-8xl lg:text-9xl text-oat font-serif mb-6 leading-[0.9] fade-in-up delay-100">
          <span className="italic block">Health</span> is Wealth
        </h1>
        <p className="text-oat/90 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 fade-in-up delay-200">
          The convergence of heritage and hyper-performance. A private members' club for the aspirational athlete.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center fade-in-up delay-300">
          <button className="bg-oat text-carbon px-10 py-4 rounded-full uppercase tracking-widest text-xs hover:bg-matcha hover:text-oat transition-all duration-500 font-bold">
            Join the Club
          </button>
          <button className="border border-oat text-oat px-10 py-4 rounded-full uppercase tracking-widest text-xs hover:bg-oat hover:text-carbon transition-all duration-500 font-bold">
            Explore Facilities
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-oat">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </div>
  );
};

// Marquee to highlight Core Values (Section 2.2)
const Marquee = () => {
  return (
    <div className="bg-matcha py-4 overflow-hidden whitespace-nowrap border-y border-carbon/10">
      <div className="inline-flex animate-[slide_30s_linear_infinite]">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-oat font-serif italic text-2xl mx-8">
            Longevity • Community • Restoration • Accessible Luxury • 
          </span>
        ))}
      </div>
      <style>{`
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

// Replicating Reserve Padel's 50/50 Split Layout
const SplitSection = ({ image, title, subtitle, content, reverse, cta }) => {
  return (
    <section className="flex flex-col md:flex-row min-h-[80vh]">
      <div className={`w-full md:w-1/2 relative h-[60vh] md:h-auto ${reverse ? 'md:order-2' : ''}`}>
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className={`w-full md:w-1/2 bg-oat flex flex-col justify-center p-12 md:p-24 ${reverse ? 'md:order-1' : ''}`}>
        <span className="text-terracotta uppercase tracking-widest text-xs font-bold mb-4 block">
          {subtitle}
        </span>
        <h2 className="text-5xl md:text-6xl font-serif text-carbon mb-8 leading-tight">
          {title}
        </h2>
        <p className="text-carbon/70 text-lg leading-relaxed mb-10 font-light">
          {content}
        </p>
        <div>
          <button className="group flex items-center gap-2 text-carbon uppercase tracking-widest text-xs font-bold border-b border-carbon pb-1 hover:text-terracotta hover:border-terracotta transition-colors">
            {cta}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const FeaturesGrid = () => {
  const features = [
    {
      title: "The Supercourt",
      desc: "Mondo Supercourt XN in signature Terracotta Clay. The surface of champions, designed for longevity.",
      img: "https://images.unsplash.com/photo-1626244247858-a92994e4785f?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "The Sanctuary",
      desc: "Contrast therapy zones, eucalyptus steam rooms, and a lounge designed for cognitive recovery.",
      img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Social & Matcha",
      desc: "Our lobby is a 'Third Place'. Organic matcha, curated playlists, and campfire seating for post-match connection.",
      img: "https://images.unsplash.com/photo-1598300056393-875845047b7e?q=80&w=2487&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-white border-t border-carbon/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-serif italic mb-4 text-carbon">Experience the Ritual</h3>
          <p className="text-carbon/60 max-w-xl mx-auto">
            From the curvature of our hallways to the tactile quality of our towels, every detail is engineered for well-being.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group cursor-pointer">
              {/* Arch Motif applied to images (Section 4.1) */}
              <div className="overflow-hidden rounded-t-[150px] aspect-[3/4] mb-6 relative shadow-lg">
                <div className="absolute inset-0 bg-carbon/0 group-hover:bg-carbon/10 transition-colors z-10" />
                <img 
                  src={feature.img} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="text-2xl font-serif mb-2 text-carbon">{feature.title}</h4>
              <p className="text-sm text-carbon/60 leading-relaxed font-light">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MembershipBanner = () => {
  return (
    <section className="py-24 bg-carbon text-oat relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-5xl md:text-7xl font-serif italic mb-8">Join the Movement</h2>
        <p className="max-w-2xl mx-auto text-oat/70 text-xl mb-12 font-light">
          Priority booking, exclusive events, and access to a global network of wellness enthusiasts. 
          Limited memberships available for the 2026 season.
        </p>
        <button className="bg-terracotta text-oat px-12 py-5 rounded-full uppercase tracking-widest text-xs hover:bg-oat hover:text-carbon transition-all duration-300 font-bold">
          Apply for Membership
        </button>
      </div>
      {/* Decorative Arch Line */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="w-full h-full">
           <path fill="#F5F2EA" fillOpacity="1" d="M0,224L1440,32L1440,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

const Locations = () => {
  const locations = [
    { city: "Miami", status: "Open Now", type: "Flagship" },
    { city: "New York", status: "Spring 2026", type: "Urban Club" },
    { city: "Los Angeles", status: "Fall 2026", type: "Sanctuary" },
  ];

  return (
    <section className="py-24 bg-oat px-6 border-b border-carbon/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
        <div>
          <span className="text-terracotta uppercase tracking-widest text-xs font-bold block mb-2">Our Footprint</span>
          <h3 className="text-4xl md:text-5xl font-serif text-carbon">Locations</h3>
        </div>
        <a href="#" className="hidden md:block text-xs uppercase tracking-widest border-b border-carbon pb-1 hover:text-terracotta hover:border-terracotta transition-colors mt-4 md:mt-0">
          View All Clubs
        </a>
      </div>

      <div className="max-w-7xl mx-auto">
        {locations.map((loc, idx) => (
          <div key={idx} className="group border-t border-carbon/10 py-10 flex flex-col md:flex-row justify-between items-center hover:bg-white/50 transition-colors px-4 cursor-pointer">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h4 className="text-3xl md:text-4xl font-serif text-carbon group-hover:italic transition-all">{loc.city}</h4>
              <span className="text-xs uppercase tracking-widest text-carbon/50 mt-1 block">{loc.type}</span>
            </div>
            <div className="flex items-center gap-6">
              <span className={`text-xs uppercase px-3 py-1 rounded-full border ${loc.status === 'Open Now' ? 'border-matcha text-matcha bg-matcha/10' : 'border-carbon/30 text-carbon/50'}`}>
                {loc.status}
              </span>
              <ArrowRight className="text-carbon opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
            </div>
          </div>
        ))}
        <div className="border-t border-carbon/10"></div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-oat text-carbon py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <a href="#" className="text-3xl font-bold tracking-tighter block mb-6">
            <span className="font-serif-italic">Project</span> Padel
          </a>
          <p className="max-w-sm text-carbon/60 mb-8 font-light">
            The sanctuary of sport. A modern wellness club designed for the aspirational class. 
            Est. 2025.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-carbon/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta hover:text-oat transition-colors cursor-pointer">
              <Instagram size={18} />
            </div>
            <div className="w-10 h-10 rounded-full border border-carbon/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta hover:text-oat transition-colors cursor-pointer">
              <Mail size={18} />
            </div>
          </div>
        </div>

        <div>
          <h5 className="font-serif text-lg mb-6">Explore</h5>
          <ul className="space-y-4 text-sm uppercase tracking-wider text-carbon/70">
            <li><a href="#" className="hover:text-terracotta transition-colors">Locations</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Membership</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Coaching</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Shop</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-serif text-lg mb-6">Legal</h5>
          <ul className="space-y-4 text-sm uppercase tracking-wider text-carbon/70">
            <li><a href="#" className="hover:text-terracotta transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Club Etiquette</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Careers</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-carbon/10">
        <p className="text-xs text-carbon/40 mb-4 md:mb-0">
          © 2026 Project Padel International. All rights reserved.
        </p>
        <p className="text-xs text-carbon/40 font-serif italic">
          "Leisure is a discipline."
        </p>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="min-h-screen">
      <style>{styles}</style>
      <Navigation />
      <Hero />
      <Marquee />
      
      {/* First Split: Intro / Paradigm Shift (Section 1.1) */}
      <SplitSection 
        image="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=2574&auto=format&fit=crop"
        title="The Cultural Paradigm Shift"
        subtitle="Our Philosophy"
        content="We believe the frenetic 'hustle culture' has ceded dominance to a new ethos centered on longevity and time affluence. Project Padel is a physical manifestation of this shift—valuing sustained well-being over momentary intensity."
        cta="Read Our Story"
      />

      {/* Second Split: The Sporty & Rich Aesthetic (Section 1.2) */}
      <SplitSection 
        reverse={true}
        image="https://images.unsplash.com/photo-1551773188-0801da12ddae?q=80&w=2574&auto=format&fit=crop"
        title="Nostalgic Chic. Modern Play."
        subtitle="Aesthetic"
        content="Inspired by the leisure culture of the 1980s and 1990s, our spaces reject hyper-modern neon for 'Bone', 'Linen', and 'Cream'. A backdrop that is soft on the eye and conducive to relaxation."
        cta="View Gallery"
      />

      <FeaturesGrid />
      <MembershipBanner />
      <Locations />
      <Footer />
    </div>
  );
};

export default App;
