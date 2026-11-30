import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  BookOpen,
  Building2,
  Gavel,
  GraduationCap,
  Handshake,
  Instagram, // <-- Adicione esta linha
  MessageCircle,
  MonitorPlay,
  Printer,
  Users,
  Wrench,
  Clock,
} from "lucide-react";
import { BannerSlideshow } from "@/components/BannerSlideshow";
import { Navbar } from "@/components/Navbar";
import logoCompleta from "@/assets/logo-thyago-correia.png.asset.json";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const WHATS =
  "https://wa.me/5582991130106?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20Curso%20S%C3%ADndico%20Profissional";
const BIO = "https://bio.site/CURSOSINDICO";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Curso Síndico Profissional | Thyago Correia" },
      {
        name: "description",
        content:
          "Aprenda gestão condominial na prática: 100% online, reconhecido pelo MEC, com a metodologia do Prof. Sérgio Craveiro.",
      },
      { property: "og:title", content: "Curso Síndico Profissional | Thyago Correia" },
      { property: "og:description", content: "Gestão condominial na prática, 100% online e reconhecido pelo MEC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { icon: GraduationCap, label: "Turmas formadas", value: "+1.200" },
  { icon: Users, label: "Alunos cadastrados", value: "+36.000" },
  { icon: MonitorPlay, label: "Aulas atualizadas", value: "Online" },
  { icon: BadgeCheck, label: "Ensino prático", value: "100%" },
];
const topics = [
  {
    icon: Building2,
    t: "Administração",
    d: "Rotinas, orçamento, prestação de contas e gestão financeira do condomínio.",
  },
  { icon: Gavel, t: "Legislação", d: "Código Civil, convenção, regimento interno e responsabilidades do síndico." },
  { icon: Wrench, t: "Manutenção", d: "Planejamento preventivo, fornecedores e conservação do patrimônio." },
  { icon: Handshake, t: "Conflitos", d: "Mediação entre moradores, assembleias e comunicação eficiente." },
  {
    icon: BadgeCheck,
    t: "Posicionamento profissional",
    d: "Como se apresentar ao mercado e atuar como síndico profissional.",
  },
  { icon: Users, t: "Conquista de clientes", d: "Dicas práticas para fechar contratos com novos condomínios." },
];
const perks = [
  { icon: MonitorPlay, t: "100% on-line", d: "Estude de onde estiver, no seu ritmo." },
  { icon: Clock, t: "Vídeo aulas gravadas", d: "Aulas atualizadas para otimizar seu tempo." },
  { icon: Printer, t: "Material para impressão", d: "Apostilas didáticas para praticar." },
  { icon: BookOpen, t: "Metodologia pioneira", d: "Desenvolvida pelo Prof. Sérgio Craveiro." },
];

function Cta({ className = "" }: { className?: string }) {
  return (
    <a
      href={WHATS}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 font-display text-lg font-extrabold uppercase tracking-wide text-accent-foreground shadow-[var(--shadow-accent)] transition-transform hover:scale-105 ${className}`}
    >
      <MessageCircle className="h-5 w-5" /> Matricule-se
    </a>
  );
}

function Index() {
  return (
    <main className="overflow-x-hidden bg-background font-sans text-foreground">
      <Navbar />
      <section className="relative bg-animated-blue text-primary-foreground">
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 pt-14 md:grid-cols-2 md:pt-20">
          <div className="min-w-0 pb-14 md:pb-24">
            <span className="inline-block rounded-2xl bg-accent px-6 py-2 font-display text-2xl font-extrabold">
              CURSO
            </span>
            <h1 className="mt-4 font-display text-4xl font-black leading-[0.95] sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
              SÍNDICO
              <br />
              <span className="text-accent">PROFISSIONAL</span>
            </h1>
            <p className="mt-6 max-w-md text-lg">
              Aprenda <b>gestão condominial</b> na prática: administração, legislação, manutenção, conflitos e{" "}
              <b>posicionamento profissional</b>.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-2 sm:gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2 rounded-full border border-primary-foreground/60 px-3 py-2 sm:gap-3 sm:px-4"
                >
                  <s.icon className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6" />
                  <div className="min-w-0 leading-tight">
                    <div className="text-[10px] uppercase opacity-80">{s.label}</div>
                    <div className="font-display font-extrabold">{s.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Cta />
              <span className="text-sm opacity-90">
                Metodologia do <b>Prof. Sérgio Craveiro</b>
              </span>
            </div>
          </div>
          <div className="relative flex justify-center md:pb-10">
            <BannerSlideshow />
          </div>
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <h2 className="text-center font-display text-3xl font-black text-primary sm:text-4xl">Como funciona o curso</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <div key={p.t} className="rounded-3xl border-b-4 border-accent bg-muted p-6">
              <p.icon className="h-10 w-10 text-accent" />
              <h3 className="mt-4 font-display text-lg font-extrabold text-primary">{p.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="conteudo" className="scroll-mt-20 bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-black sm:text-4xl">
              O que você vai <span className="text-accent">aprender</span>
            </h2>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="relative mt-10 w-full"
          >
            <CarouselContent className="-ml-4">
              {topics.map((t) => (
                <CarouselItem key={t.t} className="pl-4 sm:basis-1/2 lg:basis-1/3">
                  <div className="flex h-full flex-col rounded-2xl bg-primary-foreground/10 p-6">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent">
                      <t.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold">{t.t}</h3>
                    <p className="mt-2 text-sm opacity-85">{t.d}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Setas de navegação responsivas */}
            <div className="mt-6 flex justify-center gap-3">
              <CarouselPrevious className="static translate-y-0 border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground" />
              <CarouselNext className="static translate-y-0 border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground" />
            </div>
          </Carousel>
        </div>
      </section>

      <section id="sobre" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-6 py-20 md:grid-cols-2">
        <div className="rounded-3xl bg-muted p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-accent">Realização</div>
          <h3 className="mt-2 font-display text-3xl font-black text-primary">Thyago Correia</h3>
          <p className="mt-1 font-semibold">& Síndicos Profissionais</p>
          <p className="mt-4 text-muted-foreground">
            Referência em síndicos profissionais, Thyago Correia traz a experiência do dia a dia da gestão condominial
            para preparar você para atuar com segurança no mercado.
          </p>
        </div>
        <div className="rounded-3xl bg-secondary p-8 text-secondary-foreground">
          <div className="text-xs font-bold uppercase tracking-widest text-accent">Professor</div>
          <h3 className="mt-2 font-display text-3xl font-black">Sérgio Craveiro</h3>
          <p className="mt-4 opacity-90">
            Criador da metodologia pioneira do curso, que une teoria, legislação e prática para formar síndicos
            preparados para o mercado.
          </p>
        </div>
      </section>
      <section
        style={{
          background: "linear-gradient(135deg, #9a3412 0%, #ea580c 50%, #7c2d12 100%)",
        }}
        className="px-6 py-16 text-center text-accent-foreground shadow-inner"
      >
        <h2 className="font-display text-3xl font-black sm:text-5xl">
          Comece hoje sua carreira de síndico profissional
        </h2>
        <p className="mt-4 text-lg">
          Fale agora pelo WhatsApp: <b className="font-display">82 99113.0106</b>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-lg font-extrabold uppercase text-primary-foreground transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" /> Falar no WhatsApp
          </a>
          <a
            href="https://www.instagram.com/thyagocorreia"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
            }}
            className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-display text-lg font-bold text-white shadow-xl transition-transform hover:scale-105"
          >
            <Instagram className="h-5 w-5" /> @thyagocorreia
          </a>
        </div>
      </section>

      <footer className="border-t border-primary-foreground/15 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            {/* Coluna 1: Marca & Descrição */}
            <div className="sm:col-span-2">
              <a href="#" aria-label="Thyago Correia, voltar ao início" className="block">
                <img
                  src={logoCompleta.url}
                  alt="Thyago Correia — Gestão Profissional de Condomínios"
                  className="mx-auto mb-12 h-auto w-44 max-w-full sm:mx-0"
                />
              </a>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/70">
                Curso Síndico Profissional
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
                Capacitação prática e 100% online em gestão condominial. Aprenda administração, legislação, manutenção,
                mediação de conflitos e como conquistar clientes.
              </p>
            </div>

            {/* Coluna 2: Links rápidos */}
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-widest text-accent">Navegação</h3>
              <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#como-funciona" className="transition-colors hover:text-accent">
                    Como funciona
                  </a>
                </li>
                <li>
                  <a href="#conteudo" className="transition-colors hover:text-accent">
                    O que você vai aprender
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="transition-colors hover:text-accent">
                    Instrutores
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Contato & Redes */}
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-widest text-accent">Atendimento</h3>
              <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
                <li>
                  <a
                    href={WHATS}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
                    <span>(82) 99113-0106</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/thyagocorreia"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-accent" />
                    <span>@thyagocorreia</span>
                  </a>
                </li>
                <li className="text-xs text-primary-foreground/60">{"\n"}</li>
              </ul>
            </div>
          </div>

          {/* Barra inferior de direitos */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/70 sm:flex-row">
            <p>© {new Date().getFullYear()} Thyago Correia & Síndicos Profissionais - Todos os direitos reservados.</p>
            <p className="opacity-80">Metodologia Prof. Sérgio Craveiro · Reconhecido pelo MEC</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
