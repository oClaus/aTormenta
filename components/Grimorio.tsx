"use client";

/**
 * Grimório — peças visuais e de comportamento compartilhadas pelas páginas
 * de catálogo (Classes, Raças e as próximas). O visual mora nas classes
 * `rpg-*` do globals.css; aqui ficam os componentes que as montam.
 */

import Link from "next/link";
import { useState, useEffect, useRef, type ReactNode, type RefObject, type MouseEvent as ReactMouseEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";

export const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-rgb))]";

export const READING_TEXT = "text-[1.0625rem] sm:text-lg leading-[1.7] text-left";

/* ------------------------------------------------------------------ */
/* Ornamentos e glifos                                                 */
/* ------------------------------------------------------------------ */

export function CornerOrnament({ className = "", tone = "accent" }: { className?: string; tone?: "accent" | "gilt" }) {
  const color = tone === "gilt" ? "rgb(var(--gilt-rgb))" : "rgb(var(--accent-rgb))";
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true" className={className}>
      <path d="M3 29V12C3 6.48 7.48 2 13 2H29" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3 21c5 0 8 3 8 8" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.55" />
      <circle cx="3" cy="2" r="4" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
      <circle cx="3" cy="2" r="2.2" fill={color} />
    </svg>
  );
}

export function Corners({ className = "", tone = "gilt" }: { className?: string; tone?: "accent" | "gilt" }) {
  return (
    <>
      <CornerOrnament tone={tone} className={`absolute -top-px -left-px z-10 ${className}`} />
      <CornerOrnament tone={tone} className={`absolute -top-px -right-px z-10 rotate-90 ${className}`} />
      <CornerOrnament tone={tone} className={`absolute -bottom-px -right-px z-10 rotate-180 ${className}`} />
      <CornerOrnament tone={tone} className={`absolute -bottom-px -left-px z-10 -rotate-90 ${className}`} />
    </>
  );
}

export function SearchGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M19 19l-4.5-4.5" />
    </svg>
  );
}

export function PageGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M15 3v4h4" />
      <path d="M8.5 11h7M8.5 14h7M8.5 17h4" />
    </svg>
  );
}

/* Livro aberto com marcador: botão "Ler regras" */
export function OpenBookGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 6.5C10 5 7.2 4.5 3.5 5v13c3.7-.5 6.5 0 8.5 1.5 2-1.5 4.8-2 8.5-1.5V5c-3.7-.5-6.5 0-8.5 1.5z" />
      <path d="M12 6.5v13" />
      <path d="M16 4.6v5l1.2-1 1.2 1V4.8" />
    </svg>
  );
}

/* Título de seção com floreio dourado, como num livro de regras */
export function SectionTitle({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h3 id={id} className={`font-display font-bold tracking-wide flex items-center gap-3 text-heading ${className}`}>
      <span className="text-[10px] text-[rgb(var(--gilt-rgb))] shrink-0" aria-hidden="true">◆</span>
      <span>{children}</span>
      <span className="h-px flex-1 min-w-6 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/55 to-transparent" aria-hidden="true" />
    </h3>
  );
}

/* Transforma as quebras de linha do texto em parágrafos com respiro (texto idêntico) */
export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/\n+/).map((t) => t.trim()).filter(Boolean);
  return (
    <div className="space-y-4">
      {parts.map((part, i) => (
        <p key={i} className={className}>{part}</p>
      ))}
    </div>
  );
}

/* Texto com marcação leve vinda dos dados (texto preservado, só a forma muda):
   linhas em branco separam parágrafos; "- " vira lista; "> " vira citação;
   ***x***, **x** e *x* viram negrito/itálico. Aceita "\n" real ou escrito. */
function renderInline(text: string, key: string): ReactNode[] {
  return text.split(/(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*\n]+\*)/g).map((part, i) => {
    if (part.startsWith("***") && part.endsWith("***") && part.length > 6)
      return <strong key={`${key}-${i}`} className="font-semibold italic text-amber-950">{part.slice(3, -3)}</strong>;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
      return <strong key={`${key}-${i}`} className="font-semibold text-amber-950">{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2)
      return <em key={`${key}-${i}`} className="font-semibold text-amber-950">{part.slice(1, -1)}</em>;
    return part;
  });
}

export function RichText({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split(/\r?\n|\\n/).map((l) => l.trim());
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flushList = () => {
    if (list.length === 0) return;
    const items = list;
    list = [];
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className={`flex items-start gap-2.5 ${className}`}>
            <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.55em] shrink-0" aria-hidden="true">◆</span>
            <span>{renderInline(item, `li-${blocks.length}-${i}`)}</span>
          </li>
        ))}
      </ul>
    );
  };
  lines.forEach((line, i) => {
    if (!line) {
      flushList();
      return;
    }
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flushList();
    if (line.startsWith("> ")) {
      blocks.push(
        <blockquote key={`q-${i}`} className={`border-l-2 border-[rgb(var(--gilt-rgb))]/60 pl-4 italic text-amber-950/80 ${className}`}>
          {renderInline(line.slice(2), `q-${i}`)}
        </blockquote>
      );
      return;
    }
    blocks.push(<p key={`p-${i}`} className={className}>{renderInline(line, `p-${i}`)}</p>);
  });
  flushList();
  return <div className="space-y-3">{blocks}</div>;
}

export function EndFlourish() {
  return (
    <div className="flex items-center justify-center gap-4 opacity-70 pb-2" aria-hidden="true">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[rgb(var(--gilt-rgb))]/70" />
      <span className="text-[rgb(var(--gilt-rgb))] text-xl">❖</span>
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[rgb(var(--gilt-rgb))]/70" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página: título, barra de busca, contagem                            */
/* ------------------------------------------------------------------ */

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-8 w-full flex flex-col items-start">
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-heading mb-3 drop-shadow-sm tracking-wider">
        {children}
      </h1>
      <div className="w-32 h-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))] to-transparent rounded-full" />
    </div>
  );
}

export function CatalogToolbar({
  searchId,
  searchLabel,
  searchTerm,
  onSearch,
  origins,
  originFilter,
  onOrigin,
  onOpenRules,
  placeholder = "Buscar por nome ou origem...",
}: {
  placeholder?: string;
  searchId: string;
  searchLabel: string;
  searchTerm: string;
  onSearch: (value: string) => void;
  origins: string[];
  originFilter: string;
  onOrigin: (value: string) => void;
  onOpenRules: () => void;
}) {
  return (
    <div className="mb-8 flex flex-col md:flex-row gap-3 w-full">
      <div className="relative flex-1">
        <label htmlFor={searchId} className="sr-only">{searchLabel}</label>
        <input
          id={searchId}
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
        />
        <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
      </div>
      <div className="flex gap-3">
        <label htmlFor={`${searchId}-origem`} className="sr-only">Filtrar por origem</label>
        <select
          id={`${searchId}-origem`}
          value={originFilter}
          onChange={(e) => onOrigin(e.target.value)}
          className="flex-1 md:flex-none md:min-w-52 font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer"
        >
          <option value="todos">Todas as origens</option>
          {origins.map((origin) => (
            <option key={origin} value={origin}>{origin}</option>
          ))}
        </select>
        <button type="button" onClick={onOpenRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
          <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
          Ler regras
        </button>
      </div>
    </div>
  );
}

export function ResultsHeading({ children }: { children: ReactNode }) {
  return (
    <>
      <h2 className="font-display text-xl sm:text-2xl font-bold text-heading mb-2 tracking-wide">{children}</h2>
      <div className="h-px w-full bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/50 via-[rgb(var(--gilt-rgb))]/15 to-transparent mb-4 sm:mb-6" />
    </>
  );
}

export function EmptyResults({ children }: { children: ReactNode }) {
  return (
    <div className="text-center py-16 sm:py-20 border-2 border-dashed border-[rgb(var(--gilt-rgb))]/30 rounded bg-[rgb(var(--bg-card-rgb))]/50 flex flex-col items-center justify-center">
      <PageGlyph className="text-amber-950/40 mb-4" />
      <p className="font-display text-amber-950/70 text-lg italic tracking-wide">{children}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carta do catálogo: losango, retrato em arco, estandarte, rodapé     */
/* ------------------------------------------------------------------ */

export function RpgCard({
  name,
  image,
  fallback,
  onOpen,
  children,
}: {
  name: string;
  image?: string;
  fallback?: ReactNode;
  onOpen: () => void;
  children?: ReactNode;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Abrir ${name}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group relative mt-7 cursor-pointer rounded-sm ${FOCUS}`}
    >
      <div className="rpg-frame card-grain relative h-full rounded-sm bg-[rgb(var(--bg-card-rgb))] p-2 sm:p-3 flex flex-col transition-all duration-300 sm:group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_34px_rgba(var(--accent-rgb),0.25)]">
        <Corners className="opacity-70 group-hover:opacity-100 transition-opacity" />

        <div className="crest z-20">
          <span>{name.charAt(0)}</span>
        </div>

        {/* Retrato numa janela em arco */}
        <div className="rpg-arch relative h-40 sm:h-56 lg:h-64 bg-[rgb(var(--portrait-rgb))] overflow-hidden flex items-center justify-center">
          {image ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              className="w-full h-full object-contain px-2 pt-5 pb-3 group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
            />
          ) : (
            fallback
          )}
        </div>

        {/* Estandarte com o nome */}
        <div className="relative z-10 -mt-4 px-0.5">
          <h3 className="rpg-ribbon font-display text-center">
            <span className="text-[13px] sm:text-base font-bold leading-tight tracking-wide">{name}</span>
          </h3>
        </div>

        {children}
      </div>
    </div>
  );
}

export function OriginSeal({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 mb-1 text-center">
      <span className="hex-badge font-display inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-[rgb(var(--bg-inset-rgb))] text-[9px] sm:text-[11px] leading-tight font-bold uppercase tracking-wider sm:tracking-widest text-amber-950/75 border border-[rgb(var(--gilt-rgb))]/40 group-hover:text-amber-950 transition-colors">
        {children}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Modais                                                              */
/* ------------------------------------------------------------------ */

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Fechar"
      className={`shrink-0 text-amber-950/70 hover:text-amber-950 transition-colors bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/50 rounded-full w-10 h-10 flex items-center justify-center text-2xl pb-1 ${FOCUS}`}
    >
      ×
    </button>
  );
}

/* Moldura de modal: tela cheia no celular, centralizado no desktop.
   Trava a rolagem da página e fecha com Esc enquanto estiver aberto. */
export function ModalShell({
  labelledBy,
  onClose,
  wide = false,
  header,
  bodyRef,
  children,
}: {
  labelledBy: string;
  onClose: () => void;
  wide?: boolean;
  header: ReactNode;
  bodyRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  /* Portal no <body>: o modal nunca fica preso no empilhamento do <main>
     (era isso que deixava o rodapé cobrir o painel em algumas páginas). */
  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 bg-[rgb(var(--void-rgb))]/80 backdrop-blur-sm flex items-stretch md:items-center justify-center z-50 md:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`rpg-frame relative flex flex-col w-full h-[100dvh] md:h-auto md:max-h-[92vh] ${wide ? "md:max-w-5xl" : "md:max-w-3xl"} bg-[rgb(var(--bg-inset-rgb))] md:rounded-md overflow-hidden`}
      >
        <Corners className="hidden md:block z-30" />
        <div className="shrink-0 relative z-20 bg-[rgb(var(--bg-card-rgb))] border-b border-[rgb(var(--gilt-rgb))]/35">
          {header}
        </div>
        <div ref={bodyRef} className="relative flex-1 overflow-y-auto overscroll-contain custom-scrollbar font-serif text-amber-950/85">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* Cabeçalho de modal de item: nome com degradê, origem dourada e fechar */
export function ModalTitle({
  id,
  name,
  origin,
  onClose,
  shareable = true,
}: {
  id: string;
  name: string;
  origin: string;
  onClose: () => void;
  shareable?: boolean;
}) {
  return (
    <div className="flex items-start gap-2 sm:gap-3 px-4 pt-4 pb-2 md:px-8 md:pt-6">
      <div className="min-w-0 flex-1">
        <h2
          id={id}
          className="font-display text-xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-700 via-red-800 to-amber-950 tracking-wider uppercase leading-tight"
        >
          {name}
        </h2>
        <p className="font-display mt-0.5 text-[11px] sm:text-sm font-semibold uppercase tracking-[0.18em] text-[rgb(var(--gilt-rgb))]">
          {origin}
        </p>
      </div>
      {shareable && <ShareButton title={name} />}
      <CloseButton onClick={onClose} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Link direto para um item: /classes?classe=arcanista                 */
/* ------------------------------------------------------------------ */

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/* Abre o item que vier no link e mantém o endereço em dia enquanto o
   modal está aberto, para o jogador poder copiar e mandar para alguém. */
export function useItemLink<T extends { name: string }>(
  param: string,
  items: T[],
  selected: T | null,
  setSelected: (item: T | null) => void,
  onOpenFromLink?: (item: T) => void
) {
  const ready = useRef(false);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get(param);
    if (value) {
      const found = items.find((item) => slugify(item.name) === value);
      if (found) {
        onOpenFromLink?.(found);
        setSelected(found);
      }
    }
    ready.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const url = new URL(window.location.href);
    if (selected) url.searchParams.set(param, slugify(selected.name));
    else url.searchParams.delete(param);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, [param, selected]);
}

function LinkGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </svg>
  );
}

/* Copia o endereço atual (que já aponta para o item aberto) */
export function ShareButton({ title }: { title: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        setState("copied");
      } else if (navigator.share) {
        await navigator.share({ title, url });
        setState("idle");
        return;
      } else {
        throw new Error("sem área de transferência");
      }
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2200);
  };

  const label = state === "copied" ? "Link copiado" : state === "failed" ? "Não foi possível copiar" : "Copiar link";

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={share}
        aria-label={label}
        title={label}
        className={`text-amber-950/70 hover:text-amber-950 transition-colors bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/50 rounded-full w-10 h-10 flex items-center justify-center ${FOCUS}`}
      >
        {state === "copied" ? <span className="text-[rgb(var(--gilt-rgb))] text-lg" aria-hidden="true">✓</span> : <LinkGlyph />}
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-sm border border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--bg-card-rgb))] px-2.5 py-1 font-display text-xs font-bold text-amber-950 shadow-lg transition-opacity ${
          state === "idle" ? "opacity-0" : "opacity-100"
        }`}
      >
        {state === "idle" ? "" : label}
      </span>
    </div>
  );
}

/* Faixa de abas que rolam até as seções (não trocam de página) */
export function SectionTabs<T extends string>({
  items,
  current,
  onSelect,
  idPrefix,
  stripRef,
  label,
  className = "",
}: {
  items: { id: T; label: string; short?: string }[];
  current: string;
  onSelect: (id: T) => void;
  idPrefix: string;
  stripRef: RefObject<HTMLDivElement | null>;
  label: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <div ref={stripRef} className="flex gap-1 overflow-x-auto px-2 md:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const active = item.id === current;
          return (
            <button
              key={item.id}
              id={`${idPrefix}${item.id}`}
              type="button"
              aria-current={active ? "location" : undefined}
              onClick={() => onSelect(item.id)}
              className={`font-display shrink-0 whitespace-nowrap px-2.5 sm:px-3 py-3 text-sm font-semibold tracking-wide border-b-2 transition-colors ${FOCUS} ${
                active
                  ? "border-[rgb(var(--gilt-rgb))] text-amber-950"
                  : "border-transparent text-amber-950/55 hover:text-amber-950"
              }`}
            >
              {item.short ? (
                <>
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </>
              ) : (
                item.label
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* Rolagem por âncoras dentro de um modal, com a seção visível destacada */
export function useScrollSpy(bodyRef: RefObject<HTMLDivElement | null>, ids: string[], prefix: string, active: boolean) {
  const [current, setCurrent] = useState(ids[0] ?? "");
  const pausedUntil = useRef(0);
  const target = useRef(0);
  const key = ids.join("|");

  useEffect(() => {
    const body = bodyRef.current;
    if (!active || !body || ids.length === 0) return;
    setCurrent(ids[0]);
    const onScroll = () => {
      if (Date.now() < pausedUntil.current) {
        if (Math.abs(body.scrollTop - target.current) > 4) return;
        pausedUntil.current = 0;
      }
      const top = body.getBoundingClientRect().top;
      let found = ids[0];
      for (const id of ids) {
        const el = document.getElementById(prefix + id);
        if (el && el.getBoundingClientRect().top - top <= 120) found = id;
      }
      if (body.scrollTop + body.clientHeight >= body.scrollHeight - 4) found = ids[ids.length - 1];
      setCurrent(found);
    };
    body.addEventListener("scroll", onScroll, { passive: true });
    return () => body.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, active]);

  const scrollToElement = (elementId: string, behavior?: ScrollBehavior) => {
    const body = bodyRef.current;
    const el = document.getElementById(elementId);
    if (!body || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 12;
    target.current = Math.max(0, Math.min(top, body.scrollHeight - body.clientHeight));
    pausedUntil.current = Date.now() + 2500;
    body.scrollTo({ top, behavior: behavior ?? (reduce ? "auto" : "smooth") });
  };

  const goTo = (id: string, behavior?: ScrollBehavior) => {
    setCurrent(id);
    scrollToElement(prefix + id, behavior);
  };

  return { current, goTo, scrollToElement };
}

/* Mantém o item ativo visível numa faixa com rolagem lateral (celular) */
export function useCenterInStrip(stripRef: RefObject<HTMLDivElement | null>, elementId: string) {
  useEffect(() => {
    const strip = stripRef.current;
    const el = document.getElementById(elementId);
    if (!strip || !el) return;
    const e = el.getBoundingClientRect();
    const s = strip.getBoundingClientRect();
    strip.scrollTo({ left: strip.scrollLeft + (e.left - s.left) - (strip.clientWidth - e.width) / 2 });
  }, [stripRef, elementId]);
}

/* ------------------------------------------------------------------ */
/* Regras: modal com sumário e link direto por capítulo (#id)          */
/* ------------------------------------------------------------------ */

export type RuleChapter = {
  id: string;
  chip: string;
  title: string;
  content: (go: (id: string) => void) => ReactNode;
};

export function useRulesModal(chapterIds: string[]) {
  const [open, setOpen] = useState(false);
  const [initialChapter, setInitialChapter] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && chapterIds.includes(hash)) {
      setInitialChapter(hash);
      setOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setHash = (id: string | null) => {
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", id ? `${base}#${id}` : base);
  };

  return {
    open,
    initialChapter,
    openRules: () => setOpen(true),
    closeRules: () => {
      setOpen(false);
      setInitialChapter(null);
      setHash(null);
    },
    onChapter: (id: string) => setHash(id),
  };
}

export function RulesModal({
  title,
  intro,
  chapters,
  initialChapter,
  onChapter,
  onClose,
}: {
  title: string;
  intro?: ReactNode;
  chapters: RuleChapter[];
  initialChapter: string | null;
  onChapter: (id: string) => void;
  onClose: () => void;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const ids = chapters.map((c) => c.id);
  const spy = useScrollSpy(bodyRef, ids, "", true);
  useCenterInStrip(stripRef, `cap-tab-${spy.current}`);

  useEffect(() => {
    if (!initialChapter) return;
    requestAnimationFrame(() => spy.goTo(initialChapter, "auto"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToChapter = (id: string) => {
    spy.goTo(id);
    onChapter(id);
  };

  return (
    <ModalShell
      labelledBy="regras-titulo"
      onClose={onClose}
      wide
      bodyRef={bodyRef}
      header={
        <>
          <div className="flex items-center gap-3 px-4 pt-4 pb-3 md:px-8 md:pt-6 md:pb-5">
            <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))] w-7 h-7 shrink-0" />
            <h2 id="regras-titulo" className="flex-1 font-display text-xl sm:text-3xl font-bold text-heading tracking-wide">
              {title}
            </h2>
            <CloseButton onClick={onClose} />
          </div>
          <SectionTabs
            items={chapters.map((c) => ({ id: c.id, label: c.chip }))}
            current={spy.current}
            onSelect={goToChapter}
            idPrefix="cap-tab-"
            stripRef={stripRef}
            label="Capítulos"
            className="lg:hidden"
          />
        </>
      }
    >
      <div className="px-4 py-7 sm:px-6 md:px-10 md:py-9 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <nav aria-label="Sumário" className="sticky top-0">
            <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2">Sumário</p>
            <ol>
              {chapters.map((chapter) => {
                const active = chapter.id === spy.current;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        goToChapter(chapter.id);
                      }}
                      className={`block py-1.5 pl-3 border-l-2 text-[0.95rem] leading-snug transition-colors ${FOCUS} ${
                        active
                          ? "border-[rgb(var(--gilt-rgb))] text-amber-950 font-semibold"
                          : "border-amber-900/15 text-amber-950/65 hover:text-amber-950"
                      }`}
                    >
                      {chapter.title}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <article className={`max-w-[68ch] text-amber-950/85 ${READING_TEXT}`}>
          {intro && <div className="mb-12 text-amber-950/90 italic">{intro}</div>}
          <div className="space-y-12">
            {chapters.map((chapter) => (
              <section key={chapter.id} id={chapter.id}>
                <SectionTitle className="text-xl sm:text-2xl mb-4">{chapter.title}</SectionTitle>
                <div className="space-y-5">{chapter.content(goToChapter)}</div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </ModalShell>
  );
}

/* Link dentro do texto das regras que leva a outro capítulo */
export const RULE_LINK =
  "underline decoration-dotted decoration-[rgb(var(--gilt-rgb))]/70 underline-offset-4 hover:text-amber-950 cursor-pointer " +
  FOCUS;

/* ------------------------------------------------------------------ */
/* Cabeçalho e rodapé do site                                          */
/* ------------------------------------------------------------------ */

export function SiteHeader({ current, themeToggle }: { current: string; themeToggle: ReactNode }) {
  return (
    <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
      <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
        <Link href="/" className="inline-block group">
          <span
            className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125"
            style={{ textShadow: "0 1px 2px rgba(var(--bg-rgb),0.1)" }}
          >
            a-Tormenta
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <nav aria-label="Navegação" className="font-display flex items-center gap-3 text-sm font-bold tracking-widest uppercase">
            <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
            <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
            <span className="text-heading" aria-current="page">{current}</span>
          </nav>
          {themeToggle}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-20 p-8 border-t-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--void-rgb))] text-center font-serif shadow-[0_-4px_20px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center">
      <span className="text-[rgb(var(--gilt-rgb))]/50 text-2xl mb-3">❖</span>
      <p className="font-display mb-2 text-white/60 text-sm md:text-base tracking-widest uppercase font-bold">
        Compêndio Tormenta RPG © 2025
      </p>
      <p className="text-white/40 text-xs md:text-sm tracking-wide">
        Tormenta 20 pertence a Jambo Editora. Todos os direitos são reservados a editora.
      </p>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Verbete expandido: clicar num item abre o modal com link próprio    */
/* ------------------------------------------------------------------ */

/* Estado do verbete aberto + link direto (?param=slug) + navegação pela lista visível.
   `all` é usado para resolver o link; `visible` define anterior/próximo. */
export function useEntryModal<T extends { name: string }>(
  param: string,
  all: T[],
  visible: T[],
  onOpenFromLink?: (item: T) => void
) {
  const [selected, setSelected] = useState<T | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  useItemLink(param, all, selected, setSelected, onOpenFromLink);

  const index = selected ? visible.indexOf(selected) : -1;
  const prev = index > 0 ? visible[index - 1] : null;
  const next = index >= 0 && index < visible.length - 1 ? visible[index + 1] : null;

  const open = (item: T) => {
    setSelected(item);
    bodyRef.current?.scrollTo({ top: 0 });
  };
  const close = () => setSelected(null);

  return { selected, open, close, prev, next, bodyRef };
}

/* Props para tornar uma linha/carta inteira clicável e acessível pelo teclado */
export function entryTrigger(onOpen: () => void, label: string) {
  return {
    role: "button" as const,
    tabIndex: 0,
    "aria-label": label,
    onClick: (e: ReactMouseEvent) => {
      // não abre o verbete quando o usuário está selecionando texto para copiar
      if (window.getSelection()?.toString()) return;
      if ((e.target as HTMLElement).closest("a,button,select,input")) return;
      onOpen();
    },
    onKeyDown: (e: ReactKeyboardEvent) => {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    },
  };
}

/* Modal padrão de verbete: título com "Copiar link", corpo livre, anterior/próximo e setas do teclado */
export function EntryModal<T extends { name: string }>({
  id,
  entry,
  origin,
  wide = false,
  children,
}: {
  id: string;
  entry: ReturnType<typeof useEntryModal<T>>;
  origin: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const { selected, close, prev, next, open, bodyRef } = entry;

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prev) open(prev);
      if (e.key === "ArrowRight" && next) open(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!selected) return null;

  return (
    <ModalShell
      labelledBy={id}
      onClose={close}
      wide={wide}
      bodyRef={bodyRef}
      header={<ModalTitle id={id} name={selected.name} origin={origin} onClose={close} />}
    >
      <div className="px-4 py-5 md:px-8 md:py-6 space-y-6">
        {children}

        {(prev || next) && (
          <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
            <div>
              {prev && (
                <button type="button" onClick={() => open(prev)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                  <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                  <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prev.name}</span>
                </button>
              )}
            </div>
            <div className="text-right">
              {next && (
                <button type="button" onClick={() => open(next)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                  <span className="block text-xs text-amber-950/55 tracking-wide">Próximo ›</span>
                  <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{next.name}</span>
                </button>
              )}
            </div>
          </div>
        )}

        <EndFlourish />
      </div>
    </ModalShell>
  );
}

/* Reaproveita o verbete do celular dentro do modal: sem moldura e sem repetir o nome (já está no título) */
export const ENTRY_IN_MODAL =
  "[&>article]:border-0 [&>article]:bg-transparent [&>article]:shadow-none [&>article]:p-0 [&>article]:rounded-none [&>article>header>h3]:hidden [&>article>svg]:hidden [&>article>header]:justify-start [&>article>header:empty]:hidden";