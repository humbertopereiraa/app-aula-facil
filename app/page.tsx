import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Sparkles, BookOpen, Zap, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Plataforma Educacional com IA
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
              Gere planos de aulas rápidos com <span className="text-primary">inteligência artificial</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Bem-vindo ao AulaFácil IA! Economize horas de trabalho. 
              Nossa plataforma cria planos de aula detalhados, personalizados e prontos para uso, adaptados às necessidades específicas de cada turma. 
              Mais tempo para você, mais sucesso para seus alunos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/form">Fazer um Plano de Aula</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/about">Saiba Mais</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        {/* <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Por que escolher AulaFácil IA?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Uma plataforma completa para potencializar seus estudos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">IA Avançada</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Respostas precisas e contextualizadas usando modelos de linguagem de última geração
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">Respostas Rápidas</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Obtenha respostas instantâneas para suas dúvidas, 24 horas por dia, 7 dias por semana
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">Conteúdo Educacional</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Explicações detalhadas e didáticas adaptadas ao seu nível de conhecimento
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section> */}

        {/* CTA Section */}
        {/* <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-8 md:p-12 text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pronto para começar?</h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Faça sua primeira pergunta agora e descubra como a IA pode transformar seus estudos
                </p>
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/form">Começar Agora</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section> */}
      </main>

      <Footer />
    </div>
  )
}
