import { useEffect, useRef } from "react";
import { Scissors, Calendar } from "lucide-react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    const elements = heroRef.current?.querySelectorAll(".scroll-reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden"
      id="home"
    >
      {/* Background geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#D4AF37]/10 transform rotate-45 blur-xl" />
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-[#D4AF37]/5 transform rotate-12 blur-2xl" />
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-[#FFD700]/20 blur-lg" />
      </div>

      {/* Luxury accent */}
      <div className="absolute left-0 top-0 h-full w-2 luxury-accent hidden lg:block" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text Content */}
          <div ref={textRef} className="relative z-10 order-2 lg:order-1">
            {/* Subtitle */}
            <div className="scroll-reveal mb-6">
              <span className="inline-flex items-center gap-3 accent-badge-gold text-sm tracking-wider">
                <Scissors className="w-4 h-4" />
                EXPERIENCE THE FINEST TRADITION
              </span>
            </div>

            {/* Main Heading */}
            <div
              className="scroll-reveal mb-8"
              style={{ transitionDelay: "0.1s" }}
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none mb-2">
                <span className="block text-foreground">GENTLEMAN'S</span>
                <span className="block shimmer-text">BLADE</span>
              </h1>
              <div className="line-separator max-w-md" />
            </div>

            {/* Tagline */}
            <div
              className="scroll-reveal mb-10"
              style={{ transitionDelay: "0.2s" }}
            >
              <p className="font-body text-lg text-muted-foreground max-w-md leading-relaxed">
                Where classic American craftsmanship meets modern style. Step
                into tradition and leave with confidence.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className="scroll-reveal flex flex-wrap gap-4"
              style={{ transitionDelay: "0.3s" }}
            >
              <button className="glass-btn flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                BOOK APPOINTMENT
              </button>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary/50 text-primary font-semibold tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-xl backdrop-blur-sm"
              >
                VIEW SERVICES
              </a>
            </div>

            {/* Stats */}
            <div
              className="scroll-reveal mt-16 grid grid-cols-3 gap-8 max-w-md"
              style={{ transitionDelay: "0.4s" }}
            >
              <div className="text-center">
                <div className="font-display text-4xl text-primary">15+</div>
                <div className="font-body text-xs tracking-wider text-muted-foreground uppercase mt-1">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl text-primary">5K+</div>
                <div className="font-body text-xs tracking-wider text-muted-foreground uppercase mt-1">
                  Happy Clients
                </div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl text-primary">4.9</div>
                <div className="font-body text-xs tracking-wider text-muted-foreground uppercase mt-1">
                  Rating Score
                </div>
              </div>
            </div>
          </div>

          {/* Right: Image Cluster */}
          <div ref={imagesRef} className="relative order-1 lg:order-2">
            <div
              className="scroll-reveal relative"
              style={{ transitionDelay: "0.2s" }}
            >
              {/* Main Image */}
              <div className="relative z-10 img-zoom">
                <div className="glass-card overflow-hidden">
                  <img
                    src="/hero1.jpg"
                    alt="Barber at work"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
              </div>

              {/* Secondary Image - Offset */}
              <div className="absolute -bottom-8 -left-8 lg:-bottom-12 lg:-left-12 w-2/3 z-20 img-zoom">
                <div className="glass-card shadow-2xl overflow-hidden">
                  <img
                    src="/hero2.jpg"
                    alt="Traditional barbershop"
                    className="w-full h-[200px] lg:h-[280px] object-cover"
                  />
                </div>
              </div>

              {/* Decorative badge */}
              <div className="absolute -top-4 -right-4 lg:-top-8 lg:-right-8 z-30">
                <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-primary to-yellow-500 flex items-center justify-center text-primary-foreground font-display text-center p-4 shadow-2xl glow-effect">
                  <div>
                    <div className="text-2xl lg:text-3xl font-bold">EST.</div>
                    <div className="text-lg lg:text-xl font-bold">2009</div>
                  </div>
                </div>
              </div>

              {/* Geometric accent */}
              <div className="absolute -bottom-4 right-1/4 w-20 h-20 bg-primary/20 transform rotate-12 z-0 blur-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-yellow-500 to-primary opacity-50" />
    </section>
  );
};

export default Hero;
