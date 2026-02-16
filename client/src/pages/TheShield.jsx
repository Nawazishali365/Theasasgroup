import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './TheShield.css';

const TheShield = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        model: 'E-commerce',
        market: 'US Only',
        revenue: '< $100k'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const canvasRef = useRef(null);
    const shieldRef = useRef(null);

    useEffect(() => {
        AOS.init({
            once: true,
            offset: 100,
            duration: 800,
            easing: 'ease-out-cubic',
        });

        // Digital Aegis Animation
        const canvas = document.getElementById('shield-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width, height;
        let nodes = [];
        let pulses = [];
        let animationFrameId;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initNodes();
        };

        class AegisNode {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 3 + 1;
                this.shape = Math.random() > 0.5 ? 'hex' : 'diamond';
                this.angle = Math.random() * Math.PI * 2;
                this.spin = (Math.random() - 0.5) * 0.02;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.angle += this.spin;

                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;

                // React to pulses
                pulses.forEach(pulse => {
                    const dx = this.x - pulse.x;
                    const dy = this.y - pulse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < pulse.radius && dist > pulse.radius - 20) {
                        this.vx += dx * 0.001;
                        this.vy += dy * 0.001;
                    }
                });
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);
                ctx.strokeStyle = `rgba(212, 175, 55, 0.4)`;
                ctx.lineWidth = 1;
                ctx.beginPath();

                if (this.shape === 'hex') {
                    for (let i = 0; i < 6; i++) {
                        ctx.lineTo(this.size * Math.cos(i * Math.PI / 3), this.size * Math.sin(i * Math.PI / 3));
                    }
                } else {
                    ctx.moveTo(0, -this.size * 1.5);
                    ctx.lineTo(this.size, 0);
                    ctx.lineTo(0, this.size * 1.5);
                    ctx.lineTo(-this.size, 0);
                }

                ctx.closePath();
                ctx.stroke();

                // Central glow
                ctx.fillStyle = `rgba(212, 175, 55, 0.15)`;
                ctx.fill();
                ctx.restore();
            }
        }

        const initNodes = () => {
            nodes = [];
            const count = Math.floor((width * height) / 20000);
            for (let i = 0; i < count; i++) {
                nodes.push(new AegisNode());
            }
        };

        const mouse = { x: null, y: null };
        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            if (Math.random() > 0.95) {
                pulses.push({ x: mouse.x, y: mouse.y, radius: 0, maxRadius: 150, alpha: 0.5 });
            }
        };
        const handleClick = (e) => {
            pulses.push({ x: e.clientX, y: e.clientY, radius: 0, maxRadius: 300, alpha: 0.8 });
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick);

        const drawHexGrid = () => {
            const size = 60;
            const h = size * Math.sqrt(3);
            const w = size * 2;

            ctx.strokeStyle = 'rgba(212, 175, 55, 0.06)';
            ctx.lineWidth = 1;

            for (let y = 0; y < height + h; y += h / 2) {
                for (let x = 0; x < width + w; x += w * 0.75) {
                    const cx = x + (y % h === 0 ? 0 : w * 0.375);
                    ctx.beginPath();
                    for (let i = 0; i < 6; i++) {
                        ctx.lineTo(cx + size * Math.cos(i * Math.PI / 3), y + size * Math.sin(i * Math.PI / 3));
                    }
                    ctx.closePath();
                    ctx.stroke();
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            drawHexGrid();

            // Update and draw pulses
            pulses = pulses.filter(p => p.radius < p.maxRadius);
            pulses.forEach(p => {
                p.radius += 5;
                p.alpha *= 0.98;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(212, 175, 55, ${p.alpha})`;
                ctx.lineWidth = 2;
                ctx.stroke();
            });

            // Drawing parallax dust
            ctx.fillStyle = 'rgba(212, 175, 55, 0.08)';
            for (let i = 0; i < 30; i++) {
                const x = (Math.sin(Date.now() * 0.0001 + i) * 0.5 + 0.5) * width;
                const y = (Math.cos(Date.now() * 0.0002 + i) * 0.5 + 0.5) * height;
                ctx.beginPath();
                ctx.arc(x, y, 40, 0, Math.PI * 2);
                ctx.fill();
            }

            nodes.forEach((node, i) => {
                node.update();
                node.draw();

                // Connections
                for (let j = i + 1; j < nodes.length; j++) {
                    const n2 = nodes[j];
                    const dx = node.x - n2.x;
                    const dy = node.y - n2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(212, 175, 55, ${0.15 * (1 - dist / 150)})`;
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(n2.x, n2.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        resize();
        animate();

        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick);
        };
    }, []);

    const handleShieldParallax = (e) => {
        if (shieldRef.current) {
            const x = (window.innerWidth - e.pageX * 5) / 100;
            const y = (window.innerHeight - e.pageY * 5) / 100;
            shieldRef.current.style.transform = `rotate(3deg) translateX(${x}px) translateY(${y}px)`;
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            name: formData.name,
            email: formData.email,
            inquiryType: 'The Shield',
            message: `Lead from The Shield (${formData.market})`,
            details: {
                model: formData.model,
                market: formData.market,
                revenue: formData.revenue
            }
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Audit Request Submitted. A legal engineer will contact you shortly.');
                setModalOpen(false);
                setFormData({ name: '', email: '', model: 'E-commerce', market: 'US Only', revenue: '< $100k' });
            } else {
                alert('Error submitting request. Please try again.');
            }
        } catch (error) {
            alert('Error submitting request. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-gray-50 text-gray-900 font-sans selection:bg-gold-500 selection:text-navy-900 overflow-x-hidden relative" onMouseMove={handleShieldParallax}>
            <canvas ref={canvasRef} id="shield-canvas" className="shield-grid-canvas" style={{ opacity: 0.6 }}></canvas>

            {/* Navigation */}
            <nav className="bg-slate-900/80 backdrop-blur-md fixed top-0 left-0 w-full z-50 border-b border-gray-800">
                <div className="container mx-auto px-6 h-20 flex justify-between items-center text-white">
                    <Link to="/" className="flex items-center space-x-2 premium-gold-pulse">
                        <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-xl font-serif font-bold tracking-wide text-white">The Shield</span>
                    </Link>
                    <div className="hidden md:flex space-x-8 text-sm font-medium">
                        <a href="#compliance-box" className="hover:text-gold-500 transition">Compliance Box</a>
                        <a href="#audit-shield" className="hover:text-gold-500 transition">Audit Shield (Sub)</a>
                        <a href="#why-us" className="hover:text-gold-500 transition">Why Us</a>
                    </div>
                    <button
                        onClick={() => setModalOpen(true)}
                        className="bg-gold-500 text-navy-900 px-6 py-2 rounded-full font-semibold hover:bg-gold-600 transition"
                    >
                        Get Protected
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="shield-gradient text-navy-900 pt-32 pb-24 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-12 md:mb-0">
                        <div className="inline-block bg-navy-800/50 backdrop-blur-sm px-4 py-1 rounded-full text-gold-500 text-sm font-semibold mb-6 border border-gray-700" data-aos="fade-right">
                            Bank-Grade Protection • 100% Attorney Verified
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-navy-900 leading-tight mb-6 premium-gold-pulse" data-aos="fade-up" data-aos-delay="100">
                            Protect Your Brand with <br />
                            <span className="text-shimmer">Expert Compliance.</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-lg" data-aos="fade-up" data-aos-delay="300">
                            Don't risk your business with generic templates. Get custom, attorney-reviewed legal documents tailored to your specific industry risks.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="500">
                            <button
                                onClick={() => setModalOpen(true)}
                                className="shimmer-gold-btn text-navy-900 px-8 py-3 rounded-lg font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.6)] transition transform hover:scale-105 text-center"
                            >
                                Start Professional Audit
                            </button>
                            <a href="#audit-shield" className="border border-slate-300 px-8 py-3 rounded-lg font-medium hover:bg-white transition text-center text-slate-700">
                                View Maintenance Plans
                            </a>
                        </div>
                    </div>
                    <div className="md:w-1/2 relative">
                        <div
                            ref={shieldRef}
                            className="relative w-full max-w-md mx-auto aspect-[3/4] bg-white text-gray-800 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 transform rotate-3 flex flex-col items-center justify-center transition-transform duration-100 ease-out border border-gray-100"
                            data-aos="zoom-in-left" data-aos-delay="600"
                        >
                            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-16 h-16 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-navy-900">Verified Compliant</h3>
                            <p className="text-gray-500 mt-2 text-center">Issued by The Shield Experts</p>
                            <div className="mt-8 w-full border-t border-gray-200 pt-6">
                                <div className="flex justify-between text-sm text-gray-400">
                                    <span>Status</span>
                                    <span className="text-green-600 font-bold">Active</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-400 mt-2">
                                    <span>Last Review</span>
                                    <span className="text-navy-900 font-bold">Today</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Ecosystem Partners */}
            <section className="py-12 bg-slate-900 border-b border-gray-800 relative z-10">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-sm font-serif italic text-gray-400 mb-8">Trusted Ecosystem Partners</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 hover:opacity-100 transition-all duration-500">
                        <Link to="/ascend" className="group flex items-center gap-2 hover:scale-105 transition">
                            <div className="w-6 h-6 bg-white group-hover:bg-blue-600 rounded-tr rounded-bl flex items-center justify-center text-navy-900 group-hover:text-white font-bold text-[10px] transform rotate-45 transition">
                                <span className="transform -rotate-45">A</span>
                            </div>
                            <span className="font-bold text-xl text-white group-hover:text-blue-600 transition">Ascend</span>
                        </Link>
                        <Link to="/socket-logic" className="group flex items-center gap-2 hover:scale-105 transition">
                            <span className="font-mono font-bold text-xl text-white group-hover:text-[#00ff41] transition">SocketLogic_</span>
                        </Link>
                        <Link to="/apex" className="group flex items-center gap-2 hover:scale-105 transition">
                            <svg className="w-6 h-6 text-white group-hover:text-blue-500" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 12L7 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 12L17 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="font-bold text-xl text-white group-hover:text-blue-500 transition">Apex</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section id="why-us" className="py-24 bg-white/40 backdrop-blur-sm relative z-10">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">The Protection Paradox, <br /><span className="text-gold-500">Solved</span>.</h2>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                Until now, you had two bad choices: fast, cheap, and risky (online generators) OR slow, expensive, and confusing (traditional law firms).
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-600 font-bold">1</span>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-lg font-bold text-navy-900">Online Generators = Legal Roulette</h4>
                                        <p className="text-gray-500 text-sm">One-size-fits-all templates that leave you exposed to class-action lawsuits.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-600 font-bold">2</span>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-lg font-bold text-navy-900">Big Law = Big Billable Hours</h4>
                                        <p className="text-gray-500 text-sm">$500/hr just to say "hello." Slow communication and confusing jargon.</p>
                                    </div>
                                </div>
                                <div className="flex items-start bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl transform scale-[1.02]">
                                    <div className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-500 text-slate-900 font-bold">3</span>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-lg font-bold text-white">The Shield = Best of Both</h4>
                                        <p className="text-gray-300 text-sm">Attorney-drafted protection, delivered instantly via our platform, for a flat monthly fee.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2">
                            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden border border-slate-800">
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"></div>
                                <h3 className="text-2xl font-serif font-bold mb-8 text-center border-b border-slate-800 pb-4">Compliance Scorecard</h3>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-300">Speed</span>
                                        <div className="flex gap-4 text-sm font-bold">
                                            <span className="text-gray-500">Law Firm: 2wks</span>
                                            <span className="text-gold-500">Shield: Instant</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-300">Liability Check</span>
                                        <div className="flex gap-4 text-sm font-bold">
                                            <span className="text-red-500">Generator: None</span>
                                            <span className="text-gold-500">Shield: $100k</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-300">Updates</span>
                                        <div className="flex gap-4 text-sm font-bold">
                                            <span className="text-gray-500">Law Firm: $$$</span>
                                            <span className="text-gold-500">Shield: Free</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                                    <p className="italic text-gray-400 text-sm">"The only legal service that moves as fast as tech."</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Workflow Section */}
            <section className="py-24 bg-gray-100/50 backdrop-blur-sm relative z-10 border-y border-gray-200">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold text-navy-900">The Professional Process</h2>
                        <p className="text-gray-600 mt-4 text-lg">We don't use cookie-cutter generators. We use a rigorous 3-step audit.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-slate-900 scale-100 hover:scale-[1.02] transition">
                            <div className="w-12 h-12 bg-slate-100 text-navy-900 rounded-full flex items-center justify-center text-xl font-bold mb-6">1</div>
                            <h3 className="text-xl font-bold mb-4">Intake & Risk Analysis</h3>
                            <p className="text-gray-600">You submit your business details. Our team reviews your specific industry risks (e.g., GDPR, CCPA).</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-gold-500 scale-105 hover:scale-[1.07] transition z-10">
                            <div className="w-12 h-12 bg-gold-100 text-gold-600 rounded-full flex items-center justify-center text-xl font-bold mb-6">2</div>
                            <h3 className="text-xl font-bold mb-4">Expert Drafting</h3>
                            <p className="text-gray-600">We draft your Privacy Policy, Terms, and Refund policies manually, ensuring every clause is enforceable.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-slate-900 scale-100 hover:scale-[1.02] transition">
                            <div className="w-12 h-12 bg-slate-100 text-navy-900 rounded-full flex items-center justify-center text-xl font-bold mb-6">3</div>
                            <h3 className="text-xl font-bold mb-4">Verification & Updates</h3>
                            <p className="text-gray-600">You receive a "Verified Compliant" seal. We update your docs whenever laws change.</p>
                        </div>
                    </div>
                    <div className="text-center bg-white/80 backdrop-blur-md max-w-3xl mx-auto p-12 rounded-2xl shadow-2xl mt-16 border border-gray-100" data-aos="zoom-in">
                        <h3 className="text-3xl font-serif font-bold text-navy-900 mb-4">Start Your Intake</h3>
                        <p className="text-gray-600 mb-8 text-lg">Tell us about your business to get started with a free risk analysis.</p>
                        <button
                            onClick={() => setModalOpen(true)}
                            className="bg-slate-900 text-white px-12 py-4 rounded-lg font-bold text-xl hover:bg-gold-500 hover:text-navy-900 transition shadow-lg transform hover:-translate-y-1"
                        >
                            Begin Free Risk Analysis
                        </button>
                    </div>
                </div>
            </section>

            {/* Risks Section */}
            <section className="py-24 bg-white/30 backdrop-blur-sm relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <p className="text-gold-500 font-serif italic mb-2">Risk Prevention</p>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Threats We Neutralize</h2>
                        <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: 'GDPR Exposure', risk: 'Your privacy policy was copy-pasted. EU regulators are watching.', shield: 'Full audit + custom policy + proper consent.' },
                            { title: 'Brand Theft', risk: 'Fake accounts and stolen content. No legal way to fight back.', shield: 'Trademark + DMCA workflows + IP protection.' },
                            { title: 'Global Launch', risk: 'Launching in new markets blind to local regulations.', shield: 'Local legal review + localized Terms of Service.' },
                            { title: 'Refund Liability', risk: 'Loopholes in terms allow bad-faith chargebacks.', shield: 'Airtight rewrite + arbitration clause.' },
                            { title: 'Contractor Risk', risk: 'Misclassification could trigger employee audits.', shield: 'Agreement overhaul + compliance checklist.' },
                            { title: 'M&A Due Diligence', risk: 'Buried landmines in unknown target contracts.', shield: 'Due diligence audit + risk exposure analysis.' }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl group hover:border-gold-500/50 transition-all duration-500 shadow-lg hover:shadow-xl border border-gray-100" data-aos="fade-up" data-aos-delay={idx * 50}>
                                <div className="flex justify-between items-start mb-6">
                                    <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-red-200">RISK_DETECTED</span>
                                </div>
                                <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded-lg border-l-2 border-red-500">{item.risk}</p>
                                <div className="border-t border-gray-100 pt-4">
                                    <p className="text-xs font-bold text-gold-500 uppercase mb-1">Aegis Shield Protocol</p>
                                    <p className="text-sm text-gray-700 mb-3">{item.shield}</p>
                                    <div className="bg-green-50 text-green-700 text-xs font-bold px-3 py-2 rounded-lg text-center group-hover:bg-green-100 transition border border-green-100">Expected Status: SECURED</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="audit-shield" className="py-24 bg-slate-900 text-white relative z-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gold-500/5 pointer-events-none"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold">Professional Service Tiers</h2>
                        <p className="text-gray-400 mt-4 text-lg">Choose the level of protection your brand needs.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="bg-slate-800/80 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 hover:border-gold-500 transition duration-300" data-aos="flip-right">
                            <h3 className="text-2xl font-bold text-white">The Compliance Audit</h3>
                            <p className="text-gray-400 mt-2">A one-time overhaul of your legal stack.</p>
                            <div className="my-8">
                                <span className="text-5xl font-bold font-serif">$299</span> <span className="text-gray-500">/ once</span>
                            </div>
                            <ul className="space-y-4 text-gray-300 mb-8">
                                <li className="flex items-center"><svg className="w-5 h-5 text-gold-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Custom Privacy Policy</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-gold-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Terms of Service</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-gold-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Refund / Sales Terms</li>
                            </ul>
                            <button onClick={() => setModalOpen(true)} className="w-full py-3 border border-gold-500 text-gold-500 font-bold rounded-lg hover:bg-gold-500 hover:text-navy-900 transition">Get Started</button>
                        </div>
                        <div className="bg-white text-navy-900 rounded-2xl p-8 relative transform scale-105 shadow-2xl border-4 border-gold-500" data-aos="flip-left">
                            <div className="absolute -top-4 -right-4 bg-gold-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">RECOMMENDED</div>
                            <h3 className="text-2xl font-bold">The Audit Shield</h3>
                            <p className="text-gray-600 mt-2">Sleep soundly with continuous updates.</p>
                            <div className="my-8">
                                <span className="text-5xl font-bold font-serif">$49</span> <span className="text-gray-500">/ mo</span>
                            </div>
                            <ul className="space-y-4 text-gray-700 mb-8">
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> <strong>Everything in Audit Audit</strong></li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Law Updates (GDPR, CCPA)</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> $100k Identity Warranty</li>
                            </ul>
                            <button onClick={() => setModalOpen(true)} className="w-full py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition">Start Free Trial</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 border-t border-gray-800 text-white py-16 relative z-10">
                <div className="container mx-auto px-6 text-center">
                    <div className="flex items-center justify-center space-x-2 mb-8">
                        <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-xl font-serif font-bold tracking-wide">The Shield</span>
                    </div>
                    <p className="text-gray-500">&copy; {new Date().getFullYear()} The Shield. Scaling Safely Worldwide.</p>
                </div>
            </footer>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-navy-900/90 backdrop-blur-sm" onClick={() => setModalOpen(false)}></div>
                    <div className="bg-white rounded-2xl w-full max-w-lg relative z-10 overflow-hidden shadow-2xl border-t-8 border-gold-500" data-aos="zoom-in">
                        <div className="p-8">
                            <h3 className="text-3xl font-serif font-bold text-navy-900 mb-2">Secure Your Business</h3>
                            <p className="text-gray-500 mb-8">Start your legal audit. We assess your risk profile immediately.</p>
                            <form onSubmit={handleFormSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-navy-900 mb-1">Full Name</label>
                                    <input
                                        type="text" required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full border-gray-200 rounded-lg p-3 text-sm focus:ring-gold-500 focus:border-gold-500 border"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-navy-900 mb-1">Email Address</label>
                                    <input
                                        type="email" required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full border-gray-200 rounded-lg p-3 text-sm focus:ring-gold-500 focus:border-gold-500 border"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-navy-900 mb-1">Business Model</label>
                                        <select
                                            value={formData.model}
                                            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                            className="w-full border-gray-200 rounded-lg p-3 text-sm border"
                                        >
                                            <option>E-commerce</option>
                                            <option>SaaS</option>
                                            <option>Agency</option>
                                            <option>High Risk</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-navy-900 mb-1">Revenue</label>
                                        <select
                                            value={formData.revenue}
                                            onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                                            className="w-full border-gray-200 rounded-lg p-3 text-sm border"
                                        >
                                            <option>&lt; $100k</option>
                                            <option>$100k - $1M</option>
                                            <option>$1M - $5M</option>
                                            <option>$5M+</option>
                                        </select>
                                    </div>
                                </div>
                                <button
                                    type="submit" disabled={isSubmitting}
                                    className="w-full py-4 bg-slate-900 text-white rounded-lg font-bold text-lg hover:bg-gold-500 hover:text-navy-900 transition mt-4"
                                >
                                    {isSubmitting ? 'Processing...' : 'Start Legal Audit'}
                                </button>
                            </form>
                        </div>
                        <div className="bg-gray-50 p-4 text-center">
                            <button onClick={() => setModalOpen(false)} className="text-gray-400 text-sm font-medium hover:text-gray-600">Close Window</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TheShield;
