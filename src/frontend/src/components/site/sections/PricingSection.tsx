import React from 'react';
import { Section, SectionHeader } from '../SiteLayout';
import { pricing } from '../../../content/servicesPricing';
import { Check } from 'lucide-react';

export function PricingSection() {
  return (
    <Section id="pricing" className="bg-accent/30">
      <SectionHeader
        title="Transparent Pricing"
        subtitle="Affordable rates with no hidden fees. Pay only for what you use."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pricing.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
          >
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-primary">{item.price}</span>
                <span className="text-muted-foreground">{item.unit}</span>
              </div>
            </div>

            {item.features && (
              <ul className="space-y-2">
                {item.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Check size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-muted-foreground">
          Special packages and memberships available. Contact us for bulk rates and corporate plans.
        </p>
      </div>
    </Section>
  );
}
