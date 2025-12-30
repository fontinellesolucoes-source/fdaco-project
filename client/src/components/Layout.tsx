import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Linkedin, ShoppingCart, User } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { user } = useAuth();
  
  const { data: cartData } = trpc.cart.get.useQuery(undefined, {
    enabled: !!user,
  });
  
  const cartItemCount = cartData?.itemCount ?? 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Quem Somos", href: "/quem-somos" },
    { name: "Produtos", href: "/produtos" },
    { name: "Loja", href: "/loja" },
    { name: "Diferenciais", href: "/diferenciais" },
    { name: "Aplicações", href: "/aplicacoes" },
    { name: "Contato", href: "/contato" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans selection:bg-primary selection:text-black">
      {/* Top Bar - Industrial Info */}
      <div className="fixed top-0 left-0 right-0 z-[51] bg-zinc-900 border-b border-zinc-800 py-2 hidden md:block h-[40px]">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs font-mono text-zinc-400 h-full">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="w-3 h-3 text-primary" />
              BAIRRO COMPENSA, MANAUS - AM
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-3 h-3 text-primary" />
              (92) 3199-9300
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3 h-3 text-primary" />
              CONTATO@FDACO.COM.BR
            </span>
          </div>
          <div className="flex items-center gap-4">
            
            <div className="flex gap-3">
              <a href="https://www.instagram.com/fdaco_/" target="_blank" rel="noopener noreferrer">
                <Instagram className="w-3 h-3 hover:text-primary cursor-pointer transition-colors" />
              </a>
              <a href="https://www.facebook.com/p/FD-A%C3%87O-LTDA-61576264374672/" target="_blank" rel="noopener noreferrer">
                <Facebook className="w-3 h-3 hover:text-primary cursor-pointer transition-colors" />
              </a>
              <span title="Em breve"><Linkedin className="w-3 h-3 hover:text-primary cursor-pointer transition-colors opacity-50" /></span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header 
        className={cn(
          "fixed left-0 right-0 z-50 w-full border-b border-zinc-800 transition-all duration-300",
          scrolled ? "bg-black/95 backdrop-blur-sm py-2" : "bg-black py-4",
          "top-0 md:top-[40px]" // Mobile: top-0, Desktop: below Top Bar
        )}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="cursor-pointer group py-2">
              <img 
                src="/images/logo.png" 
                alt="FD AÇO" 
                className="h-10 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={cn(
                  "font-mono text-sm uppercase tracking-wider cursor-pointer hover:text-primary transition-colors relative group py-2",
                  location === link.href ? "text-primary" : "text-zinc-300"
                )}>
                  {link.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-full h-[2px] bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left",
                    location === link.href && "scale-x-100"
                  )}></span>
                </span>
              </Link>
            ))}
            {/* Cart Icon */}
            <Link href="/carrinho">
              <div className="relative cursor-pointer group">
                <ShoppingCart className="w-6 h-6 text-zinc-300 group-hover:text-primary transition-colors" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </div>
            </Link>
            
            {/* User Menu */}
            {user ? (
              <Link href="/meus-pedidos">
                <div className="flex items-center gap-2 text-zinc-300 hover:text-primary transition-colors cursor-pointer">
                  <User className="w-5 h-5" />
                  <span className="text-sm font-mono hidden xl:inline">MEUS PEDIDOS</span>
                </div>
              </Link>
            ) : (
              <button onClick={() => window.location.href = getLoginUrl()} className="flex items-center gap-2 text-zinc-300 hover:text-primary transition-colors">
                <User className="w-5 h-5" />
                <span className="text-sm font-mono hidden xl:inline">ENTRAR</span>
              </button>
            )}
            
            <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
              <Button className="bg-primary text-black hover:bg-white hover:text-black font-bold font-display tracking-wide rounded-none border-2 border-primary hover:border-white transition-all">
                SOLICITAR ORÇAMENTO
              </Button>
            </a>
          </nav>

          {/* Mobile Cart & Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <Link href="/carrinho">
              <div className="relative cursor-pointer">
                <ShoppingCart className="w-6 h-6 text-zinc-300" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </div>
            </Link>
            <button 
              className="text-white hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black pt-24 px-6 lg:hidden animate-in slide-in-from-right duration-300">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <Link key={link.href} href={link.href}>
                <span className="font-display text-3xl font-bold text-white hover:text-primary hover:pl-4 transition-all border-b border-zinc-900 pb-4 block">
                  <span className="text-primary text-sm font-mono mr-4">0{index + 1}.</span>
                  {link.name}
                </span>
              </Link>
            ))}
            {/* Mobile User Actions */}
            <div className="border-t border-zinc-800 pt-6 mt-2 space-y-4">
              {user ? (
                <Link href="/meus-pedidos">
                  <Button variant="outline" className="w-full border-zinc-700 text-white hover:bg-zinc-800 font-display text-lg py-5">
                    <User className="w-5 h-5 mr-2" />
                    MEUS PEDIDOS
                  </Button>
                </Link>
              ) : (
                <Button 
                  onClick={() => window.location.href = getLoginUrl()} 
                  variant="outline" 
                  className="w-full border-zinc-700 text-white hover:bg-zinc-800 font-display text-lg py-5"
                >
                  <User className="w-5 h-5 mr-2" />
                  ENTRAR
                </Button>
              )}
              <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer" className="w-full block">
                <Button className="w-full bg-primary text-black hover:bg-white font-bold font-display text-xl py-6 rounded-none">
                  SOLICITAR ORÇAMENTO
                </Button>
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-[80px] md:pt-[140px]">
        {children}
      </main>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999] bg-[#25D366] hover:bg-[#128C7E] text-white w-16 h-16 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Falar no WhatsApp"
      >
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
          alt="WhatsApp" 
          className="w-8 h-8"
        />
        <span className="absolute right-full mr-4 bg-white text-black px-3 py-1 rounded text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md hidden md:block">
          Fale com a gente :)
        </span>
      </a>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-800 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="space-y-6">
              <Link href="/">
                <img 
                  src="/images/logo.png" 
                  alt="FD AÇO" 
                  className="h-12 w-auto object-contain cursor-pointer hover:opacity-90 transition-opacity"
                />
              </Link>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
                Indústria líder em soluções de aço e ferro. Fabricação própria de telhas galvalume, perfis e estruturas metálicas com padrão de qualidade industrial.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/fdaco_/" target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:border-primary hover:text-primary transition-colors cursor-pointer">
                    <Instagram size={18} />
                  </div>
                </a>
                <a href="https://www.facebook.com/p/FD-A%C3%87O-LTDA-61576264374672/" target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:border-primary hover:text-primary transition-colors cursor-pointer">
                    <Facebook size={18} />
                  </div>
                </a>
                <div className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:border-primary hover:text-primary transition-colors cursor-pointer opacity-50" title="Em breve">
                  <Linkedin size={18} />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-lg text-white mb-6 border-l-4 border-primary pl-3">NAVEGAÇÃO</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <span className="text-zinc-400 hover:text-primary text-sm transition-colors cursor-pointer flex items-center gap-2">
                        <span className="w-1 h-1 bg-primary"></span>
                        {link.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-display font-bold text-lg text-white mb-6 border-l-4 border-primary pl-3">PRODUTOS</h4>
              <ul className="space-y-3">
                {['Telhas Galvalume', 'Perfis de Ferro', 'Materiais para Serralheria', 'Estruturas Metálicas', 'Corte e Dobra', 'Acessórios de Fixação'].map((item) => (
                  <li key={item}>
                    <span className="text-zinc-400 hover:text-primary text-sm transition-colors cursor-pointer flex items-center gap-2">
                      <span className="w-1 h-1 bg-zinc-600"></span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-bold text-lg text-white mb-6 border-l-4 border-primary pl-3">CONTATO</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-zinc-400 text-sm">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>Av. Cel. Cyrillo Neves, 1340<br />Compensa, Manaus - AM<br />CEP: 69035-350</span>
                </li>
                <li className="flex items-center gap-3 text-zinc-400 text-sm">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>(92) 3199-9300</span>
                </li>
                <li className="flex items-center gap-3 text-zinc-400 text-sm">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <span>comercial@fdaco.com.br</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-xs font-mono">
              © {new Date().getFullYear()} FD AÇO LTDA. TODOS OS DIREITOS RESERVADOS.
            </p>
            <div className="flex gap-6 text-zinc-600 text-xs font-mono">
              <span className="hover:text-white cursor-pointer">POLÍTICA DE PRIVACIDADE</span>
              <span className="hover:text-white cursor-pointer">TERMOS DE USO</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
