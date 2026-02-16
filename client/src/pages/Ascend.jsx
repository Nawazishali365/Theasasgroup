import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Ascend.css';

const Ascend = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        website: '',
        spend: '< $5k',
        goal: 'Scale Revenue'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Scanner state
    const [scanStep, setScanStep] = useState('input'); // 'input', 'progress', 'results'
    const [scanStatus, setScanStatus] = useState('Initializing Protocol...');
    const [competitorUrl, setCompetitorUrl] = useState('');
    const [scanNiche, setScanNiche] = useState('ecom');
    const [scanInsight, setScanInsight] = useState('');

    const canvasRef = useRef(null);

    useEffect(() => {
        // Initialize AOS
        AOS.init({
            once: true,
            offset: 100,
            duration: 800,
            easing: 'ease-out-cubic',
        });

        // Canvas Animation
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        class DataParticle {
            constructor(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : Math.random() * height + height;
                this.speed = Math.random() * 1.5 + 0.5;
                this.size = Math.random() * 2 + 1;
                this.alpha = Math.random() * 0.5 + 0.1;
                this.width = Math.random() * 2 + 1;
                this.height = Math.random() * 10 + 5;
            }

            update() {
                this.y -= this.speed;
                if (this.y < -50) {
                    this.y = height + 50;
                    this.x = Math.random() * width;
                }
            }

            draw() {
                ctx.fillStyle = `rgba(59, 130, 246, ${this.alpha})`;
                ctx.beginPath();
                ctx.roundRect(this.x, this.y, this.width, this.height, 2);
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < 60; i++) {
                particles.push(new DataParticle(true));
            }
        };

        let animationFrameId;
        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.strokeStyle = `rgba(59, 130, 246, 0.1)`;
            ctx.lineWidth = 1;

            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.update();
                p.draw();

                for (let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dx = Math.abs(p.x - p2.x);
                    let dy = Math.abs(p.y - p2.y);

                    if (dx < 20 && dy < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', () => {
            resize();
            initParticles();
        });

        resize();
        initParticles();
        animate();

        // Cleanup
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    // 3D Tilt Effect logic
    const handleTilt = (e, card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const resetTilt = (card) => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };

    const runScan = () => {
        if (!competitorUrl) {
            alert("Please enter a URL to scan.");
            return;
        }

        setScanStep('progress');
        const steps = [
            "Resolving DNS...",
            "Analyzing Ad Library...",
            "Detecting Tracking Pixels...",
            "Quantifying Traffic Value...",
            "Identifying Strategy Gaps..."
        ];

        let i = 0;
        const interval = setInterval(() => {
            if (i < steps.length) {
                setScanStatus(steps[i]);
                i++;
            } else {
                clearInterval(interval);
                finishScan();
            }
        }, 600);
    };

    const finishScan = () => {
        setScanStep('results');
        let insight = "";
        if (scanNiche === 'ecom') {
            insight = "Insight: Competitor is validating high-intent traffic on <strong class='text-blue-300'>TikTok Shop</strong> while avoiding high-CPM Meta auctions. Opportunity to capture 15-20% cheaper conversions.";
        } else if (scanNiche === 'saas') {
            insight = "Insight: Competitor is aggressively bidding on <strong class='text-blue-300'>'Alternative to YourBrand'</strong> keywords. They are siphoning your bottom-of-funnel leads.";
        } else {
            insight = "Insight: Competitor lacks <strong class='text-blue-300'>Local Service Ads (LSA)</strong> presence. Immediate opportunity to dominate 'Near Me' intent with 3x higher click-through-rate.";
        }
        setScanInsight(insight);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            name: formData.name,
            email: formData.email,
            inquiryType: 'Ascend',
            message: `Ascend Growth Lead (${formData.goal})`,
            details: {
                website: formData.website || "N/A",
                spend: formData.spend,
                goal: formData.goal
            }
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Request received! We will analyze your brand and text you shortly.');
                setModalOpen(false);
                setFormData({ name: '', email: '', website: '', spend: '< $5k', goal: 'Scale Revenue' });
            } else {
                alert('Error sending request. Please try again.');
            }
        } catch (error) {
            alert('Error sending request. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="text-slate-900 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden relative">
            <canvas ref={canvasRef} id="ascend-canvas"></canvas>

            {/* Navigation */}
            <nav className="premium-glass fixed top-0 left-0 w-full z-50">
                <div className="container mx-auto px-6 h-20 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-tr-xl rounded-bl-xl flex items-center justify-center text-white font-bold transform rotate-45">
                            <span className="transform -rotate-45">A</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight ml-2">Ascend <span className="text-blue-600">Studio</span></span>
                    </Link>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <a href="#why-us" className="hover:text-blue-600 transition">Why Us</a>
                        <a href="#services" className="hover:text-blue-600 transition">Growth Teams</a>
                        <a href="#portal" className="hover:text-blue-600 transition">Client Portal</a>
                        <a href="#case-studies" className="hover:text-blue-600 transition">Results</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setModalOpen(true)}
                            className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition"
                        >
                            Hire Growth Team
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="pt-24 pb-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-3xl opacity-50 z-0"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-3xl opacity-50 z-0"></div>

                <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-100" data-aos="fade-right">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            System Online v2.4
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]" data-aos="fade-up" data-aos-delay="100">
                            The Operating System<br />
                            <span className="gradient-text">for Consumer Growth.</span>
                        </h1>
                        <p className="text-xl text-slate-500 mb-10 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
                            Don't just hire an agency. <strong>Install a growth engine.</strong> We combine world-class talent with proprietary AI to scale your brand 24/7.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="300">
                            <button
                                onClick={() => setModalOpen(true)}
                                className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                            >
                                <span>Install Growth OS</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </button>
                            <a
                                href="#case-studies"
                                className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition flex items-center justify-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                See Our Results
                            </a>
                        </div>
                        <div className="mt-10 flex items-center gap-4 text-sm text-slate-500">
                            <div className="flex -space-x-2">
                                <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
                                <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white"></div>
                                <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white"></div>
                                <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">+40</div>
                            </div>
                            <span>Experts armed with <span className="font-bold text-blue-600">Proprietary AI Modeling</span>.</span>
                        </div>
                    </div>

                    <div className="md:w-1/2 relative flex flex-col gap-6">
                        {/* Sarah Jenkins Card */}
                        <div
                            className="bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 relative z-20 transition-all tilt-card"
                            data-aos="zoom-in-left"
                            data-aos-delay="400"
                            onMouseMove={(e) => handleTilt(e, e.currentTarget)}
                            onMouseLeave={(e) => resetTilt(e.currentTarget)}
                        >
                            <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-full overflow-hidden flex items-center justify-center">
                                    <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Sarah Jenkins</h4>
                                    <p className="text-xs text-blue-600 font-bold uppercase">Senior Media Buyer • Assigned to You</p>
                                </div>
                                <div className="ml-auto bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                    Online
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600">
                                    "The <span className="font-bold text-blue-600">Ascend AI Core</span> flagged creative fatigue in Ad Set B at 3:00 AM. I've already deployed the new variations and we're seeing the CPA stabilize."
                                </div>
                                <div className="h-1 w-full bg-slate-100 rounded overflow-hidden">
                                    <div className="h-full bg-blue-600 w-3/4"></div>
                                </div>
                                <div className="flex justify-between text-xs font-medium text-slate-500">
                                    <span>AI Detection Speed</span>
                                    <span>Instant</span>
                                </div>
                            </div>
                        </div>

                        {/* Market Intelligence Scanner */}
                        <div
                            className="bg-[#0F172A] rounded-2xl shadow-[0_0_40px_rgba(249,115,22,0.3)] p-6 border-2 border-orange-500 relative z-20 text-white overflow-hidden tilt-card premium-glass-dark"
                            data-aos="zoom-in-left"
                            data-aos-delay="600"
                            onMouseMove={(e) => handleTilt(e, e.currentTarget)}
                            onMouseLeave={(e) => resetTilt(e.currentTarget)}
                        >
                            <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                                <h3 className="font-bold text-lg text-orange-400">Market Intelligence Scanner</h3>
                                <span className="text-xs bg-orange-600 px-2 py-1 rounded text-white font-bold animate-pulse">LIVE ACCESS</span>
                            </div>

                            {scanStep === 'input' && (
                                <div id="scanner-input">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs text-slate-400 uppercase font-bold">Target Niche</label>
                                            <select
                                                value={scanNiche}
                                                onChange={(e) => setScanNiche(e.target.value)}
                                                className="w-full bg-slate-800 mt-1 p-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-600 border border-slate-700"
                                            >
                                                <option value="ecom">E-Commerce / DTC</option>
                                                <option value="saas">SaaS / B2B Tech</option>
                                                <option value="local">Local Service / Lead Gen</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs text-slate-400 uppercase font-bold">Competitor URL</label>
                                            <div className="flex items-center mt-1">
                                                <span className="bg-slate-800 p-2 rounded-l text-slate-400 border border-r-0 border-slate-700">https://</span>
                                                <input
                                                    type="text"
                                                    value={competitorUrl}
                                                    onChange={(e) => setCompetitorUrl(e.target.value)}
                                                    placeholder="competitor.com"
                                                    className="w-full bg-slate-800 p-2 rounded-r text-white focus:outline-none focus:ring-2 focus:ring-blue-600 border border-l-0 border-slate-700"
                                                />
                                            </div>
                                        </div>
                                        <button
                                            onClick={runScan}
                                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                            </svg>
                                            Scan for Opportunities
                                        </button>
                                    </div>
                                </div>
                            )}

                            {scanStep === 'progress' && (
                                <div id="scan-progress" className="h-64 flex flex-col items-center justify-center p-6 text-center">
                                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                                    <p className="text-blue-400 font-mono text-sm mb-2">{scanStatus}</p>
                                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 animate-loadBar" style={{ width: '100%' }}></div>
                                    </div>
                                </div>
                            )}

                            {scanStep === 'results' && (
                                <div id="scan-results" className="space-y-4">
                                    <div className="bg-green-900/20 border border-green-500/30 p-3 rounded-lg flex items-start gap-3">
                                        <span className="text-green-400 mt-1">✓</span>
                                        <div>
                                            <h4 className="text-sm font-bold text-green-400">Scan Complete</h4>
                                            <p className="text-xs text-slate-300">Target analyzed successfully.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-slate-400 uppercase">Key Findings:</p>
                                        <div
                                            className="text-sm text-white font-medium bg-slate-800 p-3 rounded border-l-2 border-blue-500"
                                            dangerouslySetInnerHTML={{ __html: scanInsight }}
                                        ></div>
                                    </div>

                                    <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-4 rounded-lg border border-blue-700/50 text-center">
                                        <p className="text-xs text-blue-300 font-bold uppercase mb-1">Market Gap Value</p>
                                        <h4 className="text-2xl font-bold text-white">High Potential</h4>
                                        <button onClick={() => setModalOpen(true)} className="mt-3 w-full bg-white text-slate-900 hover:bg-slate-200 font-bold py-2 rounded text-sm transition">
                                            Unlock Defense Strategy
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-slate-500 text-center italic">Report expires in 15:00 minutes.</p>
                                    <button onClick={() => setScanStep('input')} className="block w-full text-[10px] text-slate-600 hover:text-slate-400 mt-2">New Scan</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Ecosystem Partners */}
            <section className="py-12 bg-white/40 backdrop-blur-sm border-b border-slate-200 relative z-10">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Proudly Partnered With</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                        <Link to="/socket-logic" className="group flex items-center gap-2 hover:opacity-100 transition">
                            <span className="font-mono font-bold text-xl text-slate-800 group-hover:text-[#00ff41]">SocketLogic<span className="text-slate-600 group-hover:text-gray-400 transition">Labs</span>_</span>
                        </Link>

                        <Link to="/the-sheild" className="group flex items-center gap-2 hover:opacity-100 transition">
                            <svg className="w-6 h-6 text-slate-800 group-hover:text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span className="font-serif font-bold text-xl text-slate-800 group-hover:text-[#D4AF37]">The Shield</span>
                        </Link>

                        <Link to="/apex" className="group flex items-center gap-2 hover:opacity-100 transition">
                            <svg className="w-6 h-6 text-slate-800 group-hover:text-blue-600" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 12L7 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 12L17 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="font-bold text-xl text-slate-800 group-hover:text-blue-600">Apex <span className="text-slate-600 group-hover:text-blue-400 transition">Partners</span></span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section id="why-us" className="py-24 bg-white/60 backdrop-blur-sm border-b border-slate-100 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2">
                            <div className="inline-block bg-red-50 text-red-600 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider mb-6 border border-red-100">The Old Way is Dead</div>
                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">The Agency Model<br /><span className="text-red-500 decoration-4 decoration-red-500">Is Broken</span>.</h2>
                            <p className="text-lg text-slate-500 mb-6 leading-relaxed">
                                Traditional agencies bill you for "hours" and "learning curves." They are slow, opaque, and incentivized to do the bare minimum.
                            </p>
                            <p className="text-lg text-slate-900 font-medium mb-8">
                                Ascend is different. We are built like a software company. We ship <span className="text-blue-600 font-bold">Experiments</span>, not just ads. We bill for <span className="text-blue-600 font-bold">Impact</span>, not just effort.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <span className="font-bold text-slate-400">Typical Agency</span>
                                    <span className="text-slate-400">2 Weeks to Launch</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-blue-600 text-white rounded-lg shadow-lg shadow-blue-200 transform scale-105 transition-transform">
                                    <span className="font-bold flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                        </svg>
                                        Ascend
                                    </span>
                                    <span className="font-bold">48 Hours to Launch</span>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 relative">
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { value: 'Top 1%', label: 'Talent Acceptance Rate' },
                                    { value: '24/7', label: 'Campaign Monitoring' },
                                    { value: '100%', label: 'Data Transparency' },
                                    { value: '0', label: 'Long-term Contracts' }
                                ].map((item, idx) => (
                                    <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-blue-200 transition">
                                        <div className="text-4xl font-bold text-blue-600 mb-2">{item.value}</div>
                                        <div className="text-sm text-slate-500 font-medium">{item.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 bg-slate-50/50 backdrop-blur-sm relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">We Don't Just Give You Software.<br />We Give You <span className="text-blue-600">Experts</span>.</h2>
                        <p className="text-slate-500 text-lg">Your growth strategy is executed by a dedicated pod of specialists, backed by our proprietary data platform.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                id: '01',
                                title: 'Paid Acquisition',
                                description: 'Our media buyers manage your ad spend across Meta, Google, and TikTok. We test creatives relentlessly to find winners.',
                                points: ['Creative Strategy', 'Audience Targeting', 'Daily Optimization'],
                                color: 'blue'
                            },
                            {
                                id: '02',
                                title: 'Retention & Email',
                                description: 'Acquiring a customer is only half the battle. Our retention specialists build automated flows that turn one-time buyers into loyal fans.',
                                points: ['Email/SMS Automations', 'Lifecycle Mapping', 'Churn Reduction'],
                                color: 'indigo'
                            },
                            {
                                id: '03',
                                title: 'Creative Studio',
                                description: 'Performance creative that converts. Our designers and copywriters build high-impact assets tailored for the feed.',
                                points: ['UGC Production', 'Static & Video Ads', 'Landing Page Design'],
                                color: 'purple'
                            }
                        ].map((service, idx) => (
                            <div
                                key={idx}
                                data-aos="fade-up"
                                className="glass-panel p-8 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 tilt-card premium-glass"
                                onMouseMove={(e) => handleTilt(e, e.currentTarget)}
                                onMouseLeave={(e) => resetTilt(e.currentTarget)}
                            >
                                <div className={`w-14 h-14 bg-${service.color}-50 rounded-xl flex items-center justify-center text-${service.color}-600 mb-6 font-bold text-2xl`}>
                                    {service.id}
                                </div>
                                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                                <p className="text-slate-500 mb-6">{service.description}</p>
                                <ul className="space-y-2 text-sm text-slate-600">
                                    {service.points.map((point, pIdx) => (
                                        <li key={pIdx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies Section */}
            <section id="case-studies" className="py-24 bg-white/70 backdrop-blur-sm relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Problems We <span className="text-blue-600">Solve</span>.</h2>
                        <p className="text-slate-500 text-lg">Common growth blockers and how Ascend can help you break through.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: '"We can\'t scale past $50k/mo"',
                                problem: 'Creative fatigue hits, CPMs spike, and every winning ad dies after 2 weeks.',
                                solution: 'AI-powered creative velocity testing. We launch 50+ variations/week to find new winners before fatigue sets in.',
                                expected: 'Expected: Scale to $300k+/mo'
                            },
                            {
                                title: '"Our CAC is killing margins"',
                                problem: 'You\'re paying too much per lead. Competitors are bidding you out of your own market.',
                                solution: 'Deep audience segmentation and exclusion lists. We find cheaper pockets of demand your competition ignores.',
                                expected: 'Expected: -30% to -50% CAC'
                            },
                            {
                                title: '"We need users, fast"',
                                problem: 'New app launch or funding deadline approaching. You need explosive, not linear, growth.',
                                solution: 'Viral loop engineering + influencer micro-campaigns. We design shareability into your product\'s DNA.',
                                expected: 'Expected: 10k+ Users in 30 days'
                            },
                            {
                                title: '"iOS14 broke our tracking"',
                                problem: 'Attribution is a mess. You can\'t tell which ads are actually driving sales anymore.',
                                solution: 'Server-side CAPI integration + broad targeting strategies that don\'t rely on pixel data.',
                                expected: 'Expected: Regain 3-4x ROAS visibility'
                            },
                            {
                                title: '"Our launches underperform"',
                                problem: 'You pour money into a product launch, but the hype fizzles and sales plateau after day one.',
                                solution: 'Full-funnel launch architecture: webinar sequences, email warm-ups, urgency stacking, and retargeting waves.',
                                expected: 'Expected: 5-10x launch revenue'
                            },
                            {
                                title: '"We\'re invisible locally"',
                                problem: 'National brands dominate search. Your local service business can\'t compete for attention.',
                                solution: 'Hyper-local geo-fencing + Google Local Service Ads optimization to own your zip code.',
                                expected: 'Expected: Booked-out capacity'
                            }
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                data-aos="zoom-in"
                                className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-xl transition duration-300 group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Pain Point</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                                <p className="text-slate-500 text-sm mb-4">{item.problem}</p>
                                <div className="border-t border-slate-200 pt-4">
                                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Our Approach</p>
                                    <p className="text-sm text-slate-700 mb-3">{item.solution}</p>
                                    <div className="bg-green-50 text-green-700 text-sm font-bold px-3 py-2 rounded-lg text-center group-hover:bg-green-100 transition">{item.expected}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portal Preview */}
            <section id="portal" class="py-24 bg-slate-900 text-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between mb-16">
                        <div className="md:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Total Transparency.</h2>
                            <p className="text-slate-400 text-lg">We don't hide behind monthly PDF reports. You get 24/7 access to the same live dashboard our media buyers use.</p>
                        </div>
                        <div className="mt-8 md:mt-0">
                            <button className="border border-slate-600 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition">Explore Demo Portal</button>
                        </div>
                    </div>

                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 shadow-2xl" data-aos="zoom-in-up">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                                <p className="text-sm font-medium text-slate-400 mb-2">Revenue (YTD)</p>
                                <h4 className="text-3xl font-bold text-white">$1,245,200</h4>
                                <div className="flex items-center mt-2 text-green-400 text-sm">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                                    </svg>
                                    +24% vs last year
                                </div>
                            </div>
                            <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                                <p className="text-sm font-medium text-slate-400 mb-2">Blended ROAS</p>
                                <h4 className="text-3xl font-bold text-white">4.2x</h4>
                                <div className="flex items-center mt-2 text-green-400 text-sm">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                                    </svg>
                                    Target Met
                                </div>
                            </div>
                            <div className="col-span-1 md:col-span-1 bg-slate-900 p-6 rounded-lg border border-slate-700 flex flex-col justify-center">
                                <p className="text-sm font-medium text-slate-400 mb-2">Campaign Performance</p>
                                <div className="flex items-end gap-2 h-20">
                                    <div className="w-1/5 bg-blue-600 h-[40%] rounded-t"></div>
                                    <div className="w-1/5 bg-blue-600 h-[60%] rounded-t"></div>
                                    <div className="w-1/5 bg-blue-600 h-[80%] rounded-t"></div>
                                    <div className="w-1/5 bg-blue-500 h-[50%] rounded-t"></div>
                                    <div className="w-1/5 bg-blue-400 h-[90%] rounded-t relative group">
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">This Week</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* High-Stakes CTA Section */}
            <section id="contact-cta" className="py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
                    <div className="text-left">
                        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-8">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider">Strategic Priority</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Precious Market Clarity.</h2>
                        <p className="text-xl text-slate-500 mb-10 leading-relaxed">
                            In a noisy market, clarity is your most valuable asset. Identify the <span className="text-slate-900 font-semibold">hidden revenue gems</span> your competitors are missing.
                            <br /><br />
                            Our data defense layer acts as a prism, refracting chaos into actionable growth vectors.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => setModalOpen(true)}
                                className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                            >
                                <span>Deploy Strategy</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                </svg>
                            </button>
                            <button
                                onClick={() => setModalOpen(true)}
                                className="px-8 py-4 bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 font-semibold rounded-full transition flex items-center justify-center"
                            >
                                Request Audit
                            </button>
                        </div>
                    </div>

                    <div className="relative h-[450px] flex justify-center items-center">
                        <div className="prism-glow"></div>
                        <div className="prism-sparkle"></div>
                        <div className="prism-sparkle"></div>
                        <div className="prism-sparkle"></div>
                        <div className="prism-sparkle"></div>
                        <div className="prism-scene">
                            <div className="prism-container">
                                <div className="prism-core"></div>
                                <div className="prism-face front"></div>
                                <div className="prism-face back"></div>
                                <div className="prism-face right"></div>
                                <div className="prism-face left"></div>
                                <div className="prism-face top"></div>
                                <div className="prism-face bottom"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white py-12 border-t border-slate-100">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center gap-2 mb-4 md:mb-0">
                        <div className="w-6 h-6 bg-blue-600 rounded-tr-lg rounded-bl-lg flex items-center justify-center text-white font-bold text-xs transform rotate-45">
                            <span className="transform -rotate-45">A</span>
                        </div>
                        <span className="font-bold text-lg tracking-tight ml-2">Ascend <span className="text-blue-600">Studio</span></span>
                    </div>
                    <div className="text-slate-500 text-sm flex flex-col items-end gap-2">
                        <span>&copy; {new Date().getFullYear()} Ascend Growth Studio. Scaling Brands Worldwide.</span>
                    </div>
                </div>
            </footer>

            {/* Contact Modal */}
            {modalOpen && (
                <div id="contactModal" className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setModalOpen(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start">
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                        <h3 className="text-2xl leading-6 font-bold text-gray-900" id="modal-title">Scale with Ascend</h3>
                                        <div className="mt-2">
                                            <p className="text-sm text-gray-500 mb-6">Tell us about your growth goals. We usually reply within 2 hours.</p>
                                            <form onSubmit={handleFormSubmit}>
                                                <div className="space-y-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700">Name</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            value={formData.name}
                                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                                        <input
                                                            type="email"
                                                            required
                                                            value={formData.email}
                                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700">Company Website</label>
                                                        <input
                                                            type="url"
                                                            placeholder="https://"
                                                            value={formData.website}
                                                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700">Monthly Ad Spend</label>
                                                        <select
                                                            value={formData.spend}
                                                            onChange={(e) => setFormData({ ...formData, spend: e.target.value })}
                                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                                                        >
                                                            <option value="< $5k">&lt; $5k / mo</option>
                                                            <option value="$5k - $20k">$5k - $20k / mo</option>
                                                            <option value="$20k - $50k">$20k - $50k / mo</option>
                                                            <option value="$50k+">$50k+ / mo</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700">Primary Goal</label>
                                                        <select
                                                            value={formData.goal}
                                                            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                                                        >
                                                            <option value="Scale Revenue">Scale Revenue Aggressively</option>
                                                            <option value="Fix ROAS">Fix Broken ROAS/CPA</option>
                                                            <option value="Creative Strategy">Need Better Creative Strategy</option>
                                                            <option value="Full Management">Full Marketing Management</option>
                                                            <option value="Other">Other</option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="mt-6">
                                                    <button
                                                        type="submit"
                                                        disabled={isSubmitting}
                                                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm transition"
                                                    >
                                                        {isSubmitting ? 'Sending...' : 'Request Growth Audit'}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button
                                    type="button"
                                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition"
                                    onClick={() => setModalOpen(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Ascend;
