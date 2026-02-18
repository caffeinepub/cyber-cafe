import React from 'react';
import { Section, SectionHeader } from '../SiteLayout';
import { contactInfo, getGoogleMapsUrl } from '../../../content/contact';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export function ContactSection() {
  return (
    <Section id="contact" className="bg-accent/30">
      <SectionHeader
        title="Get In Touch"
        subtitle="Visit us today or reach out with any questions. We're here to help!"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {/* Phone */}
        <a
          href={`tel:${contactInfo.phone}`}
          className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg group"
        >
          <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
            <Phone size={24} className="text-primary" />
          </div>
          <h3 className="font-semibold mb-2">Phone</h3>
          <p className="text-sm text-muted-foreground">{contactInfo.phone}</p>
        </a>

        {/* Email */}
        <a
          href={`mailto:${contactInfo.email}`}
          className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg group"
        >
          <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
            <Mail size={24} className="text-primary" />
          </div>
          <h3 className="font-semibold mb-2">Email</h3>
          <p className="text-sm text-muted-foreground">{contactInfo.email}</p>
        </a>

        {/* Address */}
        <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border">
          <div className="p-3 rounded-lg bg-primary/10 mb-4">
            <MapPin size={24} className="text-primary" />
          </div>
          <h3 className="font-semibold mb-2">Address</h3>
          <p className="text-sm text-muted-foreground mb-4">{contactInfo.address}</p>
          <a
            href={getGoogleMapsUrl(contactInfo.address)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            View on Google Maps
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      <div className="mt-12 text-center max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">Hours of Operation</h3>
        <p className="text-lg text-muted-foreground">
          Open 24 hours a day, 7 days a week
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          We're always here when you need us!
        </p>
      </div>
    </Section>
  );
}
