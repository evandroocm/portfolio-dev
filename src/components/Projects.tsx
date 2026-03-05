"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Clínica Estética Modelo",
    category: "Landing Page",
    description:
      "Estrutura pensada para aumentar agendamentos via WhatsApp com foco em autoridade e clareza de serviços.",
    image: "/projects/"
  },
  {
    title: "Oficina Mecânica Modelo",
    category: "Site Institucional",
    description:
      "Site completo com páginas de serviços, SEO básico e foco em gerar confiança para novos clientes.",
    image: "/projects/"
  }
]

export default function Projects() {
  return (
    <section className="py-28 px-6 relative overflow-hidden" id="projects">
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
            Projetos desenvolvidos
          </h2>
          <p className="mt-4 text-muted-foreground">
            Estruturas criadas com foco estratégico, design moderno e conversão.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Card className="group rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-1">

                {/* Image */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
                </div>

                {/* Content */}
                <CardContent className="p-8 flex flex-col gap-4">
                  <div className="text-sm text-primary font-medium">
                    {project.category}
                  </div>

                  <h3 className="text-xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <Button
                    variant="ghost"
                    className="w-fit p-0 mt-2 gap-1 group cursor-pointer"
                  >
                    Ver detalhes
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Button>
                </CardContent>

              </Card>
            </motion.div>
          ))}
        </div>

        {/* Frase estratégica */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20 max-w-2xl mx-auto"
        >
          <p className="text-lg font-medium">
            Cada projeto é pensado para gerar resultado, não apenas estética.
          </p>
        </motion.div>

      </div>
    </section>
  )
}