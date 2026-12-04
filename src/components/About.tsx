import {
    CheckCircle2,
    ArrowRight,
    MapPin,
    CalendarCheck,
    HeartHandshake
} from "lucide-react"

import aboutGarden from "../assets/about-garden.webp"

const values = [
    "Compromiso y responsabilidad",
    "Atención personalizada",
    "Cuidado de cada detalle",
    "Soluciones a medida"
]

const features = [
    {
        icon: MapPin,
        title: "Zona Norte",
        description: "Cobertura local"
    },
    {
        icon: CalendarCheck,
        title: "Flexibilidad",
        description: "Planes de mantenimiento"
    },
    {
        icon: HeartHandshake,
        title: "Compromiso",
        description: "Atención personalizada"
    }
]

function About() {
    return (
        <section id="nosotros" className="bg-white py-24">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    <div className="relative">

                        <img
                            src={aboutGarden}
                            alt="Trabajo de mantenimiento de jardines de Brotai"
                            loading="lazy"
                            className="w-full h-[400px] lg:h-[550px] object-cover rounded-3xl shadow-lg"
                        />

                        <div className="absolute bottom-6 left-6 right-6 sm:right-auto bg-green-900 text-white p-6 rounded-2xl shadow-xl">

                            <p className="text-lime-300 text-2xl font-bold">
                                Brotai
                            </p>

                            <p className="text-sm mt-1">
                                Crecemos junto a tu jardin.
                            </p>

                        </div>

                    </div>

                    <div>

                        <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
                            Conocé Brotai
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold text-green-950 mt-4 mb-6 leading-tight">
                            Pasión por los
                            <span className="block text-green-700">
                                espacios verdes.
                            </span>
                        </h2>

                        <p className="text-gray-600 text-lg leading-relaxed mb-5">
                            Somos un emprendimiento dedicado al cuidado,
                            mantenimiento y transformación de espacios
                            verdes en General Pacheco y alrededores.
                        </p>

                        <p className="text-gray-600 leading-relaxed mb-8">
                            En Brotai creemos que cada jardín merece
                            una atención especial. Nuestro objetivo es
                            ofrecer soluciones adaptadas a cada cliente,
                            trabajando con responsabilidad, dedicación
                            y respeto por la naturaleza.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">

                            {values.map(value => (
                                <li
                                    key={value}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2
                                        size={22}
                                        className="text-green-700 shrink-0"
                                    />

                                    <span className="text-gray-700 font-medium">
                                        {value}
                                    </span>
                                </li>
                            ))}

                        </ul>

                        <a
                            href="#contacto"
                            className="inline-flex items-center justify-center gap-3 bg-green-800 hover:bg-green-900 text-white font-semibold px-7 py-4 rounded-full transition-colors"
                        >
                            Conversemos sobre tu jardín
                            <ArrowRight size={20} />
                        </a>

                    </div>

                </div>

                <div className="mt-20 bg-green-50 rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-10">

                    {features.map(feature => (
                        <div
                            key={feature.title}
                            className="flex flex-col items-center text-center"
                        >

                            <feature.icon
                                size={36}
                                className="text-green-700 mb-4"
                            />

                            <h3 className="text-xl font-bold text-green-950">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 mt-2">
                                {feature.description}
                            </p>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default About