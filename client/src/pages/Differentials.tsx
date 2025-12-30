import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Zap, Truck, Award, Settings, Users } from "lucide-react";

export default function Differentials() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-zinc-900 py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Por que escolher a FD AÇO?</span>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white uppercase">Nossos Diferenciais</h1>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Qualidade Certificada",
                desc: "Matéria-prima proveniente das melhores usinas siderúrgicas, com certificação de qualidade e rastreabilidade total."
              },
              {
                icon: Settings,
                title: "Tecnologia de Ponta",
                desc: "Parque industrial equipado com maquinário moderno de corte e dobra, garantindo precisão milimétrica em cada peça."
              },
              {
                icon: Truck,
                title: "Logística Própria",
                desc: "Frota própria e parcerias estratégicas para garantir entregas rápidas e seguras em todo o território nacional."
              },
              {
                icon: Users,
                title: "Atendimento Técnico",
                desc: "Equipe de engenheiros e técnicos especializados prontos para auxiliar na especificação correta do seu projeto."
              },
              {
                icon: Zap,
                title: "Agilidade na Produção",
                desc: "Processos otimizados que permitem prazos de produção reduzidos sem comprometer a qualidade final."
              },
              {
                icon: Award,
                title: "Garantia Estendida",
                desc: "Confiança total em nossos produtos, oferecendo garantias superiores às do mercado para sua tranquilidade."
              }
            ].map((item, i) => (
              <div key={i} className="bg-zinc-900/30 border border-zinc-800 p-8 hover:border-primary transition-all duration-300 group">
                <div className="w-14 h-14 bg-black border border-zinc-800 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-all">
                  <item.icon className="w-7 h-7 text-white group-hover:text-black transition-colors" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white uppercase mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-400 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white uppercase">Nosso Processo de Qualidade</h2>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-zinc-800 -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Seleção", desc: "Escolha rigorosa da matéria-prima" },
                { step: "02", title: "Produção", desc: "Conformação e corte de precisão" },
                { step: "03", title: "Inspeção", desc: "Controle de qualidade individual" },
                { step: "04", title: "Entrega", desc: "Logística cuidadosa até a obra" }
              ].map((process, i) => (
                <div key={i} className="bg-black border border-zinc-800 p-6 text-center hover:border-primary transition-colors">
                  <span className="inline-block font-mono text-4xl font-bold text-zinc-800 mb-4">{process.step}</span>
                  <h3 className="font-display font-bold text-xl text-white uppercase mb-2">{process.title}</h3>
                  <p className="text-zinc-500 text-sm">{process.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
