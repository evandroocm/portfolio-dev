"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden" id="cta">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold leading-tight tracking-tight"
        >
          Se sua empresa ainda não tem um site estratégico, você está deixando
          dinheiro na mesa.
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          Vamos estruturar sua presença digital de forma profissional e
          transformar visitantes em clientes reais.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <Button asChild size="lg" className="gap-2 px-8 py-6 text-lg group">
            <a
              href="https://wa.me/556791009862?text=Olá%2C%20gostaria%20de%20saber%20mais%20sobre%20seus%20serviços%20de%20desenvolvimento%20web."
              target="_blank"
            >
              Quero um site estratégico
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </Button>
        </motion.div>

        {/* Micro confiança */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 text-sm text-muted-foreground"
        >
          Resposta rápida • Atendimento para todo o Brasil • Sem compromisso
          inicial
        </motion.p>
      </div>
    </section>
  );
}
