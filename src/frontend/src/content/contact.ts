export const contactInfo = {
  phone: '+1 (555) 123-4567',
  email: 'info@cybercafe.com',
  address: '123 Tech Street, Digital District, CA 94000',
};

export function getGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
