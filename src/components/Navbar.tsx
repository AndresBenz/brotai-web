interface NavLink {
    name: string
    href: string
}

function Navbar() {
    return (
        <nav className="bg-green-900 text-white p-4 flex justify-between items-center">
            <h1 className= "text-2xl font-bold">Brotai Jardineria </h1>
            <ul className="flex gap-6">
                {links.map(link => (
                    <li key={link.href}>
                        <a href={link.href}
                        
                            className="hover:text-green-300 transition-colors">
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

const links: NavLink[] = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Galería", href: "#galeria" },
    { name: "Contacto", href: "#contacto" }
]

export default Navbar