import { todo } from "@/content/landing";
import { Illustration } from "./Illustration";
import { Reveal } from "./Reveal";

function Badge({ children }: { children: string }) {
  return <span className="inline-flex rounded-full bg-paper-deep px-[10px] py-[3px] text-[12px] leading-[16px] font-medium text-ink-soft">{children}</span>;
}

export function TodoEnUnSitio() {
  return (
    <section className="wrap py-12 pb-24 lg:py-32">
      <header className="flex flex-col items-center gap-3 text-center lg:gap-4">
        <Reveal><p className="eyebrow">{todo.eyebrow}</p></Reveal>
        <Reveal delay={80}>
          <h2 className="h2">{todo.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}</h2>
        </Reveal>
      </header>

      {/* Móvil: lista con filetes */}
      <ul className="mx-auto mt-10 flex list-none flex-col border-t border-line p-0 lg:hidden">
        {todo.items.map((it, i) => (
          <li key={it.title}>
            <Reveal delay={i * 60}>
              <div className="flex gap-4 border-b border-line py-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center">
                  <Illustration name={it.illustration} className="h-auto w-[62px] max-w-none" />
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex items-center gap-2"><h3 className="text-[20px] leading-6 tracking-[-0.01em]">{it.title}</h3>{it.badge && <Badge>{it.badge}</Badge>}</div>
                  <p className="text-[15px] leading-[22px] text-ink-muted">{it.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Escritorio: rejilla de 3 × 2 con filetes */}
      <ul className="m-0 mt-20 hidden list-none grid-cols-3 border-t border-line p-0 lg:grid">
        {todo.items.map((it, i) => {
          const col = i % 3;
          return (
            <li key={it.title} className={`border-b border-line ${col < 2 ? "border-r" : ""}`}>
              <Reveal delay={Math.floor(i / 3) * 60 + col * 60}>
                <div className={`flex min-h-[341px] flex-col gap-3 py-12 ${col === 0 ? "pr-10" : col === 1 ? "px-10" : "pl-10"}`}>
                  <div className="flex h-[120px] items-end"><Illustration name={it.illustration} /></div>
                  <div className="h-3" aria-hidden />
                  <div className="flex items-center gap-[10px]">
                    <h3 className="text-[22px] leading-7 tracking-[-0.01em]">{it.title}</h3>
                    {it.badge && <Badge>{it.badge}</Badge>}
                  </div>
                  <p className="text-[16px] leading-6 text-ink-muted">{it.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
