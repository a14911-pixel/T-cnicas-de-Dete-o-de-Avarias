import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Zap, 
  Thermometer, 
  HardDrive, 
  Cpu, 
  AlertTriangle, 
  CheckCircle,
  ChevronRight,
  Shield,
  Wrench,
  BarChart3
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">DetecçãoAVARIAS</h1>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#tecnicas" className="text-foreground hover:text-primary transition-colors">Técnicas</a>
            <a href="#ferramentas" className="text-foreground hover:text-primary transition-colors">Ferramentas</a>
            <a href="#faq" className="text-foreground hover:text-primary transition-colors">FAQ</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-screen bg-cover bg-center overflow-hidden">
        <img 
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663200415586/aj9tKpFkfdBo82k5vf4X3Q/hero-diagnostico-9UrR3pCQMVNAyJGrGj5xVL.webp"
          alt="Diagnóstico de Computador"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-start">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Deteção de Avarias em Computadores
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Aprenda as técnicas essenciais para diagnosticar e resolver problemas de hardware e software
            </p>
            <Button className="bg-secondary text-secondary-foreground hover:opacity-90 px-6 py-3 rounded-lg font-semibold">
              Começar Agora <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-bold text-primary mb-2">Por Que Detetar Avarias Cedo?</h2>
          <p className="text-lg text-foreground mb-6 leading-relaxed">
            A deteção precoce de avarias em computadores é fundamental para garantir a longevidade, desempenho e segurança do seu equipamento. Quando os problemas são identificados rapidamente, é possível evitar perda de dados, reparações caras e tempos de paragem prolongados.
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            Este guia apresenta as principais metodologias, ferramentas e técnicas utilizadas por profissionais de informática para identificar e resolver problemas antes que causem danos irreparáveis.
          </p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 px-4">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-12">Benefícios da Deteção Ativa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: HardDrive, title: "Prevenção de Perda de Dados", desc: "Identificação precoce de problemas de disco rígido" },
              { icon: Thermometer, title: "Aumento de Longevidade", desc: "Manutenção preventiva prolonga a vida útil" },
              { icon: BarChart3, title: "Melhoria de Desempenho", desc: "Otimização do sistema através de diagnóstico" },
              { icon: Shield, title: "Segurança Reforçada", desc: "Deteção de infeções e vulnerabilidades" },
              { icon: Wrench, title: "Economia de Custos", desc: "Evita reparações caras e perda de produtividade" },
              { icon: CheckCircle, title: "Tranquilidade", desc: "Confiança no funcionamento estável do sistema" }
            ].map((benefit, idx) => (
              <Card key={idx} className="bg-card text-card-foreground rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-border">
                <benefit.icon className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Techniques Section */}
      <section id="tecnicas" className="py-16 px-4 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-4">Principais Técnicas de Deteção</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Conheça as metodologias mais eficazes para diagnosticar problemas de hardware e software
          </p>
          
          <Tabs defaultValue="sintomas" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="sintomas">Sintomas</TabsTrigger>
              <TabsTrigger value="post">Teste POST</TabsTrigger>
              <TabsTrigger value="gestor">Gestor Tarefas</TabsTrigger>
              <TabsTrigger value="temperatura">Temperatura</TabsTrigger>
            </TabsList>

            <TabsContent value="sintomas" className="space-y-4">
              <Card className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border">
                <h3 className="text-2xl font-semibold text-primary mb-4">Análise de Sintomas e Observação</h3>
                <p className="text-foreground mb-4">
                  A primeira etapa na deteção de avarias é recolher informações sobre os sintomas observados. Uma observação cuidadosa pode revelar muito sobre a natureza do problema.
                </p>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span>Escuta atenta dos sons anormais (buzzing, cliques, ventoinhas ruidosas)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span>Observação de mensagens de erro no ecrã</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span>Verificação de comportamentos anormais (travamentos, reinícios inesperados)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span>Análise de cheiros estranhos (queimado, plástico derretido)</span>
                  </li>
                </ul>
              </Card>
            </TabsContent>

            <TabsContent value="post" className="space-y-4">
              <Card className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border">
                <h3 className="text-2xl font-semibold text-primary mb-4">Teste POST (Power-On Self-Test)</h3>
                <p className="text-foreground mb-4">
                  Teste automático executado durante o arranque do computador que verifica componentes críticos como memória RAM, processador, disco rígido e placa-mãe.
                </p>
                <div className="bg-background p-4 rounded mb-4">
                  <h4 className="font-semibold text-primary mb-3">Códigos de Beep:</h4>
                  <ul className="space-y-2 text-foreground font-mono text-sm">
                    <li><span className="text-accent">1 beep curto</span> - Funcionamento normal</li>
                    <li><span className="text-warning">1 beep longo + 2 curtos</span> - Problema de memória</li>
                    <li><span className="text-destructive">Beeps contínuos</span> - Problema crítico de hardware</li>
                  </ul>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="gestor" className="space-y-4">
              <Card className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border">
                <h3 className="text-2xl font-semibold text-primary mb-4">Gestor de Tarefas (Windows)</h3>
                <p className="text-foreground mb-4">
                  Ferramenta integrada que permite monitorizar o desempenho e processos do sistema em tempo real.
                </p>
                <div className="space-y-3">
                  <div className="bg-background p-3 rounded">
                    <p className="font-semibold text-secondary mb-1">Funcionalidades principais:</p>
                    <p className="text-foreground text-sm">Monitorização de CPU, memória e disco • Análise de processos • Verificação de arranque • Análise de desempenho</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="temperatura" className="space-y-4">
              <Card className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border">
                <h3 className="text-2xl font-semibold text-primary mb-4">Verificação de Temperatura</h3>
                <p className="text-foreground mb-4">
                  Monitorização da temperatura dos componentes para detetar sobreaquecimento, que é uma causa comum de problemas de desempenho e falhas.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-background p-3 rounded">
                    <p className="text-sm font-semibold text-primary">CPU</p>
                    <p className="text-accent text-lg font-bold">30-70°C</p>
                    <p className="text-xs text-muted-foreground">Normal</p>
                  </div>
                  <div className="bg-background p-3 rounded">
                    <p className="text-sm font-semibold text-primary">GPU</p>
                    <p className="text-accent text-lg font-bold">30-80°C</p>
                    <p className="text-xs text-muted-foreground">Normal</p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Hardware Components Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-4">Componentes de Hardware Críticos</h2>
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663200415586/aj9tKpFkfdBo82k5vf4X3Q/hardware-components-L3XtF85Cfi2RFcKNagBX6W.webp"
            alt="Componentes de Hardware"
            className="w-full rounded-lg shadow-lg mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: "Processador (CPU)", issue: "Sobreaquecimento, travamentos, reinícios" },
              { name: "Memória RAM", issue: "Erros de memória, travamentos frequentes" },
              { name: "Disco Rígido/SSD", issue: "Perda de dados, lentidão, falhas de leitura" },
              { name: "Placa Gráfica", issue: "Problemas visuais, artefatos na tela" },
              { name: "Placa-mãe", issue: "Falhas de componentes, não arranca" },
              { name: "Fonte de Alimentação", issue: "Desligamentos aleatórios, instabilidade" }
            ].map((component, idx) => (
              <Card key={idx} className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border">
                <h3 className="font-semibold text-primary mb-2">{component.name}</h3>
                <p className="text-foreground text-sm">{component.issue}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="ferramentas" className="py-16 px-4 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-4">Ferramentas de Diagnóstico Recomendadas</h2>
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663200415586/aj9tKpFkfdBo82k5vf4X3Q/tools-software-igt2KRiUJFwaNZWbEL8jXY.webp"
            alt="Ferramentas de Diagnóstico"
            className="w-full rounded-lg shadow-lg mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Ferramentas Gratuitas</h3>
              <ul className="space-y-3">
                {[
                  "Gestor de Tarefas (Windows)",
                  "Visualizador de Eventos (Windows)",
                  "Monitor de Desempenho (Windows)",
                  "CPU-Z",
                  "GPU-Z",
                  "HWiNFO",
                  "CrystalDiskInfo",
                  "MemTest86"
                ].map((tool, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Ferramentas Premium</h3>
              <ul className="space-y-3">
                {[
                  "AIDA64",
                  "Speccy Pro",
                  "HWiNFO Pro"
                ].map((tool, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic Methodology */}
      <section className="py-16 px-4">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-12">Metodologia de Diagnóstico Estruturada</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: "1", title: "Recolha de Informações", desc: "Descrever o problema com detalhe" },
              { step: "2", title: "Testes Iniciais", desc: "Reiniciar e verificar ligações" },
              { step: "3", title: "Isolamento", desc: "Desativar programas desnecessários" },
              { step: "4", title: "Testes Específicos", desc: "Executar ferramentas apropriadas" },
              { step: "5", title: "Resolução", desc: "Aplicar solução e verificar" }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <Card className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border text-center">
                  <div className="w-12 h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
                {idx < 4 && <ChevronRight className="hidden md:block absolute -right-2 top-1/2 transform -translate-y-1/2 w-6 h-6 text-secondary" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Error Detection Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-4">Deteção de Erros em Tempo Real</h2>
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663200415586/aj9tKpFkfdBo82k5vf4X3Q/error-detection-nZ3EhAiD3xKCWWjEXMs9h.webp"
            alt="Deteção de Erros"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 px-4">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold text-primary text-center mb-12">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {[
              {
                q: "Como sei se meu computador tem um problema de hardware?",
                a: "Sinais comuns incluem travamentos frequentes, reinícios inesperados, sons anormais, sobreaquecimento e mensagens de erro relacionadas com hardware."
              },
              {
                q: "Qual é a temperatura normal de um processador?",
                a: "A temperatura normal varia entre 30-70°C em repouso e até 90°C sob carga máxima, dependendo do modelo específico do processador."
              },
              {
                q: "O que fazer se o computador não arranca?",
                a: "Verifique as ligações de energia, tente o teste POST, escute os códigos de beep, e se necessário, teste componentes individuais."
              },
              {
                q: "Como remover malware do meu computador?",
                a: "Utilize um antivírus atualizado, ferramentas anti-malware especializadas, e se necessário, faça uma limpeza manual de ficheiros suspeitos."
              }
            ].map((item, idx) => (
              <Card key={idx} className="bg-card text-card-foreground rounded-lg p-6 shadow-md border border-border">
                <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-secondary" />
                  {item.q}
                </h3>
                <p className="text-foreground">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Pronto para Diagnosticar Seu Computador?</h2>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto">
            Comece por recolher informações sobre os sintomas e utilize as ferramentas recomendadas para identificar o problema
          </p>
          <Button className="bg-white text-primary hover:opacity-90 px-8 py-3 font-semibold rounded-lg">
            Iniciar Diagnóstico
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-primary mb-4">Sobre</h3>
              <p className="text-muted-foreground text-sm">
                Guia completo sobre técnicas de deteção de avarias em computadores.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-4">Secções</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#tecnicas" className="hover:text-primary transition-colors">Técnicas</a></li>
                <li><a href="#ferramentas" className="hover:text-primary transition-colors">Ferramentas</a></li>
                <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Guias</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tutoriais</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Ferramentas</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-4">Contacto</h3>
              <p className="text-muted-foreground text-sm">
                Dúvidas ou sugestões?<br />
                <a href="mailto:info@deteccaoavarias.pt" className="text-secondary hover:text-secondary-foreground transition-colors">
                  info@deteccaoavarias.pt
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2026 Deteção de Avarias em Computadores. Todos os direitos reservados.</p>
            <p className="mt-2">Desenvolvido com <span className="text-secondary">❤</span> por Manus AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
