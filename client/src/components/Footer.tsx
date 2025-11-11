import { Link } from "wouter";

export default function Footer() {
  const footerLinks = {
    ajuda: [
      { label: "FAQ", href: "/faq" },
      { label: "Central de Ajuda", href: "/ajuda" },
      { label: "Conta", href: "/conta" },
    ],
    legal: [
      { label: "Termos de Uso", href: "/termos" },
      { label: "Privacidade", href: "/privacidade" },
      { label: "Preferências de Cookies", href: "/cookies" },
    ],
    empresa: [
      { label: "Sobre Nós", href: "/sobre" },
      { label: "Imprensa", href: "/imprensa" },
      { label: "Carreiras", href: "/carreiras" },
    ],
    contato: [
      { label: "Suporte", href: "/suporte" },
      { label: "Parceiros", href: "/parceiros" },
    ],
  };

  return (
    <footer className="bg-black/60 border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-medium mb-4 text-foreground">Ajuda</h3>
            <ul className="space-y-2">
              {footerLinks.ajuda.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4 text-foreground">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4 text-foreground">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4 text-foreground">Contato</h3>
            <ul className="space-y-2">
              {footerLinks.contato.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            © 2024 CineStream. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
