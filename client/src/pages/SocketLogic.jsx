import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './SocketLogic.css';

const SocketLogic = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectType: 'New Build',
        stack: '',
        challenge: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Terminal state
    const [terminalHistory, setTerminalHistory] = useState([
        { type: 'system', text: 'SocketLogic OS v1.0.4 initialized...' },
        { type: 'system', text: 'Type \'audit\' to begin analysis.' }
    ]);
    const [terminalInput, setTerminalInput] = useState('');
    const terminalRef = useRef(null);

    // Simulator state
    const [simView, setSimView] = useState('input'); // 'input', 'running', 'result'
    const [simProgress, setSimProgress] = useState(0);
    const [simData, setSimData] = useState({
        status: 'Injecting 1,000 Records...',
        apiHealth: 'OK',
        latency: '12ms',
        queue: '0'
    });

    useEffect(() => {
        AOS.init({
            once: true,
            offset: 80,
            duration: 800,
            easing: 'ease-out-cubic'
        });

        // Neural Node Network Animation
        const canvas = document.getElementById('matrix-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let animationFrameId;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Mouse interactivity
                if (mouse.x && mouse.y) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 150) {
                        this.x -= dx * 0.01;
                        this.y -= dy * 0.01;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 255, 65, 0.5)';
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const count = Math.floor((width * height) / 15000);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const mouse = { x: null, y: null };
        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };
        window.addEventListener('mousemove', handleMouseMove);

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = '#050505';
            ctx.fillRect(0, 0, width, height);

            // Draw Perspective Grid (Subtle)
            ctx.strokeStyle = 'rgba(0, 255, 65, 0.05)';
            ctx.lineWidth = 1;
            const horizon = height * 0.4;
            const gridSpacing = 50;

            for (let i = -width; i < width * 2; i += gridSpacing * 2) {
                ctx.beginPath();
                ctx.moveTo(width / 2, horizon);
                ctx.lineTo(i, height);
                ctx.stroke();
            }

            // Update and Draw Particles
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                p1.update();
                p1.draw();

                // Draw connections
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 255, 65, ${0.2 * (1 - distance / 150)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }

                // Connection to mouse
                if (mouse.x && mouse.y) {
                    const dx = p1.x - mouse.x;
                    const dy = p1.y - mouse.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 200) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 255, 65, ${0.3 * (1 - distance / 200)})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        resize();
        draw();
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const handleTerminalCommand = (e) => {
        if (e.key === 'Enter' && terminalInput.trim()) {
            const cmd = terminalInput.trim().toLowerCase();

            setTerminalHistory(prev => [
                ...prev,
                { type: 'command', text: cmd }
            ]);

            let response = '';
            if (cmd === 'audit') {
                response = `<span class="text-yellow-500">analyzing stack...</span><br>
[WARN] 3 manual CSV exports detected.<br>
[WARN] API Rate limit risk in /sync-products.<br>
[INFO] 12 hours/week of potential automation found.<br>
<br>
<span class="text-neon-green">RECOMMENDATION: Apply 'Integration Level 1' patch. <a href='#contact' class='underline'>Deploy Now</a>.</span>`;
            } else if (cmd === 'help') {
                response = 'Available commands: audit, ping, clear, contact';
            } else if (cmd === 'clear') {
                setTerminalHistory([]);
                setTerminalInput('');
                return;
            } else if (cmd === 'contact') {
                response = "Redirecting to com-link... <span class='text-neon-green cursor-pointer' onclick='document.getElementById(\"contactModal\").classList.remove(\"hidden\")'>Click here</span>";
            } else {
                response = "Command not found. Type 'help'.";
            }

            setTerminalHistory(prev => [
                ...prev,
                { type: 'response', text: response }
            ]);

            setTerminalInput('');

            // Scroll to bottom
            setTimeout(() => {
                if (terminalRef.current) {
                    terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
                }
            }, 0);
        }
    };

    const runSimulation = () => {
        setSimView('running');
        setSimProgress(0);

        const interval = setInterval(() => {
            setSimProgress(prev => {
                const newProgress = prev + 2;

                if (newProgress < 30) {
                    setSimData({
                        status: 'Injecting 1,000 Records...',
                        apiHealth: 'OK',
                        latency: '12ms',
                        queue: '0'
                    });
                } else if (newProgress < 60) {
                    setSimData({
                        status: 'Injecting 5,000 Records...',
                        apiHealth: 'OK',
                        latency: '450ms',
                        queue: '120'
                    });
                } else {
                    setSimData({
                        status: 'Injecting 10,000 Records...',
                        apiHealth: 'FAIL',
                        latency: 'TIMEOUT',
                        queue: '999'
                    });
                }

                if (newProgress >= 85) {
                    clearInterval(interval);
                    setSimView('result');
                }

                return newProgress;
            });
        }, 50);
    };

    const resetSim = () => {
        setSimView('input');
        setSimProgress(0);
        setSimData({
            status: 'Injecting 1,000 Records...',
            apiHealth: 'OK',
            latency: '12ms',
            queue: '0'
        });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            name: formData.name,
            email: formData.email,
            inquiryType: 'SocketLogic',
            message: formData.challenge || 'SocketLogic Engineering Req',
            details: {
                projectType: formData.projectType,
                stack: formData.stack || "Not specified"
            }
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Transmission Received. Engineering ticket created.');
                setModalOpen(false);
                setFormData({ name: '', email: '', projectType: 'New Build', stack: '', challenge: '' });
            } else {
                alert('Upload Failed. Check network connection.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Upload Failed. Check network connection.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const services = [
        {
            title: 'Custom Integration Service',
            description: 'We manually architect connections between your disparate SaaS tools.',
            quote: '"Your team stops entering data twice. Our engineers make Slack, Hubspot, and Shopify talk to each other."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            ),
            color: 'neon-green',
            delay: 0
        },
        {
            title: 'Backend Architecture',
            description: 'Our developers build robust databases and microservices for you.',
            quote: '"We don\'t just sell software; we write the code that powers your specific business model."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            ),
            color: 'white',
            delay: 0
        },
        {
            title: 'Enterprise AI Architecture',
            description: 'Fine-tuned LLMs, RAG Pipelines, and Autonomous Agent Swarms.',
            quote: '"We don\'t just use ChatGPT. We train private neural networks on your company data to automate complex decision-making."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            ),
            color: 'purple-500',
            delay: 0
        },
        {
            title: 'Efficiency Consulting',
            description: 'Code Refactoring, Cloud Cost Reviews, Speed Optimization.',
            quote: '"Your system is slow. Our experts log in, debug it, and make it fly."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            ),
            color: 'blue-500',
            delay: 0
        },
        {
            title: 'Cybersecurity & SOC',
            description: '24/7 Security Operations Center, Threat Detection, Incident Response.',
            quote: '"We monitor, detect, and neutralize threats before they breach your perimeter."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            ),
            color: 'red-500',
            delay: 0
        },
        {
            title: 'Server & Systems Administration',
            description: 'Linux/Windows Server Management, Patching, Hardening & Optimization.',
            quote: '"Your servers run 24/7. Our sysadmins ensure they run flawlessly."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            ),
            color: 'cyan-500',
            delay: 0
        },
        {
            title: 'Network Design & Optimization',
            description: 'Infrastructure Design, VLAN Setup, Firewall Configuration & Performance Tuning.',
            quote: '"From greenfield builds to network overhauls—we engineer connectivity that scales."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2zM8 7h8M7 10v4M17 10v4M8 17h8" />
            ),
            color: 'orange-500',
            delay: 0
        },
        {
            title: 'IT Support & Consultancy',
            description: 'Help Desk, Technical Advisory, IT Strategy & Roadmap Planning.',
            quote: '"On-demand expertise. From daily tickets to CTO-level strategy sessions."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            ),
            color: 'pink-500',
            delay: 0
        },
        {
            title: 'Monitoring & Alerting Solutions',
            description: 'Prometheus, Grafana, PagerDuty Integration & Custom Dashboards.',
            quote: '"Real-time visibility. Know about problems before your users do."',
            icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            ),
            color: 'yellow-500',
            delay: 0
        }
    ];

    return (
        <div className="cyberpunk-bg min-h-screen text-white font-sans selection:bg-[#00ff41] selection:text-black relative">
            <canvas id="matrix-canvas"></canvas>
            <div className="scanline-overlay"></div>

            <div className={`transition-all duration-500 ${modalOpen ? 'modal-active-blur' : ''}`}>

                {/* Navbar */}
                <nav className="border-b border-[#333333] py-4 bg-[#0D0D0D]/90 backdrop-blur fixed w-full z-50" data-aos="fade-down" data-aos-duration="800">
                    <div className="container mx-auto px-6 flex justify-between items-center">
                        <Link to="/" className="text-xl font-bold tracking-tighter text-[#00ff41]">
                            SocketLogic<span className="text-white">Labs</span>_
                        </Link>
                        <div className="hidden md:flex space-x-8 text-sm text-gray-400">
                            <a href="#why-us" className="hover:text-white transition">./why_us</a>
                            <a href="#pillars" className="hover:text-white transition">./services</a>
                            <a href="#results" className="hover:text-white transition">./solutions</a>
                            <a href="#terminal-demo" className="hover:text-white transition">./demo</a>
                        </div>
                        <button
                            onClick={() => setModalOpen(true)}
                            className="border border-[#00ff41] text-[#00ff41] px-6 py-2 text-sm hover:bg-[#00ff41] hover:text-black transition duration-300"
                        >
                            init_audit()
                        </button>
                    </div>
                </nav>

                {/* Hero */}
                <header className="min-h-screen flex items-center relative overflow-hidden pt-20"
                    style={{
                        backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                    }}
                >
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl">
                            <p className="text-[#00ff41] mb-4 drop-shadow-[0_0_10px_rgba(0,255,65,0.5)]" data-aos="fade-right">&gt; Labs Status: SYSTEM_READY</p>
                            <h1 className="text-5xl md:text-7xl font-mono font-bold leading-tight mb-6 text-glitch" data-text="The Automation Infrastructure." data-aos="fade-right" data-aos-delay="100">
                                The Automation <br />
                                <span className="text-white">Infrastructure.</span>
                                <span className="text-[#00ff41] cursor-blink">_</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed" data-aos="fade-right" data-aos-delay="200">
                                We don't just write code. <strong>We build the backbone.</strong> Custom architectures and autonomous agent swarms that let you scale to $100M+ without headcount.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="400">
                                <button
                                    onClick={() => setModalOpen(true)}
                                    className="bg-[#00ff41] text-black px-8 py-4 font-bold hover:bg-white transition flex items-center justify-center"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    Hire The Team
                                </button>
                                <a href="#terminal-demo" className="border border-gray-600 text-gray-300 px-8 py-4 font-bold hover:border-white hover:text-white transition text-center">
                                    View Capability Demo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Abstract Code Background */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none text-xs leading-none whitespace-pre font-mono text-[#00ff41] hidden lg:block">
                        {`class SocketLogicAgency(Consultancy):
    def deploy_team(self, client):
        architect = self.assign_senior_engineer()
        bots = self.deploy_ai_agents()

        system = architect.design_system()
        bots.automate_routine_tasks()

        return "Operations Scaled"`}
                    </div>
                </header>

                {/* Ecosystem Partners */}
                <section className="py-12 bg-black border-b border-[#333333]">
                    <div className="container mx-auto px-6 text-center">
                        <p className="text-xs font-mono text-gray-500 mb-8 lowercase">&gt; echo $PARTNER_NETWORK</p>
                        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 hover:opacity-100 transition-all duration-500">
                            <Link to="/ascend" className="group flex items-center gap-2 hover:scale-105 transition">
                                <div className="w-6 h-6 bg-white group-hover:bg-blue-600 rounded-tr rounded-bl flex items-center justify-center text-black group-hover:text-white font-bold text-[10px] transform rotate-45 transition">
                                    <span className="transform -rotate-45">A</span>
                                </div>
                                <span className="font-bold text-xl text-white group-hover:text-blue-600 transition">Ascend <span className="text-gray-500 group-hover:text-blue-400">Studio</span></span>
                            </Link>

                            <Link to="/the-shield" className="group flex items-center gap-2 hover:scale-105 transition">
                                <svg className="w-6 h-6 text-white group-hover:text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <span className="font-serif font-bold text-xl text-white group-hover:text-[#D4AF37] transition">The Shield</span>
                            </Link>

                            <Link to="/apex" className="group flex items-center gap-2 hover:scale-105 transition">
                                <svg className="w-6 h-6 text-white group-hover:text-blue-500" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M12 12L7 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M12 12L17 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="font-bold text-xl text-white group-hover:text-blue-500 transition">Apex <span className="text-gray-500 group-hover:text-blue-400">Partners</span></span>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Why Us Section */}
                <section id="why-us" className="py-32 bg-[#0D0D0D] relative overflow-hidden">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Engineers. <span className="text-gray-600">Not Script-Kiddies.</span></h2>
                            <p className="text-xl text-gray-400">
                                Most "automation agencies" glue things together with Zapier and hope it holds. We write <span className="text-[#00ff41]">enterprise-grade code</span> that scales.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <div className="bg-[#111111] border border-red-900/30 p-8 opacity-50 hover:opacity-100 transition duration-500" data-aos="fade-right">
                                <h3 className="text-red-500 font-bold mb-4">// THE OTHERS (No-Code)</h3>
                                <ul className="space-y-4 font-mono text-sm text-gray-500">
                                    <li className="flex items-center"><span className="mr-3 text-red-500">x</span> Fragile Zapier Chains</li>
                                    <li className="flex items-center"><span className="mr-3 text-red-500">x</span> Breaks on API Updates</li>
                                    <li className="flex items-center"><span className="mr-3 text-red-500">x</span> Security Risks (Shared Keys)</li>
                                    <li className="flex items-center"><span className="mr-3 text-red-500">x</span> Monthly Subscription Bloat</li>
                                </ul>
                            </div>

                            <div className="bg-[#111111] border border-[#00ff41] p-8 shadow-[0_0_30px_rgba(0,255,65,0.1)]" data-aos="fade-left">
                                <h3 className="text-[#00ff41] font-bold mb-4">// SOCKETLOGIC (Engineering)</h3>
                                <ul className="space-y-4 font-mono text-sm text-white">
                                    <li className="flex items-center"><span className="mr-3 text-[#00ff41]">&gt;</span> Custom Python/Node Microservices</li>
                                    <li className="flex items-center"><span className="mr-3 text-[#00ff41]">&gt;</span> Error Handling & Logging</li>
                                    <li className="flex items-center"><span className="mr-3 text-[#00ff41]">&gt;</span> Bank-Grade Encryption</li>
                                    <li className="flex items-center"><span className="mr-3 text-[#00ff41]">&gt;</span> Owned Infrastructure (AWS/GCP)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* The 9 Pillars */}
                <section id="pillars" className="py-32 bg-[#0D0D0D] border-t border-[#333333]">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold mb-16"><span className="text-[#00ff41]">01.</span> Our Engineering Services</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {services.map((service, idx) => (
                                <div
                                    key={idx}
                                    data-aos="zoom-in"
                                    className={`group bg-[#111111] border border-[#333333] p-8 hover:border-${service.color} transition duration-500 relative overflow-hidden neon-flow`}
                                >
                                    <div className={`w-12 h-12 bg-gray-800 rounded mb-6 flex items-center justify-center group-hover:bg-${service.color} group-hover:text-black transition`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            {service.icon}
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                                    <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                                    <p className={`text-gray-500 text-sm border-l-2 border-${service.color} pl-4`}>
                                        {service.quote}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* System Failures Section */}
                <section id="results" className="py-32 bg-[#0D0D0D] border-t border-[#333333] relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)',
                            backgroundSize: '30px 30px'
                        }}
                    ></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <h2 className="text-3xl font-bold mb-4"><span className="text-[#00ff41]">02.</span> System Failures We Prevent</h2>
                        <p className="text-gray-400 mb-16 max-w-2xl">Common technical debt and scaling blockers. Here's how SocketLogic engineers the fix.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    error: 'manual_bottleneck',
                                    problem: 'Staff drowning in manual data entry. Processing takes days, not hours.',
                                    solution: 'Custom automation layer + n8n/Zapier orchestration for repetitive workflows.',
                                    expected: '-80% Manual Work',
                                    metric: 'Processing: Days → Hours',
                                    color: '#00ff41'
                                },
                                {
                                    error: 'cloud_bill_spike',
                                    problem: 'AWS/GCP bill climbing every month. Over-provisioned, under-optimized.',
                                    solution: 'Infrastructure audit + serverless migration + right-sizing resources.',
                                    expected: '-30% Cloud Spend',
                                    metric: 'Latency Improvement: 2-4x',
                                    color: '#ffffff'
                                },
                                {
                                    error: 'support_overload',
                                    problem: 'L1 support tickets piling up. Team can\'t keep up with volume.',
                                    solution: 'AI agent swarm for common queries. Human escalation only when needed.',
                                    expected: '80% Auto-Resolved',
                                    metric: 'Human Touch: <20%',
                                    color: '#bd00ff'
                                },
                                {
                                    error: 'compliance_gap',
                                    problem: 'Data scattered. Audit-proof compliance feels impossible. HIPAA/SOC2 risk.',
                                    solution: 'Centralized, encrypted data lake with role-based access and audit trails.',
                                    expected: '100% Audit-Ready',
                                    metric: 'Query Speed: 5-10x faster',
                                    color: '#0ea5e9'
                                },
                                {
                                    error: 'no_real_time',
                                    problem: 'Operations run on stale data. No real-time visibility into fleet/inventory.',
                                    solution: 'IoT integration + real-time dashboards + alerting pipelines.',
                                    expected: 'Live Tracking',
                                    metric: 'Decision Speed: 10x faster',
                                    color: '#eab308'
                                },
                                {
                                    error: 'legacy_lockout',
                                    problem: 'Old ERP/CRM with no API. Can\'t integrate with modern tools. Vendor lock-in.',
                                    solution: 'API wrapper layer to unlock legacy data without risky full migration.',
                                    expected: 'Modern Integrations',
                                    metric: 'Uptime: 99.9%+',
                                    color: '#ef4444'
                                }
                            ].map((pain, idx) => (
                                <div key={idx} data-aos="fade-up" className="bg-[#111111] border border-[#333333] p-6 font-mono text-sm shadow-lg hover:border-[#00ff41] transition duration-300 group">
                                    <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-2">
                                        <span className="text-red-500">[ERROR] {pain.error}</span>
                                        <span className="text-gray-600">// PAIN POINT</span>
                                    </div>
                                    <div className="space-y-3">
                                        <p className="text-gray-300"><span className="text-red-400">PROBLEM:</span> {pain.problem}</p>
                                        <p className="text-gray-300"><span className="text-blue-400">SOLUTION:</span> {pain.solution}</p>
                                        <div className="bg-gray-900 p-3 text-[#00ff41] mt-4 border-l-2 border-[#00ff41] group-hover:bg-gray-800 transition">
                                            &gt; Expected: {pain.expected}<br />
                                            &gt; {pain.metric}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Terminal Demo & Calculator Section */}
                <section id="terminal-demo" className="py-32 bg-black">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold mb-16"><span className="text-[#00ff41]">02.</span> See How We Work</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                            {/* Left: Capacity Simulator */}
                            <div className="space-y-8" data-aos="fade-right">
                                <p className="text-gray-400 max-w-lg">
                                    This is the level of depth our engineers go to. We look under the hood of your business to find what's broken.
                                </p>

                                <div className="bg-black border-2 border-red-600 p-6 rounded-lg shadow-[0_0_30px_rgba(220,38,38,0.4)] relative overflow-hidden">
                                    <h3 className="text-white font-bold font-mono mb-4 text-lg border-b border-red-900 pb-2">&gt; Capacity Stress Test</h3>

                                    {simView === 'input' && (
                                        <div className="space-y-4 font-mono text-sm">
                                            <p className="text-gray-400 text-xs mb-2">Select your core stack to simulate load:</p>
                                            <div className="space-y-2">
                                                <label className="flex items-center space-x-3 cursor-pointer p-2 border border-gray-800 rounded hover:border-gray-600 transition">
                                                    <input type="checkbox" defaultChecked className="form-checkbox text-[#00ff41] h-4 w-4 bg-gray-800 border-gray-600 rounded" />
                                                    <span className="text-gray-300">Salesforce / HubSpot (CRM)</span>
                                                </label>
                                                <label className="flex items-center space-x-3 cursor-pointer p-2 border border-gray-800 rounded hover:border-gray-600 transition">
                                                    <input type="checkbox" className="form-checkbox text-[#00ff41] h-4 w-4 bg-gray-800 border-gray-600 rounded" />
                                                    <span className="text-gray-300">Slack / Teams (Comms)</span>
                                                </label>
                                                <label className="flex items-center space-x-3 cursor-pointer p-2 border border-gray-800 rounded hover:border-gray-600 transition">
                                                    <input type="checkbox" className="form-checkbox text-[#00ff41] h-4 w-4 bg-gray-800 border-gray-600 rounded" />
                                                    <span className="text-gray-300">Google Sheets / Excel (Data)</span>
                                                </label>
                                            </div>

                                            <button
                                                onClick={runSimulation}
                                                className="w-full bg-[#00ff41]/10 border border-[#00ff41] text-[#00ff41] font-bold py-3 mt-4 hover:bg-[#00ff41] hover:text-black transition uppercase tracking-wider"
                                            >
                                                [ Execute Load Test ]
                                            </button>
                                        </div>
                                    )}

                                    {simView === 'running' && (
                                        <div className="h-64 flex flex-col justify-center items-center text-center">
                                            <div className="w-full bg-gray-800 h-2 mb-4 rounded-full overflow-hidden">
                                                <div className="h-full bg-[#00ff41] transition-all duration-100" style={{ width: `${simProgress}%` }}></div>
                                            </div>
                                            <p className="text-[#00ff41] font-mono text-sm mb-2">{simData.status}</p>
                                            <div className="grid grid-cols-3 gap-2 text-xs text-gray-500 font-mono w-full px-4">
                                                <span>API Health: <span className={simData.apiHealth === 'OK' ? 'text-green-500' : 'text-red-500'}>{simData.apiHealth}</span></span>
                                                <span>Latency: <span className={simData.latency.includes('TIMEOUT') ? 'text-red-500' : simData.latency.includes('450') ? 'text-yellow-500' : 'text-green-500'}>{simData.latency}</span></span>
                                                <span>Queue: <span className="text-green-500">{simData.queue}</span></span>
                                            </div>
                                        </div>
                                    )}

                                    {simView === 'result' && (
                                        <div className="text-center border-t border-red-500/50 pt-4 mt-4">
                                            <div className="text-red-500 font-bold font-mono text-xl mb-2 animate-pulse">⚠ BOTTLENECK DETECTED</div>
                                            <p className="text-gray-300 text-sm mb-4">
                                                Critical failure at <span className="text-white font-bold">5,200 records</span>.
                                                Your current stack hits API rate limits, causing data loss.
                                            </p>
                                            <div className="bg-gray-800 p-3 mb-4 rounded text-left border-l-2 border-[#00ff41]">
                                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Architecture Recommendation</p>
                                                <p className="text-sm text-white">Migrate to <span className="text-[#00ff41]">Event-Driven Queueing</span> to scale to 1M+ without failure.</p>
                                            </div>
                                            <button onClick={() => setModalOpen(true)} className="text-sm text-white underline hover:text-[#00ff41]">View Blueprints</button>
                                            <button onClick={resetSim} className="block w-full mt-2 text-xs text-gray-600 hover:text-gray-400">Reset Test</button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right: Terminal */}
                            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 font-mono shadow-2xl" data-aos="zoom-in-left">
                                <div className="bg-gray-800 px-4 py-2 flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <div className="ml-4 text-xs text-gray-400">root@socketlogic:~/diagnostics</div>
                                </div>
                                <div className="p-6 text-sm h-96 overflow-y-auto" ref={terminalRef}>
                                    {terminalHistory.map((line, idx) => (
                                        <div key={idx}>
                                            {line.type === 'system' && <p className="text-gray-400">{line.text}</p>}
                                            {line.type === 'command' && <div className="flex"><span className="text-[#00ff41] mr-2">$</span><span className="text-white">{line.text}</span></div>}
                                            {line.type === 'response' && <p className="text-gray-300 mt-1 mb-4" dangerouslySetInnerHTML={{ __html: line.text }}></p>}
                                        </div>
                                    ))}
                                    <div className="flex mt-4">
                                        <span className="text-[#00ff41] mr-2">$</span>
                                        <input
                                            type="text"
                                            value={terminalInput}
                                            onChange={(e) => setTerminalInput(e.target.value)}
                                            onKeyDown={handleTerminalCommand}
                                            className="bg-transparent border-none outline-none text-white w-full"
                                            autoComplete="off"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* High-Stakes CTA Section */}
                <section id="contact-cta" className="py-24 bg-black border-t border-red-900/50 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ background: 'repeating-linear-gradient(transparent 0px, transparent 2px, rgba(255, 0, 0, 0.1) 3px)' }}
                    ></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl mx-auto border border-red-600/30 bg-[#050000] p-10 rounded-sm shadow-[0_0_40px_rgba(220,38,38,0.15)] relative">
                            <div className="absolute top-4 right-4 flex items-center gap-2">
                                <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_red]"></span>
                                <span className="text-red-500 font-mono text-xs uppercase tracking-widest">System Critical</span>
                            </div>

                            <div className="text-center">
                                <h2 className="text-3xl md:text-4xl font-mono font-bold text-white mb-6">
                                    <span className="text-red-600">&gt;</span> EMERGENCY ENGINEERING RESPONSE
                                </h2>

                                <div className="bg-red-900/10 border border-red-900/30 p-4 mb-8 inline-block rounded">
                                    <p className="text-red-400 font-mono text-sm">
                                        [WARNING] Manual workflows detected. Failure probability increases by 15% monthly.
                                    </p>
                                </div>

                                <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg">
                                    System failure is a matter of 'when', not 'if'.
                                    <br className="hidden md:block" />
                                    Pre-book your engineering response team before the bottleneck becomes a breakdown.
                                </p>

                                <div className="flex flex-col md:flex-row justify-center gap-6">
                                    <button
                                        onClick={() => setModalOpen(true)}
                                        className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-mono font-bold uppercase tracking-wider overflow-hidden"
                                    >
                                        [ Contact Engineering ]
                                    </button>
                                </div>

                                <p className="mt-8 text-xs text-gray-600 font-mono">
                // Latency: 4ms | Engineer Availability: STANDBY
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Premium Glassmorphic Footer */}
                <footer className="relative bg-black/40 backdrop-blur-xl border-t border-[#333333] py-16 mt-20">
                    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
                        <div className="text-gray-400 text-sm font-mono space-y-2">
                            <div className="flex items-center gap-2 text-[#00ff41] mb-4">
                                <span className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></span>
                                <span className="font-bold tracking-widest text-xs uppercase">SocketLogic Operations</span>
                            </div>
                            <p>&copy; {new Date().getFullYear()} SocketLogic Labs. Worldwide Digital Defense.</p>
                            <p className="text-xs opacity-50 underline decoration-dotted">Secure Core v4.2.0-LTS // Infrastructure Layer Verified</p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
                            <Link to="/" className="text-sm font-mono text-gray-400 hover:text-[#00ff41] transition flex items-center gap-2">
                                <span>[01]</span> Home
                            </Link>
                            <Link to="/apex" className="text-sm font-mono text-gray-400 hover:text-[#00ff41] transition flex items-center gap-2">
                                <span>[02]</span> Apex
                            </Link>
                            <Link to="/ascend" className="text-sm font-mono text-gray-400 hover:text-[#00ff41] transition flex items-center gap-2">
                                <span>[03]</span> Ascend
                            </Link>
                            <Link to="/the-sheild" className="text-sm font-mono text-gray-400 hover:text-[#00ff41] transition flex items-center gap-2">
                                <span>[04]</span> The Shield
                            </Link>
                        </div>

                        <div className="font-mono text-right">
                            <div className="text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-1">System Entropy</div>
                            <div className="text-[#00ff41] text-xs font-bold tabular-nums">78.2% STABLE</div>
                        </div>
                    </div>
                </footer>

            </div>

            {/* Redesigned Contact Modal */}
            {modalOpen && (
                <div id="contactModal" className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setModalOpen(false)}></div>
                    <div className="bg-[#0A0A0A]/90 border border-[#00ff41] w-full max-w-lg relative z-10 rounded-lg shadow-[0_0_30px_rgba(0,255,65,0.3)] overflow-hidden">
                        <div className="p-8">
                            <h3 className="text-3xl font-bold font-mono text-[#00ff41] mb-2 flex items-center gap-2">
                                <span>&gt;</span> Initialize_Protocol
                            </h3>
                            <p className="text-gray-400 text-sm font-mono mb-8 leading-relaxed">
                                Describe your system parameters. Engineering team will acknowledge in &lt;4h.
                            </p>

                            <form onSubmit={handleFormSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 font-mono mb-2">ID: Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded px-4 py-2.5 text-white font-mono focus:border-[#00ff41] outline-none transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 font-mono mb-2">ID: Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded px-4 py-2.5 text-white font-mono focus:border-[#00ff41] outline-none transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 font-mono mb-2">Project Type</label>
                                    <select
                                        value={formData.projectType}
                                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded px-4 py-2.5 text-white font-mono focus:border-[#00ff41] outline-none transition appearance-none"
                                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.2em' }}
                                    >
                                        <option value="New Build">New System Architecture</option>
                                        <option value="Audit">Security/Performance Audit</option>
                                        <option value="Maintenance">Retainer / Maintenance</option>
                                        <option value="Extraction">Data Extraction / Scraping</option>
                                        <option value="Other">Other / Consulting</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 font-mono mb-2">Current Tech Stack</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. AWS, Python, React, Postgres"
                                        value={formData.stack}
                                        onChange={(e) => setFormData({ ...formData, stack: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded px-4 py-2.5 text-white font-mono focus:border-[#00ff41] outline-none transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 font-mono mb-2">Technical Challenge (stdout)</label>
                                    <textarea
                                        rows="4"
                                        value={formData.challenge}
                                        onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded px-4 py-2.5 text-white font-mono focus:border-[#00ff41] outline-none transition resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-[#00ff41] text-black font-bold py-3 rounded font-mono hover:bg-white transition flex items-center justify-center gap-2"
                                >
                                    <span>&gt;</span> {isSubmitting ? 'UPLOADING...' : 'EXECUTE_SEND'}
                                </button>
                            </form>
                        </div>

                        <div className="bg-black py-4 px-8 border-t border-gray-900 flex justify-end">
                            <button
                                onClick={() => setModalOpen(false)}
                                className="text-xs font-mono text-gray-600 hover:text-white border border-gray-800 rounded px-4 py-2 transition"
                            >
                                [X] ABORT
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SocketLogic;
