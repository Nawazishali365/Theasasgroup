import { Link } from 'react-router-dom';

const Navbar = ({ onContactClick }) => {
    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav
            className="fixed top-0 left-0 right-0 w-full px-8 py-4 bg-white/30 backdrop-blur-md z-50 flex justify-between items-center transition-all duration-300 border-b border-white/20"
            data-aos="fade-down"
            data-aos-duration="1000"
        >
            <a href="/" className="text-2xl font-serif font-bold text-slate-850 tracking-wide flex items-center gap-3 group">
                <img
                    src="/asas_logo_final.svg"
                    alt="ASAS Logo"
                    className="w-16 h-16 group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
                THE ASAS GROUP
            </a>
            <div className="hidden md:flex space-x-10 text-sm font-medium text-slate-600 items-center">
                <a
                    href="#vision"
                    onClick={(e) => scrollToSection(e, 'vision')}
                    className="hover:text-gold-600 transition"
                >
                    Strategic Vision
                </a>
                <a
                    href="#philosophy"
                    onClick={(e) => scrollToSection(e, 'philosophy')}
                    className="hover:text-gold-600 transition"
                >
                    Methodology
                </a>
                <a
                    href="#units"
                    onClick={(e) => scrollToSection(e, 'units')}
                    className="hover:text-gold-600 transition"
                >
                    Strategic Units
                </a>
                <button
                    onClick={onContactClick}
                    className="px-8 py-3 rounded-full shadow-soft hover:shadow-inner-soft hover:text-gold-600 transition bg-[#F3F4F6] text-slate-700 font-semibold active:shadow-inner-soft"
                >
                    Contact Board
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
