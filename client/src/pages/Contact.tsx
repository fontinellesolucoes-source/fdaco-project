import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-zinc-900 py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Fale Conosco</span>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white uppercase">Contato & Orçamento</h1>
        </div>
      </div>

      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="font-display font-bold text-3xl text-white uppercase mb-6">Canais de Atendimento</h2>
                <p className="text-zinc-400 font-light text-lg mb-8">
                  Nossa equipe técnica está pronta para atender sua demanda com agilidade. Solicite seu orçamento ou tire dúvidas sobre nossos produtos.
                </p>
              </div>

              <div className="grid gap-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Phone className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white uppercase mb-1">Telefone</h3>
                    <p className="text-zinc-400 font-mono">(92) 3199-9300</p>
                    <p className="text-zinc-500 text-sm mt-1">Seg a Sex: 08h às 17h<br/>Sáb: 08h às 12h</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-primary transition-colors">
                    <MessageSquare className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white uppercase mb-1">WhatsApp</h3>
                    <p className="text-zinc-400 font-mono">(92) 9 9200-2002</p>
                    <p className="text-zinc-500 text-sm mt-1">Atendimento rápido</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Mail className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white uppercase mb-1">E-mail</h3>
                    <p className="text-zinc-400 font-mono">comercial@fdaco.com.br</p>
                    <p className="text-zinc-500 text-sm mt-1">Orçamentos e Projetos</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-primary transition-colors">
                    <MapPin className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white uppercase mb-1">Localização</h3>
                    <p className="text-zinc-400 font-mono">Av. Cel. Cyrillo Neves, 1340</p>
                    <p className="text-zinc-500 text-sm mt-1">Compensa, Manaus - AM<br/>CEP: 69035-350</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-zinc-900/50 border border-zinc-800 p-8 md:p-12">
              <h2 className="font-display font-bold text-3xl text-white uppercase mb-8">Solicitar Orçamento</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">Nome Completo</label>
                    <Input className="bg-black border-zinc-800 focus:border-primary text-white h-12 rounded-none" placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">Empresa</label>
                    <Input className="bg-black border-zinc-800 focus:border-primary text-white h-12 rounded-none" placeholder="Nome da empresa" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">E-mail</label>
                    <Input type="email" className="bg-black border-zinc-800 focus:border-primary text-white h-12 rounded-none" placeholder="seu@email.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">Telefone / WhatsApp</label>
                    <Input className="bg-black border-zinc-800 focus:border-primary text-white h-12 rounded-none" placeholder="(00) 00000-0000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">Mensagem / Detalhes do Pedido</label>
                  <Textarea className="bg-black border-zinc-800 focus:border-primary text-white min-h-[150px] rounded-none resize-none" placeholder="Descreva os materiais, quantidades e detalhes do seu projeto..." />
                </div>

                <Button className="w-full bg-primary text-black hover:bg-white hover:text-black font-bold font-display text-lg py-8 rounded-none border-2 border-primary hover:border-white transition-all uppercase tracking-wide mt-4">
                  Enviar Solicitação
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-zinc-900 relative border-t border-zinc-800">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63719.81933331569!2d-60.09777412180329!3d-3.093978497272682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c0559fdbe437d%3A0xbdb9f1b45eb0c927!2sAv.%20Cel.%20Cyrillo%20Neves%2C%20946%20-%20Compensa%2C%20Manaus%20-%20AM%2C%2069035-350!5e0!3m2!1spt-BR!2sbr!4v1714662487134!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(85%)" }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        ></iframe>
        <div className="absolute inset-0 bg-primary/10 pointer-events-none mix-blend-overlay"></div>
      </section>
    </Layout>
  );
}
