// Iconos de interfaz: línea a 24px, trazo 1,75px (stroke-icon), extremos redondeados, color ink.
// Dibujados con las reglas del manual (sin librería externa). Acompañan siempre a un texto.
const paths = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
  sparkle: <><path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4" /><path d="m12 8.5 1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2z" /></>,
  hammer: <><path d="m14 6 4 4-8.5 8.5a2.1 2.1 0 0 1-3-3z" /><path d="m12 4 3-1.5 5 5L18.5 10" /></>,
  users: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3 20c.4-3.3 2.9-5.2 6-5.2s5.6 1.9 6 5.2" /><path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.9c2 .6 3.2 2.2 3.5 5.1" /></>,
  chat: <><path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z" /><path d="M8.5 10.7h7" /></>,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name]}
    </svg>
  );
}
