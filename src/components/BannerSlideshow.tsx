import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import b1 from "@/assets/banner-sindico-1.jpg.asset.json";
import b2 from "@/assets/banner-sindico-2.jpg.asset.json";

// Para adicionar banners (1x1), inclua novos itens nesta lista.
const banners = [
  { src: b1.url, alt: "Banner Curso Síndico Profissional" },
  { src: b2.url, alt: "Banner Curso Síndico Profissional com Prof. Sérgio Craveiro" },
];

export function BannerSlideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const n = banners.length;

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing || n < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % n), 5000);
    return () => clearInterval(id);
  }, [playing, n]);

  const go = (i: number) => { setPlaying(false); setIndex((i + n) % n); };

  return (
    <section aria-label="Banners do curso" className="relative z-10 mb-10 aspect-square w-full max-w-[460px] overflow-hidden rounded-3xl border-4 border-primary-foreground bg-secondary shadow-2xl">
      {banners.map((b, i) => (
        <img key={b.src} src={b.src} alt={b.alt} width={1179} height={1179}
          fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`} />
      ))}
      {n > 1 && (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
          <button type="button" aria-label="Banner anterior" onClick={() => go(index - 1)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary/80 text-secondary-foreground"><ChevronLeft className="h-4 w-4" /></button>
          {banners.map((b, i) => (
            <button key={b.src} type="button" aria-label={`Ir para banner ${i + 1}`} onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-accent" : "w-2.5 bg-primary-foreground/80"}`} />
          ))}
          <button type="button" aria-label="Próximo banner" onClick={() => go(index + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary/80 text-secondary-foreground"><ChevronRight className="h-4 w-4" /></button>
          <button type="button" aria-label={playing ? "Pausar banners" : "Reproduzir banners"} onClick={() => setPlaying((p) => !p)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary/80 text-secondary-foreground">
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      )}
    </section>
  );
}
