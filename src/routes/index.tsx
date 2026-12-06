import { useState } from "react";
import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { motion } from "framer-motion";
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
    { title: "Kit Sublimação Natal 2026" },
    { name: "description", content: "Coleção de artes natalinas para sublimação de canecas. Prepare suas vendas de Natal com arquivos PNG prontos." },
    { property: "og:title", content: "Kit Sublimação Natal 2026" },
    { property: "og:description", content: "Artes prontas para imprimir e sublimar. Conheça o Kit Sublimação Natal 2026." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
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
                  <span className="text-sm font-medium text-slate-600">Coleção Especial de Natal 2026</span>
                </div>
                
                <h1 className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.1] tracking-tight">
                  KIT SUBLIMAÇÃO <br/>
                  <span className="text-primary font-handwriting inline-block transform -rotate-2 py-2">NATAL 2026</span>
                </h1>
                
                <p className="text-lg sm:text-xl md:text-2xl text-slate-600 font-semibold mb-4 px-2 md:px-0">
                  Trabalha com sublimação? Prepare-se para as vendas de Natal com centenas de artes prontas para suas canecas!
                </p>
                
                <p className="text-lg text-slate-500 mb-8 max-w-xl mx-auto md:mx-0">
                  Aproveite a temporada de presentes personalizados sem perder horas criando estampas do zero ou deixar suas encomendas para a última hora.
                </p>

                <div className="flex flex-col gap-3 mb-8 max-w-md mx-auto md:mx-0">
                  {[
                    "Coleção especial de Natal 2026",
                    "+300 artes natalinas no kit completo",
                    "Ideal para quem trabalha com canecas personalizadas",
                    "Tudo pronto para imprimir e sublimar"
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
                  className="w-full md:w-auto min-h-14 h-auto whitespace-normal py-4 px-5"
                >
                  PREPARAR MINHAS VENDAS DE NATAL
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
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
              Seja sincero... <br/>
              <span className="text-destructive">Você já passou por isso durante as vendas de fim de ano?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
             {[
               { icon: Calendar, text: "O Natal chegando e você ainda sem artes prontas." },
               { icon: School, text: "Clientes pedindo modelos diferentes e personalizados." },
               { icon: FileCheck, text: "Horas procurando ou criando estampas na internet." },
               { icon: AlertCircle, text: "Encomendas de última hora e pouco tempo para produzir." },
               { icon: ShoppingBag, text: "Dificuldade para montar um catálogo bonito e atrativo." }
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
              "O problema não é falta de criatividade. É falta de tempo e de materiais prontos para atender seus clientes."
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/* 3. Opportunity */}
      <AnimatedSection background="white">
        <div className="grid gap-12 items-center max-w-4xl mx-auto">
          <div className="order-1 md:order-2">
            <div className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full font-bold text-sm mb-4">
              A VIRADA DE CHAVE
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-slate-800">
              Quem se prepara para as vendas de Natal...
            </h2>
            <div className="space-y-6">
              {[
                {"title": "Tem mais opções para oferecer aos clientes", "desc": "Uma coleção variada de estampas para diferentes gostos e estilos."},
                {"title": "Economiza horas de trabalho", "desc": "Sem precisar criar cada arte do zero ou perder tempo procurando modelos."},
                {"title": "Consegue atender encomendas com mais agilidade", "desc": "Tenha suas artes organizadas e prontas para utilizar quando os pedidos chegarem."},
                {"title": "Aproveita melhor as oportunidades do Natal", "desc": "Mais tempo para produzir, divulgar e atender seus clientes durante essa temporada."},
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
             KIT SUBLIMAÇÃO NATAL 2026
           </h2>
           <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-3xl mx-auto">
             Uma coleção de artes natalinas desenvolvida especialmente para quem deseja aproveitar as vendas de fim de ano com praticidade e variedade. Pensada para: <br/>
             <span className="font-bold text-white">Sublimadores, artesãos, profissionais de personalizados e empreendedores criativos.</span>
           </p>
           
           <p className="text-lg text-blue-100 mb-8">São centenas de estampas com diferentes estilos natalinos para você transformar canecas comuns em lindos presentes personalizados.</p>
           <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 inline-block">
             <p className="text-2xl md:text-3xl font-handwriting font-bold text-accent">
               As artes já estão prontas. Você só precisa preparar a impressão e sublimar!
             </p>
           </div>
         </motion.div>
      </Section>
      {/* What you will receive - Compact Carousel */}
      <AnimatedSection background="white" className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Veja o que você vai receber
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto">
              Confira alguns dos modelos disponíveis dentro da nossa coleção especial de Natal.
            </p>
          </div>

          <div className="relative group max-w-sm sm:max-w-md mx-auto">
            <div className="relative flex gap-3 sm:gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar scroll-smooth px-4 sm:px-0" id="compact-carousel">
              {[
                {"title": "Artes de Natal Tradicional", "description": "Estampas com Papai Noel, renas, bonecos de neve, árvores e outros elementos clássicos do Natal."},
                {"title": "Artes de Natal Cristão", "description": "Modelos com mensagens de fé, nascimento de Jesus, esperança e significado do Natal."},
                {"title": "Artes de Natal Elegante", "description": "Estampas sofisticadas, delicadas e minimalistas para presentes especiais."},
                {"title": "Artes de Natal Divertido", "description": "Modelos criativos, personagens e frases divertidas para diferentes públicos."},
                {"title": "Artes para Presentear a Família", "description": "Estampas especiais para mães, pais, avós, amigos e pessoas queridas."},
                {"title": "Artes para Presentes Corporativos", "description": "Modelos natalinos para empresas, clientes, colaboradores e confraternizações."},
              ].map((item, i) => (
                <div key={i} className="min-w-full snap-center px-1">
                  <div className="bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-8 min-h-48 flex items-center justify-center bg-slate-50">
                      <p className="text-slate-600 text-center">{item.description}</p>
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
      <div className="text-center px-4 pb-12"><h3 className="text-2xl font-bold mb-3">E muito mais!</h3><p>Uma coleção completa para renovar seu catálogo e oferecer diferentes opções aos seus clientes neste Natal.</p></div>
      <AnimatedSection background="light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">O que você vai receber?</h2>
            <p className="text-slate-600 text-base sm:text-lg">Artes prontas para facilitar sua produção e economizar seu tempo.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-8 -mt-8"></div>
              
              <div className="w-14 h-14 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mb-6">
                <BookOpen size={28} />
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-slate-800">Itens do Kit Completo</h3>
              <ul className="space-y-4">
                {[
                  "+300 artes exclusivas da coleção",
                  "Arquivos digitais em PNG de alta resolução",
                  "Estampas organizadas por categoria",
                  "Modelos para canecas personalizadas",
                  "Artes com diferentes estilos natalinos",
                  "Permissão para comercializar os produtos físicos produzidos com as artes",
                  "Acesso vitalício",
                  "Acesso imediato após a confirmação do pagamento"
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
                 <h3 className="text-2xl font-bold text-slate-800">Bônus Especiais</h3>
                 <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Incluso</span>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Mockups profissionais de canecas",
                  "Catálogo editável no Canva",
                  "Artes especiais de Réveillon",
                  "Embalagens natalinas para canecas"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="text-accent flex-shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">
                      <span className="text-orange-600 font-bold text-[10px] uppercase mr-1.5 bg-orange-100 px-1.5 py-0.5 rounded">Bônus Especiais</span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>
      <Section background="white"><div className="max-w-6xl mx-auto"><h2 className="text-3xl font-bold text-center mb-4">E você ainda recebe bônus especiais!</h2><p className="text-center text-slate-600 mb-10">Materiais complementares para ajudar você a divulgar seus produtos e aproveitar as vendas de fim de ano.</p><div className="grid md:grid-cols-2 gap-8">{[{"title": "BÔNUS 01 — Mockups profissionais de canecas", "description": "Apresente suas estampas aos clientes sem precisar produzir fisicamente cada modelo antes da venda."}, {"title": "BÔNUS 02 — Catálogo editável no Canva", "description": "Organize suas canecas, adicione seus preços e apresente seus produtos de maneira profissional."}, {"title": "BÔNUS 03 — Artes especiais de Réveillon", "description": "Continue oferecendo produtos personalizados mesmo depois do Natal, aproveitando as comemorações de Ano-Novo."}, {"title": "BÔNUS 04 — Embalagens natalinas para canecas", "description": "Moldes para imprimir, recortar e montar embalagens especiais, deixando seus presentes ainda mais atrativos."}].map(item => <div key={item.title} className="bg-slate-50 p-8 rounded-2xl"><h3 className="text-xl font-bold mb-3">{item.title}</h3><p className="text-slate-600">{item.description}</p></div>)}</div></div></Section>
      {/* 6. Target Audience */}
      <Section background="white">
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-slate-800">PARA QUEM É ESSE KIT?</h2>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "Trabalha com sublimação de canecas personalizadas.",
              "É artesão ou empreendedor no mercado de personalizados.",
              "Possui uma gráfica, loja de presentes ou trabalha com brindes personalizados.",
              "Quer economizar tempo e aproveitar as oportunidades de vendas deste Natal."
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
              "Desenvolvido especialmente para a temporada de Natal.",
              "Economiza horas de criação e pesquisa de estampas.",
              "Oferece variedade para atender diferentes perfis de clientes.",
              "Facilita a montagem do seu catálogo natalino.",
              "Ajuda você a produzir e atender encomendas com mais agilidade."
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
              "Enquanto você perde tempo criando uma estampa, poderia estar produzindo sua próxima encomenda."
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/* 6.7. Special Offer */}
      <Section background="white" className="border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 mb-8">
              Oferta especial de Natal 2026
            </p><p className="text-slate-600">O Natal está chegando, e este é o momento de preparar suas artes, atualizar seu catálogo e divulgar seus produtos.</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 md:p-10 border-2 border-destructive/20 max-w-2xl mx-auto">
            <p className="text-lg font-bold text-slate-800 mb-6">
              Essa condição especial foi pensada para quem:
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Quer aproveitar a temporada de presentes personalizados.",
                "Precisa de artes prontas para atender seus clientes.",
                "Deseja economizar tempo durante a correria de fim de ano.",
                "Não quer deixar suas encomendas para a última hora."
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
                "Quem prepara suas artes agora tem mais tempo para produzir quando os pedidos chegarem."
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
              Quer apenas o essencial para começar a produzir suas canecas natalinas? R$ 10,00 resolve.
            </p>
            <p>
              💡 Quer uma coleção completa, com muito mais estampas e materiais para divulgar seus produtos? R$ 29,90 é a melhor opção.
            </p>
            <p className="font-semibold text-slate-800">
              👉 O Kit Completo de Natal oferece mais variedade e benefícios para o seu negócio.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/* 7. Pricing Options */}
      <Section id="pricing" background="light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 mb-4">Escolha o melhor para você</h2>
            <p className="text-slate-600">Invista na preparação das suas vendas de Natal por um valor acessível.</p>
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
                  <div className="text-4xl sm:text-5xl font-bold text-slate-900">R$ 10,00</div><p className="text-sm text-slate-500 mt-2">Pagamento único</p>
                </div>
              </div>
              
              <p className="text-slate-600 mb-8 min-h-[48px] text-sm sm:text-base">
                Ideal para quem deseja começar a produzir canecas natalinas gastando pouco.
              </p>

              <div className="space-y-4 mb-8">
                <div className="space-y-3">
                  {[
                    "100 artes natalinas",
                    "Arquivos PNG em alta resolução",
                    "Artes prontas para sublimação",
                    "Permissão para venda dos produtos físicos",
                    "Acesso imediato",
                    "Acesso vitalício"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700 font-medium text-sm sm:text-base">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="space-y-3 mb-8 text-slate-400">{["Coleção completa com +300 artes", "Mockups profissionais", "Catálogo editável no Canva", "Artes especiais de Réveillon", "Embalagens natalinas"].map(item => <li key={item} className="flex gap-3"><span aria-label="Não incluso">✕</span>{item}</li>)}</ul>
              <Button 
                onClick={() => handlePurchase("Kit Essencial", "R$ 10,00")}
                variant="default" 
                size="lg"
                className="w-full text-base sm:text-lg bg-green-600 hover:bg-green-700 text-white border-0 transition-transform hover:scale-105 active:scale-95 py-6 sm:py-7"
              >QUERO O ESSENCIAL</Button>
            </motion.div>

            {/* Option 2: Premium (Highlighted) */}
            <motion.div 
              whileHover={{ y: -12 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-primary relative transform md:scale-105 z-10 mt-8 md:mt-0"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1 rounded-full text-sm font-bold uppercase tracking-widest shadow-lg">
                MELHOR CUSTO-BENEFÍCIO
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-2 uppercase tracking-wide">KIT COMPLETO NATAL 2026</h3><p className="text-slate-600 mb-6">Tudo o que você precisa para renovar seu catálogo de canecas e preparar suas vendas de fim de ano.</p>
              <div className="flex items-baseline gap-3 mb-6">
                <div>
                  <div className="text-4xl sm:text-6xl font-bold text-slate-900">R$ 29,90</div><p className="text-sm text-slate-500 mt-2">Pagamento único</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="space-y-3">
                  {[
                    "+300 artes natalinas",
                    "Todas as categorias de estampas",
                    "Arquivos PNG em alta resolução",
                    "Artes prontas para sublimação",
                    "Permissão para venda dos produtos físicos",
                    "Acesso imediato",
                    "Acesso vitalício"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700 font-medium text-sm sm:text-base">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-3">BÔNUS EXCLUSIVOS INCLUSOS</p>
                  <div className="space-y-3">
                    {[
                      "Mockups profissionais de canecas",
                      "Catálogo editável no Canva",
                      "Artes especiais de Réveillon",
                      "Embalagens natalinas para canecas"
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
              >QUERO O KIT COMPLETO</Button><p className="text-center text-xs text-slate-500 mt-4">🔒 Compra segura • Pagamento único • Produto digital</p>
            </motion.div>
          </div>
        </div>
      </Section>
      {/* Verified customer testimonials will be added when supplied. */}
      {/* 8. Guarantee */}
      <Section background="white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={40} />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-slate-800">RISCO ZERO PARA VOCÊ</h3>
          <h4 className="text-xl font-bold mb-4">7 dias de garantia incondicional</h4>
          <p className="text-lg text-slate-600 mb-4">Você tem 7 dias para conhecer nossa coleção de artes natalinas.</p>
          <p className="text-lg text-slate-600 mb-4">Se o material não fizer sentido para você ou não for o que esperava, basta solicitar o reembolso dentro desse prazo e devolveremos 100% do valor pago.</p>
          <p className="font-bold mb-8">Sua compra está protegida.</p>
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
          <Accordion type="single" collapsible className="w-full">{[{"question": "O que vou receber?", "answer": "Você receberá uma coleção digital de artes natalinas para sublimação de canecas, organizada de acordo com o plano escolhido."}, {"question": "Como recebo o acesso?", "answer": "Após a confirmação do pagamento, você receberá as instruções para acessar e baixar todos os materiais adquiridos."}, {"question": "Vou receber canecas físicas?", "answer": "Não. Este é um produto 100% digital. Você receberá os arquivos das artes para utilizar na produção das suas próprias canecas."}, {"question": "Posso vender as canecas produzidas com essas artes?", "answer": "Sim! Você poderá utilizar as artes para produzir e comercializar seus produtos físicos. Não é permitida a revenda ou distribuição dos arquivos digitais."}, {"question": "Preciso saber criar artes?", "answer": "Não. As estampas já estão prontas. Você precisará apenas preparar a impressão de acordo com as dimensões da sua caneca e realizar o processo de sublimação."}, {"question": "Qual é o formato dos arquivos?", "answer": "As estampas são disponibilizadas em PNG de alta resolução."}, {"question": "Preciso pagar mensalidade?", "answer": "Não! O pagamento é único e você terá acesso vitalício aos materiais adquiridos."}, {"question": "Posso utilizar as artes depois do Natal?", "answer": "Sim! Você poderá guardar os arquivos e utilizá-los novamente nas próximas temporadas natalinas."}].map((item, i) => <AccordionItem key={item.question} value={`item-${i}`} className="border-slate-200"><AccordionTrigger className="text-left font-bold text-slate-700 hover:no-underline py-4">{item.question}</AccordionTrigger><AccordionContent className="text-slate-600 pb-4">{item.answer}</AccordionContent></AccordionItem>)}</Accordion>
        </div>
      </div>
      {/* 9. Final CTA */}
      <Section background="dark" className="text-center py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-8 text-white">
            Prepare suas vendas de Natal hoje mesmo!
          </h2>
          <p className="text-slate-400 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Não deixe para procurar estampas quando as encomendas começarem a chegar. Garanta sua coleção natalina, atualize seu catálogo e tenha mais tempo para focar na produção e no atendimento dos seus clientes.
          </p>
          
          <Button 
            onClick={scrollToPricing}
            variant="cta" 
            size="lg"
            className="w-full md:w-auto h-auto whitespace-normal px-8 md:px-12 py-6 md:py-8 text-lg md:text-xl font-bold rounded-2xl"
          >GARANTIR MEU KIT SUBLIMAÇÃO NATAL</Button>
          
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
          <p className="mb-4">&copy; 2026 Kit Sublimação Natal. Todos os direitos reservados.</p>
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
              "Mockups profissionais de canecas",
              "Catálogo editável no Canva",
              "Artes especiais de Réveillon",
              "Embalagens natalinas para canecas"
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
