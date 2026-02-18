import React from 'react';
import { Section, SectionHeader } from '../SiteLayout';
import { Zap, Users, Shield, Award } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Fiber optic internet with speeds up to 1Gbps for seamless browsing and gaming.',
  },
  {
    icon: Users,
    title: 'Community Hub',
    description: 'A welcoming space where tech enthusiasts, gamers, and professionals connect.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Enterprise-grade security and privacy protection for all your online activities.',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Top-tier equipment, comfortable seating, and exceptional customer service.',
  },
];

export function AboutSection() {
  return (
    <Section id="about" className="bg-accent/30">
      <SectionHeader
        title="About Cyber Cafe"
        subtitle="More than just an internet cafe - we're your digital destination for work, gaming, and connection."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="p-3 rounded-lg bg-primary/10 mb-4">
                <Icon size={28} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-16 max-w-3xl mx-auto text-center">
        <p className="text-lg text-muted-foreground leading-relaxed">
          Since our opening, Cyber Cafe has been the go-to destination for anyone seeking reliable internet access, 
          powerful computing resources, and a vibrant community atmosphere. Whether you're a student working on projects, 
          a gamer looking for the ultimate setup, or a professional needing a productive workspace, we've got you covered.
        </p>
      </div>
    </Section>
  );
}
