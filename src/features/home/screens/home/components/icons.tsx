import type { ReactNode } from "react";

/** Ícones de traço, todos decorativos: o texto ao lado diz o que são. */
function Icon({ children, strokeWidth = 1.75, className }: { children: ReactNode; strokeWidth?: number; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children}
    </svg>
  );
}

export const ArrowIcon = () => <Icon strokeWidth={2}><path d="M4 12h15M13 6l6 6-6 6" /></Icon>;
export const PlusIcon = () => <Icon strokeWidth={2}><path d="M12 5v14M5 12h14" /></Icon>;
export const CheckIcon = () => <Icon><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>;
export const DocumentIcon = () => <Icon><path d="M7 3.5h7l4 4v13H7zM14 3.5v4h4" /></Icon>;
export const PersonIcon = () => <Icon><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.6-4 3.4-6 7-6s6.4 2 7 6" /></Icon>;
export const CreditIcon = () => <Icon><rect x="3" y="6" width="18" height="12.5" rx="2.5" /><path d="M3 10.5h18M7 15h3" /></Icon>;
export const RetailIcon = () => <Icon><path d="M5.5 8h13l1 12h-15zM9 10.5V7a3 3 0 0 1 6 0v3.5" /></Icon>;
export const HealthIcon = () => <Icon><path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z" /></Icon>;
export const GamesIcon = () => <Icon><path d="M7.5 7.5h9A4.5 4.5 0 0 1 21 12v2.8a2.7 2.7 0 0 1-4.9 1.5L15 15H9l-1.1 1.3A2.7 2.7 0 0 1 3 14.8V12a4.5 4.5 0 0 1 4.5-4.5zM8.5 10v3M7 11.5h3M15.7 11.5h.1" /></Icon>;
export const LogisticsIcon = () => <Icon><path d="M3 6.5h11V17H3zM14 10h4l3 3.5V17h-7" /><circle cx="7.5" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></Icon>;
