import { ArrowRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface ServiceCardProps {
    title: string
    description: string
    icon: LucideIcon
}

function ServiceCard({
    title,
    description,
    icon: Icon
}: ServiceCardProps) {
    return (
        <article className="group bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">

            <div className="w-16 h-16 bg-green-100 text-green-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-800 group-hover:text-white transition-colors">
                <Icon size={30} />
            </div>

            <h3 className="text-xl font-bold text-green-950 mb-3">
                {title}
            </h3>

            <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                {description}
            </p>

            <a
                href="#contacto"
                className="inline-flex items-center gap-2 text-green-800 font-semibold hover:text-green-600 transition-colors"
            >
                Consultar servicio
                <ArrowRight size={18} />
            </a>

        </article>
    )
}

export default ServiceCard