"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      id="hero"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2 }}
          className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.2 }}
        className="max-w-4xl text-center"
      >
        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold leading-tight tracking-tight"
        >
          Sites estratégicos que transformam visitas em clientes.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          Desenvolvo landing pages e sites institucionais focados em conversão
          para negócios locais que querem crescer com presença digital
          profissional.
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
        >
          <Button size="lg" className="gap-2 group">
            <a href="#services">Solicitar orçamento</a>
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="hover:bg-primary/5"
          >
            <a href="#services">Ver serviços</a>
          </Button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-12 text-sm text-muted-foreground"
        >
          Atendimento para todo o Brasil • Entrega rápida • Suporte inicial
          incluso
        </motion.div>
      </motion.div>
    </section>
  );
}
