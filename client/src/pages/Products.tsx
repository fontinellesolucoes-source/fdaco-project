import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Ruler, Layers, Hammer, Box, Grid, Disc } from "lucide-react";
import productsData from "@/data/products.json";

// Helper to map category/id to icon
const getIcon = (id: string) => {
  switch (id) {
    case 'telha-galvalume': return Layers;
    case 'perfil-metalico': return Ruler;
    case 'vergalhao': return Grid;
    case 'trelica': return Box;
    case 'tela-soldada': return Grid;
    case 'estribo': return Box;
    case 'metalon': return Box;
    case 'chapa-galvanizada': return Layers;
    case 'telha-pop': return Layers;
    case 'chapa-naval': return Disc;
    case 'corte-dobra': return Hammer;
    default: return Box;
  }
};

export default function Products() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-zinc-900 py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Catálogo Completo</span>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white uppercase">Nossos Produtos</h1>
        </div>
      </div>

      {/* Product List */}
      <section className="bg-black">
        {productsData.map((product, index) => {
          const Icon = getIcon(product.id);
          return (
            <div key={product.id} className={`py-24 border-b border-zinc-900 ${index % 2 === 0 ? 'bg-black' : 'bg-zinc-950'}`}>
              <div className="container mx-auto px-4">
                <div className={`flex flex-col lg:flex-row gap-16 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Image Side */}
                  <div className="w-full lg:w-1/2 relative group">
                    <div className="absolute -inset-4 border border-zinc-800 group-hover:border-primary transition-colors duration-500"></div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        loading="lazy"
                        className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute top-0 left-0 bg-primary p-4">
                        <Icon className="w-8 h-8 text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-mono text-primary font-bold text-lg">0{index + 1}</span>
                      <div className="h-[1px] flex-grow bg-zinc-800"></div>
                      <span className="font-mono text-zinc-500 text-sm uppercase tracking-wider">{product.category}</span>
                    </div>
                    
                    <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase mb-6">
                      {product.title}
                    </h2>
                    
                    <p className="text-zinc-400 text-lg font-light leading-relaxed mb-8 border-l-2 border-zinc-800 pl-6">
                      {product.description}
                    </p>

                    {/* Specs Table */}
                    <div className="mb-10 bg-zinc-900/50 border border-zinc-800 p-6">
                      <h4 className="font-mono text-white text-sm uppercase tracking-wider mb-4 font-bold flex items-center gap-2">
                        <Ruler className="w-4 h-4 text-primary" />
                        Especificações / Medidas
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.specs.map((spec, i) => (
                          <li key={i} className="flex items-center gap-3 text-zinc-300 text-sm font-mono border-b border-zinc-800 pb-2 last:border-0">
                            <div className="w-1.5 h-1.5 bg-primary shrink-0"></div>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
                        <Button className="bg-primary text-black hover:bg-white hover:text-black font-bold font-display text-lg px-8 py-6 rounded-none border-2 border-primary hover:border-white transition-all duration-300 hover:scale-105 uppercase tracking-wide shadow-lg hover:shadow-primary/30">
                          Solicitar Orçamento
                        </Button>
                      </a>
                      <Button variant="outline" className="text-white border-zinc-700 hover:bg-zinc-900 hover:text-primary hover:border-primary font-bold font-display text-lg px-8 py-6 rounded-none transition-all duration-300 hover:scale-105 uppercase tracking-wide">
                        <Download className="mr-2 w-5 h-5" />
                        Ficha Técnica
                      </Button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Custom Projects CTA */}
      <section className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/steel-structure.webp')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white uppercase mb-6">
            Precisa de algo sob medida?
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10 font-light">
            Nossa engenharia desenvolve soluções personalizadas para grandes projetos. Cortes especiais, dobras complexas e estruturas pré-fabricadas.
          </p>
          <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
            <Button className="bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-black font-bold font-display text-xl px-10 py-8 rounded-none transition-all uppercase tracking-wide">
              Falar com Engenharia
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
