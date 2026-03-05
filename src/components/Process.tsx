"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Entendo seu negócio, público e objetivos para definir a melhor estrutura digital."
  },
  {
    number: "02",
    title: "Estrutura e Layout",
    description:
      "Planejo a arquitetura do site focando em clareza, autoridade e conversão."
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Transformo o projeto em uma estrutura moderna, responsiva e otimizada."
  },
  {
    number: "04",
    title: "Entrega e Ajustes",
    description:
      "Revisamos juntos, realizamos ajustes finais e deixamos tudo pronto para começar a gerar resultados."
  }
]

export function Process() {
  return (
    <section className="py-28 px-6 bg-muted/40 relative overflow-hidden" id="process">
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
            Processo simples, profissional e eficiente
          </h2>
          <p className="mt-4 text-muted-foreground">
            Um método claro para garantir qualidade e previsibilidade em cada projeto.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">

          {/* Linha vertical (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center md:items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Número */}
                <div className="relative z-10 flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground text-xl font-bold shadow-lg">
                  {step.number}
                </div>

                {/* Conteúdo */}
                <div className="max-w-md text-center md:text-left">
                  <h3 className="text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}