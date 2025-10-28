"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PlanoAulaPDFProtegido } from "@/components/plano-aula-pdf-protegido"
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

export default function PlanoGeradoPage() {
  const router = useRouter()
  const [planoData, setPlanoData] = useState<PlanoAulaData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get data from localStorage
    const savedData = localStorage.getItem("planoGerado")

    if (!savedData) {
      // If no data, redirect back to form
      router.push("/form")
      return
    }

    try {
      const data = JSON.parse(savedData) as PlanoAulaData
      setPlanoData(data)
    } catch (error) {
      console.error("Error parsing plan data:", error)
      router.push("/form")
    } finally {
      setLoading(false)
    }
  }, [router])

  const handleVoltar = () => {
    // Clear localStorage and go back to form
    localStorage.removeItem("planoGerado")
    router.push("/form")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-[#3B82F6] mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">Carregando plano de aula...</p>
        </div>
      </div>
    )
  }

  if (!planoData) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PlanoAulaPDFProtegido data={planoData} onVoltar={handleVoltar} />
      </main>
      <Footer />
    </div>
  )
}
