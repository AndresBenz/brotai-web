function Hero() {
    return (
        <section id="inicio" className="min-h-[80vh] bg-green-50 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-4xl md:text-6xl font-bold text-green-900 mb-6">
                Espacios verdes que se disfrutan
            </h2>

            <p className="text-lg text-gray-600 max-w-xl mb-8">
                Transformamos y cuidamos tu jardín
                para que disfrutes de cada espacio.
            </p>

            <a href="#contacto"
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-lg transition-colors">
                Solicitar presupuesto
            </a>
        </section>
    )
}

export default Hero