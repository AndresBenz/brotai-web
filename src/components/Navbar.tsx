import { useState } from "react"
import { Leaf, Menu, X } from "lucide-react"

interface NavLink {
    name: string
    href: string
}

const links: NavLink[] = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Galería", href: "#galeria" },
    { name: "Contacto", href: "#contacto" }
]

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                <a href="#inicio"
                    className="flex items-center gap-2 text-green-900">

                    <Leaf size={32} />

                    <span className="text-3xl font-bold tracking-tight">
                        brotai
                    </span>
                </a>

                <ul className="hidden md:flex items-center gap-8">
                    {links.map(link => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-gray-700 font-medium hover:text-green-700 transition-colors"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href="#contacto"
                    className="hidden lg:inline-flex bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-full transition-colors"
                >
                    Pedir presupuesto
                </a>

                <button
                    type="button"
                    className="md:hidden text-green-900 p-2"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </nav>

            {isOpen && (
                <div id="mobile-menu"
                    className="md:hidden bg-white border-t border-gray-100 px-6 py-5">

                    <ul className="flex flex-col gap-5">
                        {links.map(link => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-gray-700 font-medium hover:text-green-700"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="#contacto"
                        onClick={() => setIsOpen(false)}
                        className="block mt-6 bg-green-800 text-white text-center py-3 rounded-full"
                    >
                        Pedir presupuesto
                    </a>

                </div>
            )}
        </header>
    )
}

export default Navbar