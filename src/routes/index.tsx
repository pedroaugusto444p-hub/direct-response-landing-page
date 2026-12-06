import { useState } from "react";
import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, 
  AlertCircle, 
  Calendar, 
  BookOpen, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  FileCheck,
  Download,
  School,
  ShoppingBag,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { 
  Avatar, 
  AvatarImage, 
  AvatarFallback 
} from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, AnimatedSection } from "@/components/Section";
import { Button } from "@/components/Button";



import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Kit Professor Preparado 2026" },
    { name: "description", content: "Atividades prontas para o Ensino Fundamental, do 1º ao 5º ano. Comece 2026 com tudo organizado." },
    { property: "og:title", content: "Kit Professor Preparado 2026" },
    { property: "og:description", content: "Tudo pronto para imprimir e aplicar. Conheça o Kit Professor Preparado 2026." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://i.ibb.co/Kp4fQGSg/Chat-GPT-Image-26-de-dez-de-2025-13-12-05.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://i.ibb.co/Kp4fQGSg/Chat-GPT-Image-26-de-dez-de-2025-13-12-05.png" },
  ] }),
  component: LandingPage,
});

function LandingPage() {
  const hydrated = useHydrated();
  const [showUpsell, setShowUpsell] = useState(false);

  const scrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCTAClick = async () => {
    scrollToPricing();
  };

  const handlePurchase = (productName: string, price: string) => {
    if (productName === "Kit Essencial") {
      setShowUpsell(true);
    } else if (productName === "Kit Completo") {
      window.location.href = "https://checkout.educafacl.shop/VCCL1O8SCNER";
    } else if (productName === "Oferta Especial") {
      window.location.href = "https://checkout.educafacl.shop/VCCL1O8SCNF7";
    } else {
      window.location.href = "https://checkout.educafacl.shop/VCCL1O8SCNEQ";
    }
  };

  const confirmEssencial = () => {
    setShowUpsell(false);
    window.location.href = "https://checkout.educafacl.shop/VCCL1O8SCNEQ";
  };

  return (
    <div data-testid={hydrated ? "sales-page-ready" : undefined} className="min-h-screen font-body text-slate-700 overflow-x-hidden">
      {/* 1. Hero Section */}
      <div className="relative bg-linear-to-b from-blue-50 to-white pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-50" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
            <div className="flex-1 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-slate-100 mb-6">
                  <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                  <span className="text-sm font-medium text-slate-600">Material Inédito 2026</span>
                </div>
                
                <h1 className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.1] tracking-tight">
                  KIT PROFESSOR <br/>
                  <span className="text-primary font-handwriting inline-block transform -rotate-2 py-2">PREPARADO 2026</span>
                </h1>
                
                <p className="text-lg sm:text-xl md:text-2xl text-slate-600 font-semibold mb-4 px-2 md:px-0">
                  Professora ou mãe, comece 2026 com as atividades prontas
                </p>
                
                <p className="text-lg text-slate-500 mb-8 max-w-xl mx-auto md:mx-0">
                  Planeje agora, ainda no final do ano, e evite a correria da volta às aulas.
                </p>

                <div className="flex flex-col gap-3 mb-8 max-w-md mx-auto md:mx-0">
                  {[
                    "Kit atualizado para 2026",
                    "Ensino Fundamental – 1º ao 5º ano",
                    "Ideal para planejamento antecipado",
                    "Tudo pronto para imprimir e aplicar"
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (i * 0.1) }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <Button 
                  onClick={handleCTAClick}
                  variant="cta" 
                  size="lg"
                  className="w-full md:w-auto min-w-[280px]"
                >
                  Começar 2026 preparada
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </div>

            <div className="flex-1 w-full max-w-lg md:max-w-xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-accent/20 rounded-3xl transform rotate-3 scale-105 blur-lg"></div>
                
                <div className="relative bg-white rounded-2xl shadow-2xl border-4 border-white overflow-hidden flex items-center justify-center bg-blue-50">
                  <img fetchPriority="high" width={1024} height={1024}
                    src="https://i.ibb.co/Kp4fQGSg/Chat-GPT-Image-26-de-dez-de-2025-13-12-05.png" 
                    alt="Kit Professor Preparado 2026" 
                    className="w-full h-auto"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      img.src = "https://i.ibb.co/s9YVgwFr/Chat-GPT-Image-24-de-dez-de-2025-20-23-38.png";
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-4 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-800">Kit Completo 2026</p>
                        <p className="text-xs text-slate-500">Mais de 2.000 professoras já garantiram</p>
                      </div>
                      <div className="flex -space-x-2">
                         {[1,2,3].map(i => (
                           <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 bg-cover bg-center`} style={{backgroundImage: `url(https://i.pravatar.cc/100?img=${i+10})`}}></div>
                         ))}
                      </div>
                    </div>
                  </div>
                </div>

                <motion.div 
                  
                  
                  className="absolute -top-6 -right-6 bg-white p-3 rounded-xl shadow-lg border border-slate-100 transform rotate-6"
                >
                  <div className="flex items-center gap-2">
                    <div className="bg-accent/20 p-2 rounded-lg text-accent-foreground">
                      <Star size={20} fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avaliação</p>
                      <p className="text-sm font-bold">5.0 Estrelas</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      {/* 2. Pain Points */}
      <AnimatedSection background="light" className="border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-slate-800">
              Seja sincera... <br/>
              <span className="text-destructive">Você já passou por isso no início do ano letivo?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
             {[
               { icon: Calendar, text: "Janeiro chegando e você ainda sem nada pronto" },
               { icon: School, text: "Volta às aulas batendo na porta" },
               { icon: FileCheck, text: "Atividades para preparar em cima da hora" },
               { icon: AlertCircle, text: "Noites cansativas e pouco tempo para organizar tudo" }
             ].map((item, i) => (
               <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4">
                 <div className="bg-red-50 p-3 rounded-lg text-red-500">
                   <item.icon size={24} />
                 </div>
                 <p className="text-lg text-slate-700 font-medium pt-1">{item.text}</p>
               </div>
             ))}
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-primary shadow-lg max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl text-center font-handwriting text-primary font-bold">
              "O problema não é falta de dedicação. É falta de tempo e excesso de tarefas."
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/* 3. Opportunity */}
      <AnimatedSection background="white">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 md:order-1">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-1">
                <img loading="lazy" width={1024} height={1024}
                  src="https://i.ibb.co/2r15xbH/Gemini-Generated-Image-isdlm3isdlm3isdl.png" 
                  alt="Relaxamento nas férias" 
                  className="w-full h-auto object-cover"
                />
             </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full font-bold text-sm mb-4">
              A VIRADA DE CHAVE
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-slate-800">
              Quem se organiza no final do ano...
            </h2>
            <div className="space-y-6">
              {[
                { title: "Começa o próximo ano mais tranquila", desc: "Sem aquela ansiedade do primeiro dia de aula." },
                { title: "Evita o estresse da primeira semana", desc: "Tudo já está impresso e planejado." },
                { title: "Consegue aproveitar melhor as férias", desc: "Descanse de verdade sabendo que o trabalho duro já foi feito." }
              ].map((benefit, i) => (
                <div key={i} className="flex gap-4">
                   <div className="mt-1 bg-green-50 w-10 h-10 rounded-full flex items-center justify-center text-green-600 flex-shrink-0 border border-green-100">
                     <Check size={20} strokeWidth={3} />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-slate-800">{benefit.title}</h3>
                     <p className="text-slate-600">{benefit.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
      {/* 4. Solution Presentation */}
      <Section background="primary" className="text-center">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-4xl mx-auto"
         >
           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
             KIT PROFESSOR PREPARADO 2026
           </h2>
           <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-3xl mx-auto">
             Um kit de atividades organizado especialmente para o ano letivo de 2026, pensado para: <br/>
             <span className="font-bold text-white">Professoras, Mães educadoras e Reforço escolar.</span>
           </p>
           
           <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 inline-block">
             <p className="text-2xl md:text-3xl font-handwriting font-bold text-accent">
               Tudo já está pronto. Você só imprime e aplica.
             </p>
           </div>
         </motion.div>
      </Section>
      {/* What you will receive - Compact Carousel */}
      <AnimatedSection background="white" className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              O que você vai receber
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto">
              Confira os detalhes de cada material incluído no seu kit.
            </p>
          </div>

          <div className="relative group max-w-sm sm:max-w-md mx-auto">
            <div className="relative flex gap-3 sm:gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar scroll-smooth px-4 sm:px-0" id="compact-carousel">
              {[
                { url: "https://i.ibb.co/7NQshh0R/dentro-do-kit-1.png", title: "Conteúdo do Kit" },
                { url: "https://i.ibb.co/nNWP7SVt/Captura-de-Tela-48.png", title: "Kit Completo 2026" },
                { url: "https://i.ibb.co/QjYmtqhP/Captura-de-Tela-47.png", title: "Atividades Inéditas" },
                { url: "https://i.ibb.co/FLd4NtcW/Captura-de-Tela-46.png", title: "Material de Apoio" },
                { url: "https://i.ibb.co/yc80MgjM/Captura-de-Tela-49.png", title: "Materiais Adicionais" },
                { url: "https://i.ibb.co/PGBzYhNH/Captura-de-Tela-50.png", title: "Conteúdo Extra" },
                { url: "https://i.ibb.co/0pybj5DL/Captura-de-Tela-51.png", title: "Recursos Complementares" },
                { url: "https://i.ibb.co/hxj1C2CW/Captura-de-Tela-52.png", title: "Mais Materiais" },
              ].map((item, i) => (
                <div key={i} className="min-w-full snap-center px-1">
                  <div className="bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden">
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
                      <img loading="lazy" width={1024} height={768}
                        src={item.url} 
                        alt={item.title}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>
                    <div className="p-3 text-center bg-slate-50/50">
                      <p className="font-bold text-xs text-slate-800 tracking-tight uppercase">{item.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Navigation */}
            <div className="absolute -left-2 sm:-left-4 -right-2 sm:-right-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none px-2 sm:px-0">
              <Button 
                variant="ghost" 
                size="icon" 
                className="pointer-events-auto h-8 w-8 bg-white/90 backdrop-blur-sm rounded-full shadow-md border border-slate-100 hover:bg-white transition-all hidden sm:flex"
                aria-label="Material anterior"
                onClick={() => document.getElementById('compact-carousel')?.scrollBy({ left: -300, behavior: 'smooth' })}
              >
                <ChevronLeft size={16} className="text-slate-600" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="pointer-events-auto h-8 w-8 bg-white/90 backdrop-blur-sm rounded-full shadow-md border border-slate-100 hover:bg-white transition-all hidden sm:flex"
                aria-label="Próximo material"
                onClick={() => document.getElementById('compact-carousel')?.scrollBy({ left: 300, behavior: 'smooth' })}
              >
                <ChevronRight size={16} className="text-slate-600" />
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection background="light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">O que você vai receber?</h2>
            <p className="text-slate-600 text-base sm:text-lg">Materiais completos e editáveis para facilitar sua vida</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-8 -mt-8"></div>
              
              <div className="w-14 h-14 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mb-6">
                <BookOpen size={28} />
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-slate-800">Itens do Kit</h3>
              <ul className="space-y-4">
                {[
                  "Kit Completo (1º ao 5º ano)",
                  "Acesso vitalício",
                  "PDFs prontos para imprimir",
                  "Acesso imediato"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="text-primary flex-shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -mr-8 -mt-8"></div>
              
              <div className="w-14 h-14 bg-orange-100 text-accent rounded-2xl flex items-center justify-center mb-6">
                <Star size={28} fill="currentColor" />
              </div>
              
              <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-slate-800">Bônus Grátis</h3>
                 <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Incluso</span>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Planejador semanal 2026",
                  "Atividades diagnósticas (primeira semana)",
                  "Calendário escolar editável 2026"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="text-accent flex-shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">
                      <span className="text-orange-600 font-bold text-[10px] uppercase mr-1.5 bg-orange-100 px-1.5 py-0.5 rounded">Bônus Grátis</span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>
      {/* 6. Target Audience */}
      <Section background="white">
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-slate-800">PARA QUEM É ESSE KIT?</h2>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "É professora do ensino fundamental",
              "É mãe e acompanha o aprendizado do filho",
              "Trabalha com reforço escolar",
              "Quer começar 2026 com tudo organizado"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {i + 1}
                </div>
                <span className="font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
      {/* 6.5. Why This Kit Works */}
      <AnimatedSection background="light" className="border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              POR QUE ESSE KIT FUNCIONA?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              "Pensado especificamente para o ano letivo de 2026",
              "Economiza horas de planejamento",
              "Reduz o estresse da volta às aulas",
              "Ajuda você a começar o ano com mais segurança"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center text-primary flex-shrink-0 border border-primary/20">
                  <Check size={18} strokeWidth={3} />
                </div>
                <p className="text-lg text-slate-700 font-medium">{item}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 max-w-2xl mx-auto">
            <p className="text-xl md:text-2xl text-center font-handwriting text-primary font-bold">
              "Planejar antes muda tudo."
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/* 6.7. Special Offer */}
      <Section background="white" className="border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 mb-8">
              Oferta especial de planejamento antecipado para 2026
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 md:p-10 border-2 border-destructive/20 max-w-2xl mx-auto">
            <p className="text-lg font-bold text-slate-800 mb-6">
              Esse valor promocional é exclusivo para quem:
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Planeja com antecedência",
                "Quer descansar nas férias",
                "Não quer sofrer em janeiro"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <p className="text-lg text-slate-700 font-medium">{item}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-100">
              <p className="text-lg md:text-xl text-center font-handwriting text-destructive font-bold">
                "Quem deixa para depois, paga com estresse."
              </p>
            </div>
          </div>
        </div>
      </Section>
      {/* 6.9. Choose Your Option */}
      <AnimatedSection background="white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-10">
            ESCOLHA A MELHOR OPÇÃO PARA VOCÊ
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-base sm:text-lg text-slate-700">
            <p>
              Quer apenas o essencial? R$10 resolve.
            </p>
            <p>
              💡 Quer começar 2026 com organização e tranquilidade? R$29,90 é a melhor opção.
            </p>
            <p className="font-semibold text-slate-800">
              👉 O Kit Completo 2026 é o mais escolhido.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/* 7. Pricing Options */}
      <Section id="pricing" background="light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 mb-4">Escolha o melhor para você</h2>
            <p className="text-slate-600">Invista na sua tranquilidade por um valor simbólico</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Option 1: Basic */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200 relative"
            >
              <h3 className="text-xl font-bold text-slate-500 mb-2 uppercase tracking-wide">Acesso Essencial</h3>
              <div className="flex items-baseline gap-3 mb-6">
                <div>
                  <span className="text-sm text-slate-700 line-through decoration-red-500 decoration-2">R$ 49,90</span>
                  <div className="text-4xl sm:text-5xl font-bold text-slate-900">R$ 10,00</div>
                </div>
                <span className="bg-red-500 text-white px-3 py-1 rounded-lg font-bold text-sm">-80%</span>
              </div>
              
              <p className="text-slate-600 mb-8 min-h-[48px] text-sm sm:text-base">
                Ideal para quem quer começar 2026 organizada gastando pouco.
              </p>

              <div className="space-y-4 mb-8">
                <div className="space-y-3">
                  {[
                    "Kit Completo (1º ao 5º ano)",
                    "Acesso vitalício",
                    "PDFs prontos para imprimir",
                    "Acesso imediato",
                    "Planejador + Calendário 2026",
                    "Acesso digital",
                    "WhatsApp do suporte",
                    "Templates prontos para imprimir",
                    { text: "Planejador semanal 2026", isBonus: true },
                    { text: "Atividades diagnósticas (primeira semana)", isBonus: true },
                    { text: "Calendário escolar editável 2026", isBonus: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700 font-medium text-sm sm:text-base">
                        {typeof item === 'string' ? item : (
                          <>
                            <span className="text-orange-600 font-bold text-[10px] uppercase mr-1.5 bg-orange-100 px-1.5 py-0.5 rounded">Bônus Grátis</span>
                            {item.text}
                          </>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={() => handlePurchase("Kit Essencial", "R$ 10,00")}
                variant="default" 
                size="lg"
                className="w-full text-base sm:text-lg bg-green-600 hover:bg-green-700 text-white border-0 transition-transform hover:scale-105 active:scale-95 py-6 sm:py-7"
              >Quero o Essencial</Button>
            </motion.div>

            {/* Option 2: Premium (Highlighted) */}
            <motion.div 
              whileHover={{ y: -12 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-primary relative transform md:scale-105 z-10 mt-8 md:mt-0"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1 rounded-full text-sm font-bold uppercase tracking-widest shadow-lg">
                O mais escolhido
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-2 uppercase tracking-wide">Kit Completo 2026</h3>
              <div className="flex items-baseline gap-3 mb-6">
                <div>
                  <span className="text-sm text-slate-700 line-through decoration-red-500 decoration-2">R$ 97,00</span>
                  <div className="text-4xl sm:text-6xl font-bold text-slate-900">R$ 29,90</div>
                </div>
                <div className="flex flex-col">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">PROMO</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Lote 1</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="space-y-3">
                  {[
                    "Kit Completo (1º ao 5º ano)",
                    "Acesso vitalício",
                    "PDFs prontos para imprimir",
                    "Acesso imediato",
                    "Planejador + Calendário 2026",
                    "Acesso digital",
                    "WhatsApp do suporte",
                    "Templates prontos para imprimir",
                    { text: "Planejador semanal 2026", isBonus: true },
                    { text: "Atividades diagnósticas (primeira semana)", isBonus: true },
                    { text: "Calendário escolar editável 2026", isBonus: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700 font-medium text-sm sm:text-base">
                        {typeof item === 'string' ? item : (
                          <>
                            <span className="text-orange-600 font-bold text-[10px] uppercase mr-1.5 bg-orange-100 px-1.5 py-0.5 rounded">Bônus Grátis</span>
                            {item.text}
                          </>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Bônus Exclusivos</p>
                  <div className="space-y-3">
                    {[
                      "Apostila atividades alfabetização",
                      "Atividades adaptadas 2º Ano",
                      "Caderno Alunos Não Leitores",
                      "5º Ano atividades não presenciais"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 bg-orange-50/50 p-2 rounded-lg border border-orange-100/50">
                        <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center text-white shrink-0">
                          <Star size={10} fill="currentColor" />
                        </div>
                        <span className="text-slate-800 font-bold text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => handlePurchase("Kit Completo", "R$ 29,90")}
                variant="default" 
                size="lg"
                className="w-full text-base sm:text-lg shadow-primary/30 bg-green-600 hover:bg-green-700 text-white border-0 transition-transform hover:scale-105 active:scale-95 py-6 sm:py-7"
              >Quero o Kit Completo</Button>
            </motion.div>
          </div>
        </div>
      </Section>
      {/* 7.5. Testimonials */}
      <AnimatedSection background="light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              O que professoras e mães dizem
            </h2>
            <p className="text-slate-600 text-lg">
              Histórias reais de quem já começou 2026 preparado
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                text: "Este kit salvou meu ano. Vou começar 2026 organizada e tive mais tempo para as crianças. Recomendo!",
                author: "Professora Ana",
                role: "Ensino Fundamental",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
              },
              {
                text: "Planejei tudo antes das férias e vou passar janeiro tranquila. Não vou ter aquele caos de última hora.",
                author: "Mãe Carla",
                role: "Mãe de 2 filhos",
                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop"
              },
              {
                text: "Vale muito a pena. Os materiais são prontos para usar e economiza horas de planejamento.",
                author: "Professora Marina",
                role: "Ensino Fundamental",
                avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, star) => (
                    <div key={star} className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">★</span>
                    </div>
                  ))}
                </div>
                <p className="text-slate-700 mb-8 italic leading-relaxed text-sm sm:text-base">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 sm:h-12 sm:w-12 border-2 border-primary/10">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                    <AvatarFallback className="bg-primary/5 text-primary font-bold">
                      {testimonial.author[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-slate-900 text-sm sm:text-base">{testimonial.author}</p>
                    <p className="text-xs sm:text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
      {/* 8. Guarantee */}
      <Section background="white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={40} />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-slate-800">RISCO ZERO PARA VOCÊ</h3>
          <p className="text-lg text-slate-600 mb-8">
            Você tem <span className="font-bold text-slate-800">7 dias de garantia incondicional</span>. 
            Se o material não fizer sentido para você ou não for o que esperava, 
            devolvemos 100% do seu dinheiro sem perguntas.
          </p>
          <div className="h-1 w-24 bg-slate-100 mx-auto rounded-full"></div>
        </div>
      </Section>
      {/* FAQ Section moved to bottom */}
      <div className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-8 justify-center">
            <div className="h-px flex-1 bg-slate-200"></div>
            <h2 className="text-2xl font-bold text-slate-800">Dúvidas Frequentes</h2>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-slate-200">
              <AccordionTrigger className="text-left font-bold text-slate-700 hover:no-underline py-4">O que vou receber no Kit?</AccordionTrigger>
              <AccordionContent className="text-slate-600 pb-4">
                Você receberá atividades de Português e Matemática (1º ao 5º ano), além de bônus exclusivos como o Planejador e Calendário 2026.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-slate-200">
              <AccordionTrigger className="text-left font-bold text-slate-700 hover:no-underline py-4">Como recebo o acesso?</AccordionTrigger>
              <AccordionContent className="text-slate-600 pb-4">
                O acesso é imediate! Assim que o pagamento for confirmado, você recebe os links no seu e-mail e WhatsApp.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-slate-200">
              <AccordionTrigger className="text-left font-bold text-slate-700 hover:no-underline py-4">O material é atualizado para 2026?</AccordionTrigger>
              <AccordionContent className="text-slate-600 pb-4">
                Sim! Todo o conteúdo foi revisado e organizado especificamente para o ano letivo de 2026.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
      {/* 9. Final CTA */}
      <Section background="dark" className="text-center py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-8 text-white">
            Quero começar 2026 preparada
          </h2>
          <p className="text-slate-400 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Não deixe para a última hora. Garanta sua tranquilidade e organização agora mesmo.
          </p>
          
          <Button 
            onClick={scrollToPricing}
            variant="cta" 
            size="lg"
            className="w-full md:w-auto px-8 md:px-12 py-6 md:py-8 text-lg md:text-xl font-bold rounded-2xl"
          >Garantir meu Kit Professor Preparado </Button>
          
          <div className="mt-8 flex items-center justify-center gap-4 text-sm text-slate-400">
             <div className="flex items-center gap-1">
               <ShieldCheck size={14} /> Compra Segura
             </div>
             <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
             <div className="flex items-center gap-1">
               <Download size={14} /> Acesso Imediato
             </div>
          </div>
        </div>
      </Section>
      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 text-center text-slate-500 text-sm">
        <div className="container mx-auto px-4">
          <p className="mb-4">&copy; 2025 Kit Professor Preparado. Todos os direitos reservados.</p>
        </div>
      </footer>
      <Dialog open={showUpsell} onOpenChange={setShowUpsell}>
        <DialogContent className="sm:max-w-[425px] border-primary/20 bg-white">
          <DialogHeader>
            <div className="mx-auto w-12 h-12 bg-orange-100 text-accent rounded-full flex items-center justify-center mb-4">
              <Star size={24} fill="currentColor" />
            </div>
            <DialogTitle className="text-2xl font-bold text-slate-900 text-center">OFERTA ESPECIAL!</DialogTitle>
            <DialogDescription className="text-lg text-slate-600 text-center pt-2">
              Por apenas <span className="font-bold text-slate-900">R$ 14,90</span>, você leva o kit essencial e também recebe <span className="text-accent font-bold">TODOS os bônus exclusivos</span>.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-3">
            {[
              "Apostila atividades alfabetização",
              "Atividades adaptadas 2º Ano",
              "Caderno Alunos Não Leitores",
              "5º Ano atividades não presenciais"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-orange-50 p-2 rounded-lg border border-orange-100">
                <Star size={14} className="text-accent" fill="currentColor" />
                <span className="text-sm font-bold text-slate-800">{item}</span>
              </div>
            ))}
          </div>
          <DialogFooter className="flex flex-col gap-3 sm:flex-col sm:space-x-0">
            <Button 
              onClick={() => handlePurchase("Oferta Especial", "R$ 14,90")}
              variant="default" 
              size="lg"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-12"
            >Quero essa oferta</Button>
            <Button 
              onClick={confirmEssencial}
              variant="ghost" 
              className="w-full text-slate-500 hover:text-slate-700"
            >Quero a oferta de 10 reais</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
