import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Shield, Truck, PenTool, Factory, HardHat, Quote, Star } from "lucide-react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import PartnersMarquee from "@/components/PartnersMarquee";
import { useEffect, useRef } from "react";
import { Link } from "wouter";

function CounterItem({ end, suffix = "", label }: { end: number, suffix?: string, label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const spring = useSpring(0, { stiffness: 50, damping: 20, duration: 2000 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (isInView) {
      spring.set(end);
    }
  }, [isInView, end, spring]);

  return (
    <div ref={ref} className="flex flex-col items-center md:items-start border-r border-black/10 last:border-0">
      <span className="font-display font-bold text-5xl md:text-6xl text-black leading-none flex">
        <motion.span>{display}</motion.span>
        {suffix}
      </span>
      <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-wider text-black/70 mt-2">{label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-zinc-800 py-20 md:py-0">
        {/* Background Video with Overlay */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            poster="/images/steel-factory.webp"
            className="w-full h-full object-cover opacity-40"
          >
            <source src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663029278871/aXXZIHjRTUqHTzFp.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos HTML5.
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <FadeIn direction="right" delay={0.2}>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-primary"></div>
              <span className="text-primary font-mono tracking-[0.2em] text-sm uppercase font-bold">
                INDÚSTRIA METALÚRGICA MANAUARA
              </span>
            </div>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.4}>
            <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8 uppercase">
              Soluções em <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Ferro e Aço</span> <br/>
              para Construção
            </h1>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.6}>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-10 font-light leading-relaxed border-l-2 border-zinc-800 pl-6">
              Telhas Galvalume, Perfis Metálicos e Materiais para Serralheria com padrão industrial de qualidade. Resistência e precisão para sua obra.
            </p>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-4 w-full">
                   <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-primary text-black hover:bg-white hover:text-black font-bold font-display text-lg md:text-xl px-8 md:px-12 py-6 md:py-8 rounded-none border-2 border-primary hover:border-white transition-all duration-300 hover:scale-105 uppercase tracking-wide shadow-2xl hover:shadow-primary/50 whitespace-normal h-auto min-h-[60px]">
                  Solicitar Orçamento
                </Button>
              </a>
              <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-black font-bold font-display text-lg md:text-xl px-8 md:px-12 py-6 md:py-8 rounded-none border-2 transition-all duration-300 hover:scale-105 uppercase tracking-wide whitespace-normal h-auto min-h-[60px]">
                  Falar com Especialista
                </Button>
              </a>
            </div>
            </FadeIn>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce text-zinc-500">
          <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </section>

      {/* Stats Section - Brutalist Numbers */}
      <section className="bg-primary py-12 border-b border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <FadeIn delay={0.2}><CounterItem end={15} suffix="+" label="Anos de Mercado" /></FadeIn>
            <FadeIn delay={0.4}><CounterItem end={50} suffix="k" label="Toneladas Produzidas" /></FadeIn>
            <FadeIn delay={0.6}><CounterItem end={100} suffix="%" label="Qualidade Garantida" /></FadeIn>
            <FadeIn delay={0.8}><CounterItem end={24} suffix="h" label="Entrega Expressa" /></FadeIn>
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <PartnersMarquee />

      {/* Products Section */}
      <section className="py-24 bg-black relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-zinc-800 pb-8">
            <div>
              <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Nossos Produtos</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase">
                Catálogo Industrial
              </h2>
            </div>
            <Link href="/produtos">
              <Button variant="link" className="text-white hover:text-primary font-mono uppercase tracking-widest group p-0 mt-4 md:mt-0">
                Ver todos os produtos 
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Telhas Galvalume",
                desc: "Alta resistência corrosiva e térmica para coberturas industriais e residenciais.",
                image: "/images/galvalume-sheet.webp",
                id: "01"
              },
              {
                title: "Perfis Estruturais",
                desc: "Vigas U, I e W com precisão milimétrica para grandes estruturas.",
                image: "/images/steel-profiles.webp",
                id: "02"
              },
              {
                title: "Serralheria",
                desc: "Materiais completos para serralheiros: tubos, chapas e acessórios.",
                image: "/images/welding.webp",
                id: "03"
              },
              {
                title: "Naval",
                desc: "Chapas e perfis navais de alta resistência para construção e reparo de embarcações.",
                image: "/images/shipyard.webp",
                id: "04"
              }
            ].map((product, idx) => (
              <FadeIn key={product.id} delay={idx * 0.2} className="h-full">
              <Link href="/produtos" className="block h-full">
              <div className="group relative bg-zinc-900 border border-zinc-800 hover:border-primary transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 h-full cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur px-3 py-1 border border-zinc-700">
                    <span className="font-mono text-primary font-bold">{product.id}</span>
                  </div>
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-8">
                  <h3 className="font-display font-bold text-2xl text-white mb-3 uppercase group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                    {product.desc}
                  </p>
                  <span className="inline-flex items-center text-xs font-mono font-bold text-white uppercase tracking-wider group-hover:text-primary transition-colors">
                    Saiba Mais <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
              </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* About / Authority Section */}
      <section className="py-24 bg-zinc-950 border-y border-zinc-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary"></div>
              <img 
                src="/images/fdsomos.webp" 
                alt="Fachada FD AÇO" 
                loading="lazy"
                className="w-full h-auto grayscale contrast-125 relative z-10"
              />
            </div>
            
            <div>
              <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Quem Somos</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase mb-8 leading-tight">
                Força e Precisão <br/> em Cada Detalhe
              </h2>
              <p className="text-zinc-400 text-lg mb-6 font-light leading-relaxed">
                A FD AÇO não é apenas uma fornecedora; somos parceiros estratégicos da sua obra. Com um parque industrial moderno e processos rigorosos de controle de qualidade, garantimos que cada peça de aço entregue supere as expectativas de resistência e durabilidade.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                {[
                  { icon: Shield, text: "Garantia de Qualidade" },
                  { icon: Factory, text: "Produção Própria" },
                  { icon: Truck, text: "Logística Integrada" },
                  { icon: HardHat, text: "Suporte Técnico" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 border border-zinc-800 p-4 hover:border-primary/50 transition-colors bg-black/50">
                    <item.icon className="w-6 h-6 text-primary" />
                    <span className="font-display font-bold text-white uppercase tracking-wide text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Aplicações</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase">
              Onde Nosso Aço Está Presente
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: "Galpões Industriais", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663029278871/cTGuzislSkXrKUho.jpg" },
              { title: "Obras Residenciais", img: "/images/modern-house.webp" },
              { title: "Estruturas Metálicas", img: "/images/steel-structure.webp" },
              { title: "Serralherias", img: "/images/welding.webp" },
              { title: "Estaleiros", img: "/images/shipyard.webp" }
            ].map((app, i) => (
              <div key={i} className="group relative h-80 overflow-hidden border border-zinc-800">
                <motion.img 
                  src={app.img} 
                  alt={app.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  initial={{ filter: "grayscale(100%)" }}
                  whileInView={{ filter: "grayscale(0%)" }}
                  whileHover={{ filter: "grayscale(0%)" }}
                  viewport={{ once: false, amount: 0.3, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 border-t border-zinc-800 group-hover:border-primary transition-colors bg-black/80 backdrop-blur-sm">
                  <h3 className="font-display font-bold text-xl text-white uppercase group-hover:text-primary transition-colors">
                    {app.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Depoimentos</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase">
              O Que Nossos Parceiros Dizem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Eng. Carlos Mendes",
                role: "Diretor de Obras, Construtora Norte",
                text: "A qualidade do aço da FD AÇO é incomparável. Utilizamos as telhas galvalume em nossos galpões logísticos e a durabilidade superou nossas expectativas. A entrega foi pontual, o que é crucial para nosso cronograma.",
                rating: 5,
                avatar: "https://randomuser.me/api/portraits/men/32.jpg"
              },
              {
                name: "Roberto Silva",
                role: "Proprietário, Serralheria Silva & Filhos",
                text: "Trabalho com serralheria há 20 anos e nunca vi um acabamento tão bom nos perfis. O material vem limpo, sem rebarbas e pronto para solda. A FD AÇO se tornou nossa fornecedora exclusiva.",
                rating: 5,
                avatar: "https://randomuser.me/api/portraits/men/64.jpg"
              },
              {
                name: "Arq. Juliana Costa",
                role: "Arquiteta Urbanista",
                text: "Para projetos residenciais em Steel Frame, preciso de precisão milimétrica. A FD AÇO entrega exatamente o que especificamos no projeto. O atendimento técnico deles faz toda a diferença.",
                rating: 5,
                avatar: "https://randomuser.me/api/portraits/women/44.jpg"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-black border border-zinc-800 p-8 relative group hover:border-primary transition-colors duration-300">
                <Quote className="absolute top-8 right-8 w-12 h-12 text-zinc-800 group-hover:text-primary/20 transition-colors" />
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star key={starIndex} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                  <p className="text-zinc-300 text-lg font-light leading-relaxed mb-8 italic">
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-zinc-800 group-hover:border-primary transition-colors"
                  />
                  <div>
                    <h4 className="font-display font-bold text-white uppercase text-lg group-hover:text-primary transition-colors">
                      {testimonial.name}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/metal-panel.webp')] opacity-10 mix-blend-multiply bg-repeat"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="font-display font-bold text-4xl md:text-6xl text-white uppercase mb-8 leading-tight">
              Pronto para iniciar seu projeto com a FD AÇO ?
            </h2>
          <p className="text-black/80 text-xl font-mono mb-10 max-w-2xl mx-auto font-bold">
            Solicite um orçamento personalizado e receba atendimento técnico especializado em menos de 24h.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
               <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
            <Button className="bg-black text-white hover:bg-white hover:text-black font-bold font-display text-xl px-12 py-8 rounded-none border-2 border-black transition-all uppercase tracking-wide shadow-2xl">
              Solicitar Orçamento Agora
            </Button>
          </a>
            <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="bg-transparent text-black border-black hover:bg-black hover:text-white font-bold font-display text-xl px-10 py-8 rounded-none border-2 transition-all uppercase tracking-wide">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-6 h-6 mr-2" alt="WhatsApp" />
                Chamar no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
