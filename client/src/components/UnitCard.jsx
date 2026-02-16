import { Link } from 'react-router-dom';

const UnitCard = ({ title, description, category, icon, link, letter, delay, colorClass }) => {
    return (
        <Link
            to={link}
            data-aos="fade-up"
            data-aos-delay={delay}
            className="unit-card p-10 flex flex-col h-full group relative overflow-hidden"
        >
            <span className="acronym-letter opacity-10 group-hover:opacity-20 transition-opacity">
                {letter}
            </span>

            {/* Icon */}
            <div className={`mb-8 ${colorClass} relative z-10 p-4 rounded-3xl bg-[#F3F4F6] shadow-soft w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                {icon}
            </div>

            <div className="relative z-10">
                <div className={`text-xs font-bold tracking-widest text-slate-400 mb-3 group-hover:${colorClass} transition`}>
                    {category}
                </div>
                <h3 className="text-3xl font-serif font-bold text-slate-800 mb-4">{title}</h3>
                <p className="text-slate-500 mb-8 leading-relaxed font-light">
                    {description}
                </p>
                <div className={`mt-auto inline-flex items-center text-slate-800 text-sm font-bold group-hover:${colorClass} transition`}>
                    {category === 'STRATEGY' && 'Enter Boardroom'}
                    {category === 'EXECUTION' && 'View Audits'}
                    {category === 'GROWTH' && 'Launch Campaign'}
                    {category === 'PROTECTION' && 'Secure Assets'}
                    <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </div>
            </div>
        </Link>
    );
};

export default UnitCard;
