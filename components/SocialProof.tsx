import Image from "next/image";
import { hero } from "@/content/landing";

/** Prueba social: avatares solapados, estrellas y una frase corta. Refuerza el dejar el email. */
export function SocialProof({ ring = "ring-paper" }: { ring?: string }) {
  const { proof } = hero;
  return (
    <div className="flex items-center gap-4">
      <div className="flex shrink-0 -space-x-2.5 sm:-space-x-3" aria-hidden>
        {proof.avatars.map((src) => (
          <Image key={src} src={src} width={192} height={192} alt="" sizes="40px" className={`h-8 w-8 rounded-full ring-[3px] ${ring} sm:h-10 sm:w-10`} />
        ))}
      </div>
      <div>
        <div className="flex gap-0.5" role="img" aria-label={`${proof.stars} de 5 estrellas`}>
          {Array.from({ length: proof.stars }).map((_, i) => (
            <svg key={i} aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="var(--spark)">
              <path d="M12 2.8l2.76 5.8 6.34.82-4.64 4.38 1.2 6.3L12 17.04l-5.66 3.06 1.2-6.3L2.9 9.42l6.34-.82z" stroke="var(--spark)" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ))}
        </div>
        <p className="m-0 mt-0.5 text-[15px] leading-[22px] text-ink-soft">
          {proof.lead} <span className="font-semibold text-ink">{proof.count}</span> {proof.text}
        </p>
      </div>
    </div>
  );
}
