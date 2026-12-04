import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServiceCard from './components/ServiceCard'
import Services from "./components/Services"

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <Services />
            </main>
        </>
    )
}

export default App

