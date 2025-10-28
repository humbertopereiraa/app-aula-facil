import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-xl font-bold text-foreground mb-4">
              AulaFácil <span className="text-primary">IA</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Plataforma de planejamento educacional inteligente que utiliza a IA para transformar o dia a dia dos professores.
              Crie planos de aula detalhados, atividades e conteúdos personalizados em segundos.
              Otimize seu tempo e crie experiências de aprendizado mais ricas e eficientes para seus alunos.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sobre
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Contato</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dúvidas ou sugestões?
              <br />
              Entre em contato conosco.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} AulaFácil IA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
