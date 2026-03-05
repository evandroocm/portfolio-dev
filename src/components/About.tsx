"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { CheckCircle } from "lucide-react"

export function About() {
  return (
    <section className="py-32 px-6 relative overflow-hidden" id="about">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Foto */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/evandroft.png" // coloque sua foto na pasta public
                alt="Sua foto"
                fill
                className="object-cover"
              />
            </div>

            {/* Glow sutil */}
            <div className="absolute -z-10 inset-0 bg-primary/20 blur-3xl rounded-full scale-75" />
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Sobre mim
            </h2>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              Sou desenvolvedor web focado em criar sites estratégicos
              para negócios locais que desejam crescer de forma profissional
              no digital.
            </p>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              Meu foco não é apenas criar um site bonito, mas desenvolver
              uma estrutura que gere autoridade, confiança e mais contatos
              para sua empresa.
            </p>

            {/* Highlights */}
            <div className="mt-8 space-y-4">
              {[
                "Estrutura pensada para conversão",
                "Design moderno e responsivo",
                "Processo claro e profissional"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-primary" size={18} />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}