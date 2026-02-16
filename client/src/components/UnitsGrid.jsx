import UnitCard from './UnitCard';

const UnitsGrid = () => {
    const units = [
        {
            title: 'Apex',
            category: 'STRATEGY',
            description: (
                <>
                    <strong>The Executive Mind.</strong><br />
                    Fractional C-Suite leadership and financial modeling. We provide the roadmap before you spend a dollar.
                </>
            ),
            link: '/apex',
            letter: 'A',
            delay: 0,
            colorClass: 'text-blue-600',
            icon: (
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12L7 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12L17 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'SocketLogic',
            category: 'EXECUTION',
            description: (
                <>
                    <strong>The Technical Backbone.</strong><br />
                    Enterprise engineering and automation. We build the infrastructure that powers your scale.
                </>
            ),
            link: '/socket-logic',
            letter: 'S',
            delay: 100,
            colorClass: 'text-green-600',
            icon: (
                <span className="font-mono text-2xl font-bold tracking-tighter">
                    &gt;_<span className="text-green-500">_</span>
                </span>
            ),
        },
        {
            title: 'Ascend',
            category: 'GROWTH',
            description: (
                <>
                    <strong>The Growth Engine.</strong><br />
                    Performance marketing and creative studios. We acquire customers and drive revenue velocity.
                </>
            ),
            link: '/ascend',
            letter: 'A',
            delay: 200,
            colorClass: 'text-blue-500',
            icon: (
                <div className="w-10 h-10 bg-blue-600 rounded-tr-lg rounded-bl-lg flex items-center justify-center text-white font-bold transform rotate-45 group-hover:rotate-0 transition duration-500">
                    <span className="transform -rotate-45 group-hover:rotate-0 transition duration-500 font-sans text-lg">A</span>
                </div>
            ),
        },
        {
            title: 'The Shield',
            category: 'PROTECTION',
            description: (
                <>
                    <strong>The Legal Fortress.</strong><br />
                    Compliance, IP protection, and risk management. We safeguard what you build.
                </>
            ),
            link: '/the-sheild',
            letter: 'S',
            delay: 300,
            colorClass: 'text-gold-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
        },
    ];

    return (
        <section id="units" className="px-6 py-24 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h3 className="text-3xl font-serif font-bold text-slate-900" data-aos="fade-up">
                    Strategic Business Units
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {units.map((unit, index) => (
                    <UnitCard key={index} {...unit} />
                ))}
            </div>
        </section>
    );
};

export default UnitsGrid;
