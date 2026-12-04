interface ServiceCardProps {
    title: string
    description: string
}

function ServiceCard({ title, description }: ServiceCardProps) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-green-900 mb-3">
                {title}
            </h3>

            <p className="text-gray-600">
                {description}
            </p>
        </div>
    )
}

export default ServiceCard