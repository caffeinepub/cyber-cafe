import React from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/cyber-cafe-hero.dim_1920x1080.png"
          alt="Cyber Cafe Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-sm font-medium text-primary">Open 24/7</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Cyber Cafe
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
            Experience high-speed internet, cutting-edge gaming stations, and professional digital services 
            in a modern, comfortable environment. Your digital hub for work, play, and everything in between.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-glow transition-all hover:scale-105"
            >
              Visit Us Today
              <ArrowRight size={20} />
            </button>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/80 transition-all"
            >
              Explore Services
            </a>
          </div>

          {/* Quick Info */}
          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock size={18} className="text-primary" />
              <span>Open 24 Hours</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={18} className="text-primary" />
              <span>Downtown Location</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
