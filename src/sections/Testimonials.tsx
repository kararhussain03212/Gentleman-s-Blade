import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "James Miller",
    role: "Business Executive",
    image: "/client1.jpg",
    quote:
      "Best haircut I have had in years. The attention to detail and the atmosphere make this place special. A true gentleman experience.",
    rating: 5,
  },
  {
    id: 2,
    name: "David Lee",
    role: "Creative Director",
    image: "/client2.jpg",
    quote:
      "John is a true artist. He understands hair and takes the time to get it right. Worth every penny for the confidence boost.",
    rating: 5,
  },
  {
    id: 3,
    name: "Chris Evans",
    role: "Local Business Owner",
    image: "/client3.jpg",
    quote:
      "Been coming here for 5 years. The consistency and quality keep me coming back. My beard has never looked better.",
    rating: 5,
  },
];

const Testimonials = () => {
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-card"
      id="testimonials"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="scroll-reveal mb-6">
            <span className="inline-block accent-badge-gold text-sm tracking-wider">
              TESTIMONIALS
            </span>
          </div>
          <div className="scroll-reveal" style={{ transitionDelay: "0.1s" }}>
            <h2 className="font-display text-4xl lg:text-6xl text-foreground mb-4">
              VOICES OF STYLE
            </h2>
            <div className="line-separator mx-auto max-w-xs" />
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="scroll-reveal group"
              style={{ transitionDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className="relative p-8 glass-card hover:border-primary/40 transition-all duration-500 h-full flex flex-col">
                {/* Quote icon */}
                <div className="absolute -top-4 -left-2 w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-body text-muted-foreground leading-relaxed mb-8 flex-1">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className="w-14 h-14 glass-card overflow-hidden rounded-full p-0.5">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <div className="font-display text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                      {testimonial.name}
                    </div>
                    <div className="font-body text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div
          className="scroll-reveal mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          style={{ transitionDelay: "0.4s" }}
        >
          {[
            { value: "5,200+", label: "Happy Clients" },
            { value: "4.9", label: "Average Rating" },
            { value: "15", label: "Years Experience" },
            { value: "98%", label: "Return Rate" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-display text-4xl text-primary mb-2">
                {stat.value}
              </div>
              <div className="font-body text-sm text-muted-foreground tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
