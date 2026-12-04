
import {
    Scissors,
    Sprout,
    CalendarCheck,
    Trees,
    Shovel,
    Flower2
} from "lucide-react"

import ServiceCard from "./ServiceCard"

const services = [
    {
        title: "Corte de pasto",
        description: "Corte y mantenimiento del césped para lograr un jardín limpio, uniforme y saludable.",
        icon: Scissors
    },
    {
        title: "Desmalezado",
        description: "Eliminación de malezas y vegetación no deseada para recuperar tus espacios verdes.",
        icon: Sprout
    },
    {
        title: "Mantenimiento de jardines",
        description: "Planes de mantenimiento semanal y quincenal adaptados a las necesidades de tu jardín.",
        icon: CalendarCheck
    },
    {
        title: "Poda de arbustos",
        description: "Recorte y mantenimiento de arbustos y cercos verdes para conservar su forma y apariencia.",
        icon: Trees
    },
    {
        title: "Limpieza de terrenos",
        description: "Limpieza y acondicionamiento de terrenos, patios y espacios exteriores.",
        icon: Shovel
    },
    {
        title: "Diseño de jardines",
        description: "Propuestas para renovar tus espacios verdes utilizando plantas y elementos decorativos.",
        icon: Flower2
    }
]

function Services() {
    return (
        <section id="servicios" className="bg-gray-50 py-24">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-16">

                    <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
                        Lo que hacemos
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold text-green-950 mt-4 mb-6">
                        Nuestros servicios
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        Soluciones integrales para el cuidado
                        y mantenimiento de tus espacios verdes.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {services.map(service => (
                        <ServiceCard
                            key={service.title}
                            title={service.title}
                            description={service.description}
                            icon={service.icon}
                        />
                    ))}

                </div>

            </div>

        </section>
    )
}

export default Services
