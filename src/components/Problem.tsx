"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Instagram, Search } from "lucide-react"

export function Problem() {
  return (
    <section className="py-28 px-6 bg-muted/40 relative overflow-hidden">

      <div className="max-w-6xl mx-auto">

        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Ter apenas Instagram não é ter presença digital.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Muitos negócios dependem apenas das redes sociais e acabam
            perdendo oportunidades todos os dias.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {[
            {
              icon: <Instagram size={28} />,
              title: "Dependência do algoritmo",
              text: "Se o alcance cai, seus clientes somem. Você não controla sua própria audiência."
            },
            {
              icon: <Search size={28} />,
              title: "Não aparece no Google",
              text: "Quando alguém pesquisa pelo seu serviço, sua empresa simplesmente não existe."
            },
            {
              icon: <Globe size={28} />,
              title: "Falta de autoridade",
              text: "Sem um site profissional, sua empresa perde credibilidade e confiança."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col gap-4">
                  <div className="text-primary">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.text}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}

        </div>

        {/* Frase de impacto final */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20 max-w-2xl mx-auto"
        >
          <p className="text-lg font-medium">
            Se você não controla sua presença digital, você depende da sorte.
          </p>
        </motion.div>

      </div>
    </section>
  )
}