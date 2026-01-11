"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, ArrowLeft } from "lucide-react"

interface PlanoAulaData {
  plano: {
    titulo: string
    objetivos: string
    habilidadesBNCC: string | Array<{
      codigo: string
      descricao: string
    }>
    conteudo: string
    recursos: string
    metodologia: string
    etapas: {
      introducao: string | { tempoEstimado?: string; passoAPasso?: string }
      desenvolvimento: string | { tempoEstimado?: string; passoAPasso?: string }
      fechamento: string | { tempoEstimado?: string; passoAPasso?: string }
    }
    atividadePratica: string
    avaliacao: string
    tarefaCasa: string
    materiaisComplementares: string | {
      video?: string
      livro?: string
    }
    adaptacaoInclusao: string | {
      [key: string]: string | undefined
    }
    quiz: Array<{
      pergunta: string
      alternativas: string[]
      respostaCorreta: string
    }>
  }
}

interface PlanoAulaPDFProtegidoProps {
  data: PlanoAulaData
  onVoltar: () => void
}

const renderEtapa = (etapa: any) => {
  if (!etapa) return null

  // Caso 1: string simples
  if (typeof etapa === "string") {
    return <p className="text-sm text-muted-foreground">{etapa}</p>
  }

  // Caso 2: objeto com tempoEstimado e passoAPasso
  if (typeof etapa === "object") {
    return (
      <div className="text-sm text-muted-foreground space-y-2">
        {etapa.tempoEstimado && (
          <p>
            <strong>Tempo estimado:</strong> {etapa.tempoEstimado}
          </p>
        )}

        {Array.isArray(etapa.passoAPasso) ? (
          <ul className="list-disc list-inside space-y-1">
            {etapa.passoAPasso.map((passo: string, index: number) => (
              <li key={index}>{passo}</li>
            ))}
          </ul>
        ) : (
          etapa.passoAPasso && <p>{etapa.passoAPasso}</p>
        )}
      </div>
    )
  }

  return null
}


export function PlanoAulaPDFProtegido({ data, onVoltar }: PlanoAulaPDFProtegidoProps) {
  const printRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Disable right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      return false
    }

    // Disable keyboard shortcuts for screenshots
    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable Print Screen, Ctrl+P, Cmd+P, Ctrl+Shift+S, Cmd+Shift+S
      if (
        e.key === "PrintScreen" ||
        (e.ctrlKey && e.key === "p") ||
        (e.metaKey && e.key === "p") ||
        (e.ctrlKey && e.shiftKey && e.key === "s") ||
        (e.metaKey && e.shiftKey && e.key === "s")
      ) {
        e.preventDefault()
        return false
      }
    }

    document.addEventListener("contextmenu", handleContextMenu)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const handleDownload = () => {
    if (printRef.current) {
      window.print()
    }
  }

  const { plano } = data

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-background rounded-lg shadow-2xl max-w-5xl mx-auto">
        {/* Header with actions */}
        <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-background z-10 rounded-t-lg">
          <Button onClick={onVoltar} variant="outline" className="gap-2 bg-transparent">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Formulário
          </Button>
          <h2 className="text-xl font-bold text-foreground">Plano de Aula Gerado</h2>
          <Button onClick={handleDownload} disabled={true} className="bg-[#3B82F6] hover:bg-[#3B82F6]/90 gap-2">
            <Download className="w-4 h-4" />
            Baixar PDF
          </Button>
        </div>

        {/* PDF Content - Protected from copying and screenshots */}
        <div
          ref={printRef}
          id="printable"
          className="p-8 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto print:max-h-none select-none"
          style={{
            userSelect: "none",
            WebkitUserSelect: "none",
            MozUserSelect: "none",
            msUserSelect: "none",
          }}
        >
          {/* Watermark overlay to discourage screenshots */}
          <div
            className="fixed inset-0 pointer-events-none z-0 print:hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center opacity-5 text-6xl font-bold text-[#3B82F6] rotate-[-45deg] select-none">
              AulaFácil IA
            </div>
          </div>

          {/* Title */}
          <div className="text-center border-b-2 border-[#3B82F6] pb-4 relative z-10">
            <h1 className="text-3xl font-bold text-[#3B82F6] mb-2">{plano?.titulo}</h1>
            <p className="text-sm text-muted-foreground">Plano de Aula - AulaFácil IA</p>
          </div>

          {/* Objetivos */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#3B82F6]">Objetivos</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Texto inicial antes do primeiro "-" */}
              {plano?.objetivos?.split(" - ")[0]?.trim() && (
                <p className="text-sm leading-relaxed mb-2">
                  {plano.objetivos.split(" - ")[0].trim()}
                </p>
              )}

              {/* Lista de itens com bolinha */}
              {plano?.objetivos.split(" - ")?.slice(1)?.filter(item => item.trim() !== "").length > 0 && (
                <ul className="list-disc list-inside text-sm leading-relaxed space-y-1">
                  {plano?.objetivos
                    .split(" - ")
                    .slice(1)
                    .filter(item => item.trim() !== "")
                    .map((item, index) => (
                      <li key={index}>{item.trim()}</li>
                    ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Habilidades BNCC */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#A78BFA]">Habilidades da BNCC</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {Array.isArray(plano.habilidadesBNCC) ? (
                plano.habilidadesBNCC.map((habilidade, index) => (
                  <div key={index} className="border-l-4 border-[#A78BFA] pl-4">
                    <p className="font-semibold text-sm">{habilidade.codigo}</p>
                    <p className="text-sm text-muted-foreground">{habilidade.descricao}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  {plano.habilidadesBNCC}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Conteúdo e Recursos */}
          <div className="grid md:grid-cols-2 gap-4 relative z-10">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#3B82F6]">Conteúdo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{plano?.conteudo}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-[#3B82F6]">Recursos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{plano?.recursos}</p>
              </CardContent>
            </Card>
          </div>

          {/* Metodologia */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#FCD34D]">Metodologia</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{plano?.metodologia}</p>
            </CardContent>
          </Card>

          {/* Etapas da Aula */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#3B82F6]">Etapas da Aula</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2 text-[#3B82F6]">Introdução</h4>
                {renderEtapa(plano?.etapas?.introducao)}
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2 text-[#A78BFA]">Desenvolvimento</h4>
                {renderEtapa(plano?.etapas?.desenvolvimento)}
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2 text-[#FCD34D]">Fechamento</h4>
                {renderEtapa(plano?.etapas?.fechamento)}
              </div>
            </CardContent>
          </Card>

          {/* Atividade Prática */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#A78BFA]">Atividade Prática</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{plano?.atividadePratica}</p>
            </CardContent>
          </Card>

          {/* Avaliação e Tarefa de Casa */}
          <div className="grid md:grid-cols-2 gap-4 relative z-10">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#3B82F6]">Avaliação</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{plano?.avaliacao}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-[#3B82F6]">Tarefa de Casa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{plano?.tarefaCasa}</p>
              </CardContent>
            </Card>
          </div>

          {/* Materiais Complementares */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#FCD34D]">Materiais Complementares</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {typeof plano.materiaisComplementares === "string" ? (
                <p className="text-sm text-muted-foreground">
                  {plano.materiaisComplementares}
                </p>
              ) : (
                <>
                  {plano.materiaisComplementares?.video && (
                    <div>
                      <p className="font-semibold text-sm">Vídeo:</p>
                      <p className="text-sm text-muted-foreground">
                        {plano.materiaisComplementares.video}
                      </p>
                    </div>
                  )}

                  {plano.materiaisComplementares?.livro && (
                    <div>
                      <p className="font-semibold text-sm">Livro:</p>
                      <p className="text-sm text-muted-foreground">
                        {plano.materiaisComplementares.livro}
                      </p>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Adaptações para Inclusão */}
          {plano?.adaptacaoInclusao &&
            typeof plano.adaptacaoInclusao === "object" &&
            Object.keys(plano?.adaptacaoInclusao).length > 0 && (
              <Card className="relative z-10">
                <CardHeader>
                  <CardTitle className="text-[#A78BFA]">Adaptações para Inclusão</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(plano.adaptacaoInclusao).map(([key, value]) => {
                    if (!value) return null;

                    const labels: Record<string, string> = {
                      deficienciaVisual: "Deficiência Visual",
                      tdah: "TDAH",
                      tea: "TEA",
                      dislexia: "Dislexia",
                      auditiva: "Deficiência Auditiva",
                      fisica: "Deficiência Física",
                    };

                    return (
                      <div key={key}>
                        <p className="font-semibold text-sm">{labels[key] || key}:</p>
                        <p className="text-sm text-muted-foreground">{value}</p>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            )}

          {plano?.adaptacaoInclusao && typeof plano.adaptacaoInclusao === "string" && (
            <Card className="relative z-10">
              <CardHeader>
                <CardTitle className="text-[#A78BFA]">Adaptações para Inclusão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{plano.adaptacaoInclusao}</p>
              </CardContent>
            </Card>
          )}

          {/* Quiz */}
          <Card className="relative z-10">
            <CardHeader>
              <CardTitle className="text-[#3B82F6]">Quiz de Avaliação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {plano.quiz.map((questao, index) => (
                <div key={index} className="border-l-4 border-[#3B82F6] pl-4 space-y-2">
                  <p className="font-semibold text-sm">
                    {index + 1}. {questao.pergunta}
                  </p>
                  <div className="space-y-1 pl-4">
                    {questao?.alternativas.map((alternativa, altIndex) => {
                      const letra = String.fromCharCode(97 + altIndex)
                      const letraCorreta = questao.respostaCorreta
                        ?.trim()
                        ?.charAt(0)
                        ?.toLowerCase()
                      const isCorreta = letra === letraCorreta
                      return (
                        <p
                          key={altIndex}
                          className={`text-sm ${isCorreta ? "font-semibold text-green-600" : "text-muted-foreground"}`}
                        >
                          {letra}) {alternativa} {isCorreta && "✓"}
                        </p>
                      )
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center pt-6 border-t border-border relative z-10">
            <p className="text-sm text-muted-foreground">
              Gerado por AulaFácil IA - © 2025
            </p>
          </div>
        </div>
      </div>
      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden !important; /* Esconde tudo */
          }

          #printable,
          #printable * {
            visibility: visible !important; /* Mostra somente o que está dentro do printável */
          }

          #printable {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
          }

          button {
            display: none !important;
          }

          .select-none {
            user-select: text !important;
            -webkit-user-select: text !important;
          }

          /* Opcional: remove sombra e overflow para imprimir melhor */
          .shadow-2xl {
            box-shadow: none !important;
          }
          .overflow-y-auto {
            overflow: visible !important;
          }
        }
      `}</style>
    </div>
  )
}
