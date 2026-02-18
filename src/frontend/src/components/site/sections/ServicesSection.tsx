import React from 'react';
import { Section, SectionHeader } from '../SiteLayout';
import { services } from '../../../content/servicesPricing';

export function ServicesSection() {
  return (
    <Section id="services">
      <SectionHeader
        title="Our Services"
        subtitle="Everything you need for work, play, and productivity in one place."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
