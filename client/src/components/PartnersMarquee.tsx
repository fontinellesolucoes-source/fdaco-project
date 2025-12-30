import { motion } from "framer-motion";

const partners = [
  { name: "Gerdau", logo: "/images/gerdau-logo.png" },
  { name: "Klingspor", logo: "/images/klingspor-logo.png" },
  { name: "ESAB", logo: "/images/esab-logo.png" },
  { name: "ArcelorMittal", logo: "/images/arcelormittal-logo.png" },
  { name: "Belgo Arames", logo: "/images/belgo-logo.png" },
  { name: "Titanium do Brasil", logo: "/images/titanium-logo.png" },
];

export default function PartnersMarquee() {
  // Criar um array plano com 3 repetições dos parceiros para garantir cobertura total
  const triplePartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-20 bg-white overflow-hidden border-t border-zinc-100">
      <div className="container mx-auto px-4 mb-12 text-center">
        <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
          NOSSOS PARCEIROS
        </span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-black uppercase">
          As marcas com as quais trabalhamos
        </h2>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* 
          Nova Estrutura Linear Simplificada:
          1. Um único container flexível longo
          2. Animação renomeada para 'marquee-v3' para quebrar cache
          3. Translação de -33.33% (um terço exato, já que temos 3 conjuntos)
        */}
        <div className="flex w-max animate-marquee-v3 hover:pause">
          {triplePartners.map((partner, index) => (
            <div 
              key={`p-${index}`} 
              className="flex items-center justify-center w-[200px] md:w-[300px] h-24 mx-4 grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100 hover:scale-110"
            >
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`} 
                className="max-h-16 md:max-h-20 w-auto object-contain"
                loading="eager"
              />
            </div>
          ))}
        </div>
        
        {/* Gradient masks */}
        <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
}
