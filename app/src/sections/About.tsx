import { useEffect, useRef } from "react";
import { Award, Clock, Sparkles, Heart } from "lucide-react";

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    const elements = sectionRef.current?.querySelectorAll(".scroll-reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: Award, title: "Award Winning", desc: "Recognized excellence" },
    { icon: Clock, title: "Since 2009", desc: "15 years of tradition" },
    { icon: Sparkles, title: "Premium Products", desc: "Only the finest" },
    { icon: Heart, title: "Satisfaction", desc: "Guaranteed service" },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 overflow-hidden"
      id="about"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, #C95D5D 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="order-2 lg:order-1">
            {/* Section label */}
            <div className="scroll-reveal mb-6">
              <span className="accent-badge-gold text-sm tracking-wider">
                OUR STORY
              </span>
            </div>

            {/* Heading */}
            <div
              className="scroll-reveal mb-8"
              style={{ transitionDelay: "0.1s" }}
            >
              <h2 className="font-display text-4xl lg:text-6xl text-foreground leading-tight mb-4">
                A CUT ABOVE
                <br />
                THE REST
              </h2>
              <div className="line-separator max-w-sm" />
            </div>

            {/* Description */}
            <div
              className="scroll-reveal space-y-6 mb-10"
              style={{ transitionDelay: "0.2s" }}
            >
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Since 2009, Gentleman's Blade has been the cornerstone of
                classic American barbering. We believe that a great haircut is
                more than just a service—it's an experience that builds
                confidence and community.
              </p>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Our master barbers combine time-honored techniques with modern
                sensibilities, ensuring every client leaves looking and feeling
                their absolute best.
              </p>
            </div>

            {/* Features Grid */}
            <div
              className="scroll-reveal grid grid-cols-2 gap-6"
              style={{ transitionDelay: "0.3s" }}
            >
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group flex items-start gap-4 p-4 glass-card hover:border-primary/40 transition-all duration-300 glow-effect"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <feature.icon className="w-6 h-6 text-primary transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className="order-1 lg:order-2">
            <div
              className="scroll-reveal relative"
              style={{ transitionDelay: "0.2s" }}
            >
              {/* Main premium block */}
              <div className="modern-block premium-card">
                <div className="text-center mb-8">
                  <div className="font-display text-6xl lg:text-8xl text-primary mb-2">
                    15
                  </div>
                  <div className="font-display-alt text-lg text-foreground tracking-widest">
                    YEARS OF EXCELLENCE
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="font-body text-foreground">
                      Classic Cuts
                    </span>
                    <span className="font-display text-primary">✓</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="font-body text-foreground">
                      Straight Razor Shaves
                    </span>
                    <span className="font-display text-primary">✓</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="font-body text-foreground">
                      Beard Trimming
                    </span>
                    <span className="font-display text-primary">✓</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="font-body text-foreground">
                      Hot Towel Treatments
                    </span>
                    <span className="font-display text-primary">✓</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-primary/30">
                  <p className="font-body text-sm text-muted-foreground text-center italic">
                    "Where every cut tells a story"
                  </p>
                </div>
              </div>

              {/* Floating accent */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 transform -rotate-6 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
