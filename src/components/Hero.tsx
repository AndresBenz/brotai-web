
import {
    ArrowRight,
    MapPin,
    ShieldCheck,
    Leaf,
    CalendarCheck
} from "lucide-react"

import heroGarden from "../assets/hero-garden.png"

const benefits = [
    {
        icon: ShieldCheck,
        title: "Compromiso",
        description: "Responsabilidad en cada trabajo"
    },
    {
        icon: Leaf,
        title: "Cuidado profesional",
        description: "Atención a cada detalle"
    },
    {
        icon: CalendarCheck,
        title: "Atención personalizada",
        description: "Adaptada a tus necesidades"
    }
]

function Hero() {
    return (
        <section id="inicio">

            <div
                className="relative min-h-[85vh] flex items-center bg-cover bg-center"
                style={{ backgroundImage: `url(${heroGarden})` }}
            >

                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">

                    <div className="max-w-3xl">

                        <span className="inline-block text-lime-300 text-sm font-semibold uppercase tracking-widest mb-6">
                            Jardinería profesional · Zona Norte
                        </span>

                        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                            Espacios verdes
                            <span className="block text-lime-300">
                                que se disfrutan.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed mb-10">
                            Transformamos y cuidamos tu jardín
                            con dedicación, compromiso y atención
                            a cada detalle.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">

                            <a
                                href="#contacto"
                                className="inline-flex items-center justify-center gap-3 bg-lime-400 hover:bg-lime-300 text-green-950 font-semibold px-8 py-4 rounded-full transition-colors"
                            >
                                Solicitar presupuesto
                                <ArrowRight size={20} />
                            </a>

                            <a
                                href="#servicios"
                                className="inline-flex items-center justify-center border border-white text-white hover:bg-white hover:text-green-950 px-8 py-4 rounded-full transition-colors"
                            >
                                Nuestros servicios
                            </a>

                        </div>

                        <div className="flex items-center gap-2 text-gray-200 mt-10">
                            <MapPin size={20} className="text-lime-300" />
                            <span className="text-sm">
                                General Pacheco y alrededores
                            </span>
                        </div>

                    </div>

                </div>

            </div>

            <div className="bg-green-50 border-b border-green-100">

                <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                    {benefits.map(benefit => (
                        <div
                            key={benefit.title}
                            className="flex items-center gap-4"
                        >

                            <div className="bg-green-100 text-green-800 p-4 rounded-2xl shrink-0">
                                <benefit.icon size={28} />
                            </div>

                            <div>
                                <h3 className="font-bold text-green-950">
                                    {benefit.title}
                                </h3>

                                <p className="text-sm text-gray-600 mt-1">
                                    {benefit.description}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default Hero
