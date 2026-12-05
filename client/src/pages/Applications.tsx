import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Applications() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-zinc-900 py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Versatilidade</span>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white uppercase">Aplicações</h1>
        </div>
      </div>

      {/* Applications List */}
      <section className="bg-black">
        {[
          {
            title: "Galpões Industriais",
            desc: "Estruturas robustas para grandes vãos livres, ideais para centros logísticos e fábricas. Nossas telhas e perfis garantem rapidez na montagem e durabilidade extrema.",
            image: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663029278871/cTGuzislSkXrKUho.jpg",
            features: ["Vãos livres amplos", "Montagem rápida", "Baixa manutenção"]
          },
          {
            title: "Obras Residenciais e Comerciais",
            desc: "Soluções estéticas e funcionais para casas modernas, shoppings e lojas. O aço permite designs arrojados, grandes vãos e fachadas contemporâneas.",
            image: "/images/modern-house.jpg",
            features: ["Design moderno", "Flexibilidade arquitetônica", "Sustentabilidade"]
          },
          {
            title: "Estruturas Residenciais",
            desc: "A tendência do Steel Frame e coberturas metálicas em residências de alto padrão. Leveza, conforto térmico e redução de desperdício na obra.",
            image: "/images/steel-structure.webp",
            features: ["Obra limpa", "Conforto térmico", "Precisão construtiva"]
          },
          {
            title: "Serralheria Artística e Industrial",
            desc: "Matéria-prima de qualidade para portões, grades, mezaninos e estruturas menores. O acabamento perfeito para o trabalho do serralheiro.",
            image: "/images/welding.jpg",
            features: ["Facilidade de solda", "Acabamento superior", "Variedade de perfis"]
          },
          {
            title: "Estaleiros Navais",
            desc: "Aço naval de alta resistência para construção e reparo de embarcações. Materiais certificados que suportam ambientes marítimos agressivos e corrosão salina.",
            image: "/images/shipyard.jpg",
            features: ["Resistência à corrosão", "Certificação naval", "Alta durabilidade"]
          }
        ].map((app, index) => (
          <div key={index} className="group relative border-b border-zinc-900 last:border-0 overflow-hidden">
            <div className="absolute inset-0">
              <motion.img 
                src={app.image} 
                alt={app.title} 
                className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-700"
                initial={{ filter: "grayscale(100%)" }}
                whileInView={{ filter: "grayscale(0%)" }}
                whileHover={{ filter: "grayscale(0%)" }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
            </div>
            
            <div className="container mx-auto px-4 py-24 relative z-10">
              <div className="max-w-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-primary font-bold text-lg">0{index + 1}</span>
                  <div className="w-12 h-[1px] bg-primary"></div>
                </div>
                
                <h2 className="font-display font-bold text-4xl md:text-6xl text-white uppercase mb-6 group-hover:text-primary transition-colors">
                  {app.title}
                </h2>
                
                <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed mb-8 max-w-2xl">
                  {app.desc}
                </p>

                <div className="flex flex-wrap gap-4 mb-10">
                  {app.features.map((feature, i) => (
                    <span key={i} className="px-4 py-2 border border-zinc-800 text-zinc-300 text-sm font-mono uppercase tracking-wider bg-black/50">
                      {feature}
                    </span>
                  ))}
                </div>

                <Button variant="link" className="text-white hover:text-primary font-mono uppercase tracking-widest group p-0 text-lg">
                  Ver Projetos Relacionados 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-black uppercase mb-8">
            Tem um projeto desafiador?
          </h2>
          <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
            <Button className="bg-black text-white hover:bg-white hover:text-black font-bold font-display text-xl px-12 py-8 rounded-none border-2 border-black transition-all uppercase tracking-wide shadow-2xl">
              Consultar Engenharia
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
