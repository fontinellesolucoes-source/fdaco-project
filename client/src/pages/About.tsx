import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Target, Award, Users } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-zinc-900 py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Institucional</span>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white uppercase">Quem Somos</h1>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white uppercase leading-tight">
                Uma Indústria Forjada na <span className="text-primary">Excelência</span> e no Compromisso
              </h2>
              <div className="space-y-6 text-zinc-400 font-light text-lg leading-relaxed">
                <p>
                  A <strong className="text-white">FD AÇO</strong> nasceu com um propósito claro: fornecer soluções em aço que combinem a robustez necessária para grandes obras com a precisão exigida pela engenharia moderna.
                </p>
                <p>
                  Situada em um polo industrial estratégico, nossa fábrica conta com maquinário de última geração para corte, dobra e perfilação, garantindo que cada telha, perfil ou estrutura saia de nossa linha de produção com qualidade certificada.
                </p>
                <p>
                  Não vendemos apenas aço; entregamos a base sólida sobre a qual sonhos residenciais e impérios industriais são construídos. Nosso compromisso é com a segurança, a durabilidade e a satisfação total de nossos parceiros.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
                <div className="bg-zinc-900/50 p-6 border border-zinc-800 border-l-4 border-l-primary">
                  <Target className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-display font-bold text-xl text-white mb-2">Missão</h3>
                  <p className="text-zinc-500 text-sm">Fornecer produtos siderúrgicos de alta performance, impulsionando o crescimento da construção civil com qualidade e inovação.</p>
                </div>
                <div className="bg-zinc-900/50 p-6 border border-zinc-800 border-l-4 border-l-primary">
                  <Award className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-display font-bold text-xl text-white mb-2">Visão</h3>
                  <p className="text-zinc-500 text-sm">Ser referência nacional na indústria de transformação de aço, reconhecida pela agilidade e excelência técnica.</p>
                </div>
              </div>
            </div>

            <div className="relative h-full min-h-[500px]">
              <div className="absolute inset-0 border-2 border-zinc-800 translate-x-4 translate-y-4"></div>
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663029278871/YtsLgbfrEgREqTxk.png" 
                alt="Fachada FD AÇO" 
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute bottom-0 left-0 bg-primary p-8 max-w-xs">
                <span className="block font-display font-bold text-6xl text-black mb-2">100%</span>
                <span className="block font-mono text-sm font-bold text-black uppercase tracking-wider">Compromisso com prazos e qualidade técnica</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white uppercase">Nossos Pilares</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Qualidade Intransigente",
                desc: "Matéria-prima certificada e processos rigorosos de controle. Não aceitamos menos que a perfeição."
              },
              {
                title: "Parceria Sólida",
                desc: "Atendimento consultivo para entender e resolver as necessidades reais de cada projeto."
              },
              {
                title: "Inovação Constante",
                desc: "Investimento contínuo em tecnologia e capacitação para oferecer as melhores soluções do mercado."
              }
            ].map((value, i) => (
              <div key={i} className="bg-black p-8 border border-zinc-800 hover:border-primary transition-colors group">
                <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-zinc-500 group-hover:text-black transition-colors" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-4 uppercase group-hover:text-primary transition-colors">{value.title}</h3>
                <p className="text-zinc-400 font-light leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-bold text-3xl text-black uppercase mb-2">Venha conhecer nossa fábrica</h2>
            <p className="text-black/80 font-mono font-bold">Agende uma visita técnica e veja de perto nossa qualidade.</p>
          </div>
          <a href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.%20Estou%20entrando%20em%20contato%20diretamente%20do%20site.%20&utm_source=site&utm_medium=button_whatsapp&utm_campaign=cliente_site" target="_blank" rel="noopener noreferrer">
            <Button className="bg-black text-white hover:bg-white hover:text-black font-bold font-display text-lg px-8 py-6 rounded-none border-2 border-black transition-all uppercase tracking-wide">
              Agendar Visita
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
