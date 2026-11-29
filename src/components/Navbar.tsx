import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Conteúdo", href: "#conteudo" },
  { label: "Instrutores", href: "#sobre" },
];

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 0;
      setVisible(scrolled);
      if (!scrolled) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-0 z-40 border-b border-primary-foreground/20 bg-primary/80 font-sans text-primary-foreground backdrop-blur-md transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2"
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo à esquerda */}
        <a href="#" className="group flex flex-col leading-none">
          <div className="flex items-center gap-1.5 font-display text-base font-bold tracking-wider text-white sm:text-lg">
            <span>THYAGO</span>
            <span
              style={{
                background: "linear-gradient(135deg, #fbbf24 0%, #fb923c 50%, #f97316 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              className="font-extrabold"
            >
              CORREIA
            </span>
          </div>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.25em] text-white/75">
            Síndico Profissional
          </span>
        </a>

        {/* Menu desktop e botão mobile permanecem à direita */}
        <div className="flex items-center gap-4">
          <nav aria-label="Menu principal" className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                asChild
                variant="ghost"
                className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent"
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            ))}
          </nav>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11 text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Menu do celular"
          className="flex flex-col gap-2 border-t border-primary-foreground/20 px-6 py-4 md:hidden"
        >
          {navLinks.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              className="h-11 justify-start text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent"
            >
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </Button>
          ))}
        </nav>
      )}
    </header>
  );
}
