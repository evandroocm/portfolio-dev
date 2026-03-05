"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Services() {
  return (
    <section className="py-28 px-6 bg-muted/40 relative overflow-hidden" id="services">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Sites pensados para atrair e converter clientes
          </h2>

          <p className="mt-4 text-muted-foreground">
            Estruturas digitais desenvolvidas para transmitir profissionalismo,
            gerar confiança e transformar visitantes em oportunidades reais de negócio.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {/* Landing */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-10 flex flex-col">

                <h3 className="text-xl font-semibold">
                  Landing Page Estratégica
                </h3>

                <p className="text-sm text-muted-foreground mt-1">
                  Ideal para quem quer captar clientes rapidamente.
                </p>

                <p className="mt-4 text-primary text-2xl font-bold">
                  A partir de R$1.200
                </p>

                <ul className="mt-6 space-y-3 text-muted-foreground text-sm">
                  <li>✔ Estrutura pensada para gerar contatos</li>
                  <li>✔ Design profissional que transmite confiança</li>
                  <li>✔ Integração direta com WhatsApp ou formulário</li>
                  <li>✔ Performance otimizada (carregamento rápido)</li>
                  <li>✔ Totalmente adaptada para celular</li>
                </ul>

                <Button
                  asChild
                  className="mt-8 gap-2 w-full group"
                >
                  <a
                    href="https://wa.me/556791009862?text=Olá%2C%20gostaria%20de%20saber%20mais%20sobre%20seus%20serviços%20de%20desenvolvimento%20web."
                    target="_blank"
                  >
                    Quero minha landing page
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </Button>

              </CardContent>
            </Card>
          </motion.div>

          {/* Institucional */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="rounded-xl shadow-lg border border-primary/20 hover:shadow-2xl transition-all hover:-translate-y-1 relative overflow-hidden">

              {/* Badge destaque */}
              <div className="absolute top-4 right-4 text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full">
                Mais escolhido
              </div>

              <CardContent className="p-10 flex flex-col">

                <h3 className="text-xl font-semibold">
                  Site Institucional Profissional
                </h3>

                <p className="text-sm text-muted-foreground mt-1">
                  Ideal para empresas que querem presença digital sólida.
                </p>

                <p className="mt-4 text-primary text-2xl font-bold">
                  A partir de R$2.500
                </p>

                <ul className="mt-6 space-y-3 text-muted-foreground text-sm">
                  <li>✔ Estrutura profissional com múltiplas páginas</li>
                  <li>✔ Design moderno e alinhado com sua marca</li>
                  <li>✔ SEO básico para melhorar presença no Google</li>
                  <li>✔ Performance otimizada e carregamento rápido</li>
                  <li>✔ Experiência perfeita em celular e desktop</li>
                </ul>

                <Button
                  asChild
                  className="mt-8 gap-2 w-full group"
                >
                  <a
                    href="https://wa.me/556791009862?text=Olá%2C%20gostaria%20de%20saber%20mais%20sobre%20seus%20serviços%20de%20desenvolvimento%20web."
                    target="_blank"
                  >
                    Quero um site profissional
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </Button>

              </CardContent>
            </Card>
          </motion.div>

        </div>

        {/* Observação estratégica */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 text-sm text-muted-foreground"
        >
          Atendimento para todo o Brasil • Pagamento 50% no início e 50% na entrega
        </motion.div>

      </div>
    </section>
  )
}