const ASASMethodology = () => {
    const acronymCards = [
        { letter: 'A', name: 'Apex', description: 'Strategic Direction & Capital Efficiency', delay: 0 },
        { letter: 'S', name: 'SocketLogic', description: 'Technical Execution & Infrastructure', delay: 100 },
        { letter: 'A', name: 'Ascend', description: 'Growth Engines & Market Expansion', delay: 200 },
        { letter: 'S', name: 'The Shield', description: 'Legal Protection & Compliance', delay: 300 },
    ];

    return (
        <section id="philosophy" className="py-20 bg-[#F3F4F6]">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6"
                        data-aos="fade-up"
                    >
                        The ASAS Methodology
                    </h2>
                    <p
                        className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        Business is not linear; it is a cycle of strategy, build, growth, and defense.
                        The <strong>ASAS</strong> acronym is not just our name—it is our operational blueprint.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {acronymCards.map((card, index) => (
                        <div
                            key={index}
                            className="unit-card p-8 flex flex-col items-center text-center"
                            data-aos="zoom-in"
                            data-aos-delay={card.delay}
                        >
                            <span className="w-16 h-16 rounded-full shadow-soft flex items-center justify-center font-bold font-serif text-2xl text-slate-800 mb-6 bg-[#F3F4F6]">
                                {card.letter}
                            </span>
                            <strong className="text-slate-800 block mb-2 text-lg">{card.name}</strong>
                            <p className="text-slate-500 text-sm leading-relaxed">{card.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ASASMethodology;
