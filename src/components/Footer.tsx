import Link from "next/link"

export default function Footer() {
    return (
        <footer className="relative w-full overflow-hidden border-t">

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-[20vw] font-bold tracking-tighter text-primary opacity-5 whitespace-nowrap">
                    MARQUES
                </span>
            </div>

            {/* Conteúdo */}
            <div className="relative max-w-7xl mx-auto px-6 py-20">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Marca */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold">
                            Evandro Marques
                        </h3>
                        <p className="text-muted-foreground max-w-sm">
                            Transformando ideias em experiências digitais impactantes. Design estratégico, desenvolvimento ágil e resultados que falam por si.
                        </p>
                    </div>

                    {/* Navegação */}
                    <div className="space-y-4">
                        <h4 className="font-semibold">Navegação</h4>
                        <div className="flex flex-col gap-2 text-muted-foreground">
                            <Link href="#hero">Início</Link>
                            <Link href="#process">Processo</Link>
                            <Link href="#services">Serviços</Link>
                            <Link href="#about">Sobre</Link>
                            <Link href="#cta">Contato</Link>
                        </div>
                    </div>

                    {/* Contato */}
                    <div className="space-y-4">
                        <h4 className="font-semibold">Contato</h4>
                        <div className="flex flex-col gap-2 text-muted-foreground">
                            <span>contato@evandromarques.com</span>
                            <Link href="https://www.linkedin.com/in/evandrocmarques" target="_blank">Linkedin</Link>
                            <Link href="https://www.instagram.com/evandroocm" target="_blank">Instagram</Link>
                            <Link href="https://github.com/evandroocm" target="_blank">GitHub</Link>
                        </div>
                    </div>

                </div>

                {/* Linha inferior */}
                <div className="mt-16 pt-8 border-t text-sm text-muted-foreground flex flex-col md:flex-row justify-between gap-4">
                    <span>© {new Date().getFullYear()} Evandro Marques. Todos os direitos reservados.</span>
                    <span>Desenvolvido por Evandro Marques</span>
                </div>

            </div>
        </footer>
    )
}