"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

interface PlanoAulaData {
  plano: {
    titulo: string
    objetivos: string
    habilidadesBNCC: Array<{
      codigo: string
      descricao: string
    }>
    conteudo: string
    recursos: string
    metodologia: string
    etapas: {
      introducao: string
      desenvolvimento: string
      fechamento: string
    }
    atividadePratica: string
    avaliacao: string
    tarefaCasa: string
    materiaisComplementares: {
      video: string
      livro: string
    }
    adaptacaoInclusao: {
      [key: string]: string | undefined
    }
    quiz: Array<{
      pergunta: string
      alternativas: string[]
      respostaCorreta: string
    }>
  }
}

export default function FormularioPage() {
  const [incluirNecessidades, setIncluirNecessidades] = useState(false)
  const [necessidadesSelecionadas, setNecessidadesSelecionadas] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [tema, setTema] = useState("")
  const [anoEscolar, setAnoEscolar] = useState("")
  const [duracao, setDuracao] = useState("")

  const necessidadesEspeciais = [
    { id: "tdah", label: "TDAH" },
    { id: "tea", label: "TEA (Transtorno do Espectro Autista)" },
    { id: "dislexia", label: "Dislexia" },
    { id: "Deficiência auditiva", label: "Deficiência auditiva" },
    { id: "Deficiência visual", label: "Deficiência visual" },
    { id: "Deficiência fisica", label: "Deficiência física" },
  ]

  const handleNecessidadeChange = (id: string, checked: boolean) => {
    if (checked) {
      setNecessidadesSelecionadas([...necessidadesSelecionadas, id])
    } else {
      setNecessidadesSelecionadas(necessidadesSelecionadas.filter((item) => item !== id))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Prepare request data
      const requestData = {
        tema,
        anoEscolar,
        duracao,
        inclusao: incluirNecessidades ? necessidadesSelecionadas : []
      }

      // Make API call to Node.js backend
      const response = await fetch("https://api-aula-facil.onrender.com/api/plano/gerar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      })

      if (!response.ok) {
        throw new Error("Erro ao gerar plano de aula")
      }

      const data: PlanoAulaData = await response.json()

      localStorage.setItem("planoGerado", JSON.stringify(data))
      window.location.href = "/plano-gerado"
    } catch (error) {
      console.error("Error generating lesson plan:", error)
      alert("Erro ao gerar plano de aula. Por favor, tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <Card className="border-border shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-foreground">Criar Plano de Aula Inteligente</CardTitle>
              <CardDescription className="text-base">
                Preencha os campos abaixo para gerar um plano de aula personalizado com IA
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Tema da aula */}
                <div className="space-y-2">
                  <Label htmlFor="tema" className="text-base font-medium">
                    Tema da aula *
                  </Label>
                  <Input
                    id="tema"
                    type="text"
                    placeholder="Ex: Fotossíntese, Revolução Francesa, Frações..."
                    required
                    value={tema}
                    onChange={(e) => setTema(e.target.value)}
                    className="text-base"
                    disabled={loading}
                  />
                </div>

                {/* Ano Escolar */}
                <div className="space-y-2">
                  <Label htmlFor="ano" className="text-base font-medium">
                    Ano Escolar *
                  </Label>
                  <Select required value={anoEscolar} onValueChange={setAnoEscolar} disabled={loading}>
                    <SelectTrigger id="ano" className="text-base">
                      <SelectValue placeholder="Selecione o ano escolar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="infantil">Educação Infantil</SelectItem>
                      <SelectItem value="1ano">1º Ano</SelectItem>
                      <SelectItem value="2ano">2º Ano</SelectItem>
                      <SelectItem value="3ano">3º Ano</SelectItem>
                      <SelectItem value="4ano">4º Ano</SelectItem>
                      <SelectItem value="5ano">5º Ano</SelectItem>
                      <SelectItem value="6ano">6º Ano</SelectItem>
                      <SelectItem value="7ano">7º Ano</SelectItem>
                      <SelectItem value="8ano">8º Ano</SelectItem>
                      <SelectItem value="9ano">9º Ano</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Duração da Aula */}
                <div className="space-y-2">
                  <Label htmlFor="duracao" className="text-base font-medium">
                    Duração da Aula *
                  </Label>
                  <Input
                    id="duracao"
                    type="text"
                    placeholder="Ex: 45 minutos, 1 hora..."
                    required
                    value={duracao}
                    onChange={(e) => setDuracao(e.target.value)}
                    className="text-base"
                    disabled={loading}
                  />
                </div>

                {/* Incluir necessidades especiais */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="incluir-necessidades"
                      checked={incluirNecessidades}
                      onCheckedChange={(checked) => setIncluirNecessidades(checked as boolean)}
                      disabled={loading}
                    />
                    <Label htmlFor="incluir-necessidades" className="text-base font-medium cursor-pointer">
                      Incluir necessidades especiais?
                    </Label>
                  </div>

                  {/* Necessidades especiais - shown when checkbox is checked */}
                  {incluirNecessidades && (
                    <div className="space-y-3 pl-6 pt-2">
                      <p className="text-sm text-muted-foreground mb-3">
                        Selecione as necessidades especiais a serem consideradas:
                      </p>
                      {necessidadesEspeciais.map((necessidade) => (
                        <div key={necessidade.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={necessidade.id}
                            checked={necessidadesSelecionadas.includes(necessidade.id)}
                            onCheckedChange={(checked) => handleNecessidadeChange(necessidade.id, checked as boolean)}
                            disabled={loading}
                          />
                          <Label htmlFor={necessidade.id} className="text-sm font-normal cursor-pointer">
                            {necessidade.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#3B82F6] text-white hover:bg-[#3B82F6]/90 text-lg py-6"
                    disabled={loading}
                    style={{ cursor: "pointer" }}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Gerando Plano de Aula...
                      </>
                    ) : (
                      "Gerar Plano de Aula Inteligente"
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
