import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Sobre o <span className="text-primary">AulaFácil IA</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Somos uma plataforma de planejamento educacional inteligente que utiliza a IA para transformar o dia a dia dos professores.
              Crie planos de aula detalhados, atividades e conteúdos personalizados em segundos.
              Otimize seu tempo e crie experiências de aprendizado mais ricas e eficientes para seus alunos.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">Nossa Missão</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    Empoderar professores com tecnologia de ponta, tornando o planejamento de aulas mais rápido, eficiente e personalizado,
                    para que eles possam focar no ensino e maximizar o potencial de aprendizado de cada aluno.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Lightbulb className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">Nossa Visão</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    Ser a principal plataforma de Inteligência Artificial no Brasil, reconhecida por ajudar professores a criarem planos de aulas com qualidade e
                    adaptados para todos os tipos de alunos, contribuindo significativamente para o aprendizado e sucesso de cada estudante.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            {/* How it Works */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Como Funciona</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                      1
                    </div>
                    <CardTitle className="text-foreground">Detalhe a Sua Aula</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Preencha nosso formulário inteligente com informações essenciais: tema, nível de ensino, tempo de aula e objetivos específicos.
                      É rápido e intuitivo, fornecendo à IA tudo o que ela precisa.
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                      2
                    </div>
                    <CardTitle className="text-foreground">IA Processa</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Nossa inteligência artificial avançada (AulaFácil IA) processa os dados em segundos, analisando o contexto pedagógico e gerando um plano de aula completo,
                      coeso e personalizado.
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                      3
                    </div>
                    <CardTitle className="text-foreground">Seu Plano de Aula Pronto</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      O plano de aula é entregue instantaneamente. Você o visualiza na tela e pode baixá-lo em formato PDF, pronto para ser aplicado.
                      Economize tempo e prepare-se para inspirar seus alunos!
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* Values */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Nossos Valores</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Acessibilidade</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Acreditamos que ferramentas de planejamento de alta qualidade devem estar disponíveis para todos os professores,
                          independente de sua localização ou recursos, promovendo a equidade educacional.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Inovação</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Utilizamos as tecnologias mais avançadas de Inteligência Artificial para proporcionar a experiência de planejamento
                          mais rápida e eficiente, mantendo a AulaFácil IA sempre na vanguarda da EdTech.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Target className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Qualidade</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Nosso compromisso é com o suporte de qualidade. Fornecemos planos de aula e sugestões de atividades que são precisas, bem fundamentadas em princípios didáticos e
                          pedagogicamente relevantes, servindo como um excelente ponto de partida para o seu ensino.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Personalização</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          O planejamento deve ser flexível. Nossa IA permite que cada plano de aula seja adaptado ao contexto específico da turma,
                          ao nível de ensino e aos objetivos do professor, maximizando o engajamento e a compreensão dos alunos.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
