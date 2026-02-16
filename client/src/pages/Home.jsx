import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import BackgroundCanvas from '../components/BackgroundCanvas';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StrategicVision from '../components/StrategicVision';
import ASASMethodology from '../components/ASASMethodology';
import UnitsGrid from '../components/UnitsGrid';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

const Home = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        AOS.init({
            once: true,
            offset: 100,
            duration: 800,
            easing: 'ease-out-cubic',
        });
    }, []);

    return (
        <div className="min-h-screen selection:bg-gold-500 selection:text-white overflow-x-hidden">
            <BackgroundCanvas />
            <Navbar onContactClick={() => setIsModalOpen(true)} />
            <Hero />
            <StrategicVision />
            <ASASMethodology />
            <UnitsGrid />
            <Footer />
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default Home;
