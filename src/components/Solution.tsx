"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { LayoutDashboard, Palette, TrendingUp } from "lucide-react"

export default function Solution() {
    return (
        <section className="py-28 px-6 relative overflow-hidden">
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
                        Eu crio a estrutura digital que sua empresa precisa para crescer.
                    </h2>
                    <p className="mt-4 text-muted-foreground">
                        Não é apenas sobre ter um site. É sobre ter uma estrutura pensada
                        para gerar contatos, autoridade e previsibilidade.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    {[
                        {
                            icon: <LayoutDashboard size={28} />,
                            title: "Estrutura estratégica",
                            text: "Cada seção é pensada para guiar o visitante até a ação: entrar em contato."
                        },
                        {
                            icon: <Palette size={28} />,
                            title: "Design profissional",
                            text: "Visual moderno, responsivo e alinhado com a identidade do seu negócio."
                        },
                        {
                            icon: <TrendingUp size={28} />,
                            title: "Foco em conversão",
                            text: "Botões estratégicos, prova social e organização clara para aumentar contatos."
                        }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <Card className="rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border-border/50">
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

                {/* Frase final estratégica */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-20 max-w-2xl mx-auto"
                >
                    <p className="text-lg font-medium">
                        Um site bem estruturado trabalha para sua empresa 24 horas por dia.
                    </p>
                </motion.div>

            </div>
        </section>
    )
}