export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-left'
  | 'chevron-down'
  | 'check'
  | 'plus'
  | 'close'
  | 'menu'
  | 'phone'
  | 'pin'
  | 'mail'
  | 'clock'
  | 'wrench'
  | 'droplets'
  | 'flame'
  | 'zap'
  | 'home'
  | 'roller'
  | 'hammer'
  | 'shield'
  | 'message'
  | 'clipboard'
  | 'file-check'
  | 'badge-check'
  | 'spark'
  | 'alert'
  | 'calendar'
  | 'book-open';

export const serviceIcons: Record<string, IconName> = {
  'service-1': 'wrench',
  'service-2': 'droplets',
  'service-3': 'flame',
  'service-4': 'zap',
  'service-5': 'home',
  'service-6': 'roller',
  'service-7': 'hammer',
  'service-8': 'shield',
};

export const stepIcons: IconName[] = ['message', 'clipboard', 'file-check', 'hammer', 'badge-check'];

export function serviceIcon(slug: string): IconName {
  return serviceIcons[slug] ?? 'wrench';
}
