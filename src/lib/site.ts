import siteData from '../data/site.json';

export const site = siteData;

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}`;

export function phoneHref(phone: string = site.phone): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : '/contact/#quote';
}

export function mailHref(email: string = site.email): string {
  return email.startsWith('[') ? '/contact/#quote' : `mailto:${email}`;
}

export function serviceHref(slug: string): string {
  return `/services/${slug}/`;
}

export function townHref(slug: string): string {
  return `/service-areas/${slug}/`;
}

export function postHref(slug: string): string {
  return `/blog/${slug}/`;
}

const fontStacks: Record<string, string> = {
  'Bricolage Grotesque': "'Bricolage Grotesque', 'Arial Narrow', Arial, sans-serif",
  'Instrument Sans': "'Instrument Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
};

export function fontStack(name: string): string {
  return fontStacks[name] ?? `'${name.replace(/'/g, '')}', ui-sans-serif, system-ui, sans-serif`;
}

const businessValues: Record<string, string> = {
  'Business Name': site.name,
  Trade: site.trade,
  City: site.address.city,
  State: site.address.state,
  Phone: site.phone,
  Email: site.email,
  Address: site.address.street,
};

export function fillBusinessPlaceholders(text: string): string {
  return text.replace(/\[(Business Name|Trade|City|State|Phone|Email|Address)\]/g, (match, key: string) => {
    return businessValues[key] ?? match;
  });
}
