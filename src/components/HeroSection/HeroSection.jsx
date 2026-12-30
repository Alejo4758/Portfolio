import { FaGithub, FaLinkedin, FaFileArrowDown, FaCompass } from 'react-icons/fa6';

export default function HeroSection () {
    return (
        <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 font-sans">
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">

                <div className="md:col-span-5 flex justify-center md:justify-end">
                    <div className="relative group">
                        <div className="absolute -inset-2 rounded-full bg-campfire/20 blur-xl group-hover:bg-campfire/30 transition-all duration-500"/>
                        <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-2 border border-ember/40 bg-night/80 backdrop-blur-sm">
                            <div className="w-full h-full rounded-full p-1.5 border border-dashed border-starlight/30">
                                <img className="w-full h-full object-cover rounded-full grayscale-15 group-hover:grayscale-0 transition-all duration-500"
                                     src="/src/public/photo_profile.webp" alt="Alejo Lopez"
                                />
                            </div>
                        </div>

                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-timber border border-ember/40 text-xs font-mono tracking-wide text-starlight shadow-lg whitespace-nowrap">
                            <span className="w-2 h-2 rounded-full bg-campfire animate-pulse"/>
                            <span>SEÑAL ACTIVA</span>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-7 text-center md:text-left space-y-6">
                    <div className="space-y-2">
                        <p className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ember">
                            <FaCompass className="w-5 h-5"/>
                            Registro de campamento
                        </p>
                        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-starlight">
                            Hola, soy{" "}
                            <span className="text-campfire">Alejo Lopez</span>
                        </h1>
                        <h2 className="font-display text-lg sm:text-xl font-medium text-starlight/80">
                            Desarrollador Web Full Stack
                        </h2>
                    </div>

                    <p className="text-base leading-relaxed text-starlight/75 max-w-xl md:mx-0 text-pretty">
                        Entusiasta por explorar nuevas tecnologías y construir aplicaciones
                        web sólidas, accesibles y bien diseñadas. Disfruto tanto de dar
                        forma a interfaces intuitivas como de estructurar la lógica detrás que las hace funcionar.
                    </p>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                        <a className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-campfire text-background font-display font-semibold text-sm transition-colors shadow-lg shadow-campfire/20"
                           download
                           href="/src/public/CV_Alejo_Lopez.pdf"
                        >
                            <FaFileArrowDown className="w-5 h-5"/>
                            Descargar CV
                        </a>

                        <a className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-starlight/25 bg-night/60 hover:border-ember hover:text-ember text-starlight font-display font-medium text-sm transition-colors backdrop-blur-sm"
                           href="https://www.linkedin.com/in/alejo-lopez-b52830251/"
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                            <FaLinkedin className="w-5 h-5"/>
                            LinkedIn
                        </a>

                        <a className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-starlight/25 bg-night/60 hover:border-ember hover:text-ember text-starlight font-display font-medium text-sm transition-colors backdrop-blur-sm"
                           href="https://github.com/Alejo4758"
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                            <FaGithub className="w-5 h-5"/>
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}