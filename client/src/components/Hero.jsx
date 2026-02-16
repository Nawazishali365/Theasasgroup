const Hero = () => {
    return (
        <header className="relative flex flex-col items-center justify-center pt-32 pb-32 px-6 text-center max-w-6xl mx-auto">
            <h1
                className="text-6xl md:text-8xl font-serif font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight"
                data-aos="fade-up"
                data-aos-delay="200"
            >
                The Foundation of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-slate-900 relative">
                    Modern Enterprise.
                    <svg
                        className="absolute w-full h-3 -bottom-1 left-0 text-gold-500 opacity-40"
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0 5 Q 50 10 100 5"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                        />
                    </svg>
                </span>
            </h1>

            <p
                className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light"
                data-aos="fade-up"
                data-aos-delay="400"
            >
                One unified collective. Four specialized powers. <br />
                We align Strategy, Execution, Growth, and Protection into a single operating system.
            </p>
        </header>
    );
};

export default Hero;
