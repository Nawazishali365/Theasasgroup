const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 text-center text-slate-400 text-sm border-t border-slate-200 bg-[#F3F4F6]">
            <p className="font-serif italic text-lg text-slate-500 mb-4">"The Foundation of Enterprise."</p>
            <p>&copy; {currentYear} The Asas Group. Global Operations.</p>
        </footer>
    );
};

export default Footer;
