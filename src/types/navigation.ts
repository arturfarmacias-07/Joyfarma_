export type PageTab = 'inicio' | 'produtos' | 'sobre' | 'contactos';

export type LegalDocumentType = 'privacidade' | 'cookies' | null;

export interface NavItem {
  id: PageTab;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'sobre', label: 'Sobre Nós' },
  { id: 'contactos', label: 'Contactos' },
];

export const VALID_TABS: ReadonlySet<PageTab> = new Set([
  'inicio',
  'produtos',
  'sobre',
  'contactos',
]);

export function parseTabFromHash(hash: string): PageTab {
  const cleaned = hash.replace(/^#/, '').trim().toLowerCase() as PageTab;
  return VALID_TABS.has(cleaned) ? cleaned : 'inicio';
}
