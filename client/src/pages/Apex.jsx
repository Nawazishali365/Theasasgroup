import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Apex = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('e-commerce');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        revenue: '$1M - $5M',
        teamSize: '',
        challenge: 'Profitability'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Efficiency Tracker State
    const [trackerInput, setTrackerInput] = useState({ industry: 'saas', revenue: '' });
    const [trackerResults, setTrackerResults] = useState(null);

    useEffect(() => {
        AOS.init({
            once: true,
            offset: 80,
            duration: 800,
            easing: 'ease-out-cubic'
        });

        // Canvas Animation
        const canvas = document.getElementById('tech-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width, height;
        let points = [];
        let mouse = { x: null, y: null, radius: 150 };

        const handleMouseMove = (event) => {
            mouse.x = event.x;
            mouse.y = event.y;
        };

        window.addEventListener('mousemove', handleMouseMove);

        class Point {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 1.5 + 0.5;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                this.vx *= 0.98;
                this.vy *= 0.98;

                if (Math.abs(this.vx) < 0.2) this.vx += (Math.random() - 0.5) * 0.02;
                if (Math.abs(this.vy) < 0.2) this.vy += (Math.random() - 0.5) * 0.02;

                if (this.x < 0 || this.x > width) this.vx = -this.vx;
                if (this.y < 0 || this.y > height) this.vy = -this.vy;

                if (mouse.x != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouse.radius - distance) / mouse.radius;
                        const directionX = forceDirectionX * force * 0.05;
                        const directionY = forceDirectionY * force * 0.05;
                        this.vx += directionX;
                        this.vy += directionY;
                    }
                }
            }

            draw() {
                ctx.fillStyle = '#3B82F6';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const initPoints = () => {
            points = [];
            let numberOfPoints = (width * height) / 15000;
            if (numberOfPoints < 40) numberOfPoints = 40;

            for (let i = 0; i < numberOfPoints; i++) {
                points.push(new Point());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < points.length; i++) {
                let p1 = points[i];
                p1.update();
                p1.draw();

                for (let j = i + 1; j < points.length; j++) {
                    let p2 = points[j];
                    let dx = p1.x - p2.x;
                    let dy = p1.y - p2.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distance / 100})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }

                if (mouse.x != null) {
                    let dx = p1.x - mouse.x;
                    let dy = p1.y - mouse.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distance / mouse.radius})`;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        };

        const handleResize = () => {
            resize();
            initPoints();
        };

        window.addEventListener('resize', handleResize);
        resize();
        initPoints();
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const useCases = {
        'e-commerce': [
            {
                title: 'Capital Intelligence',
                question: 'Which products are *truly* my most profitable?',
                answer: `<p>"Our model shows your 'Summer Dress' has the highest revenue, but after factoring in marketing costs and a 30% return rate, your 'Leather Handbag' actually has a <strong class='text-white'>42% higher net profit margin</strong>."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Increase ad spend on the handbag and feature it more prominently.</p>`
            },
            {
                title: 'Growth Engine',
                question: 'Which of my ad channels has the best *real* ROI?',
                answer: `<p>"Your Facebook ads have a high initial return, but our LTV model shows that customers from your email newsletter are <strong class='text-white'>3x more valuable</strong> over six months."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Shift 15% of your ad budget from Facebook to email list growth.</p>`
            },
            {
                title: 'Operational Edge',
                question: 'How much inventory should I order for the holiday season?',
                answer: `<p>"Our demand forecast, which analyzes seasonality and recent sales velocity, predicts a 75% increase in demand. It recommends ordering <strong class='text-white'>1,200 units</strong> to maximize sales with only a 5% risk of overstocking."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Place the purchase order now to avoid supply chain delays.</p>`
            }
        ],
        'restaurant': [
            {
                title: 'Capital Intelligence',
                question: 'Is my lunch special actually making me money?',
                answer: `<p>"After analyzing ingredient costs and sales volume, our model shows your lunch special has a low 15% profit margin. However, it has a <strong class='text-white'>92% probability</strong> of leading to a repeat customer visit within 30 days."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Keep the special as a valuable customer acquisition tool.</p>`
            },
            {
                title: 'Growth Engine',
                question: 'Should I add a new item to my menu?',
                answer: `<p>"Our market basket analysis shows your 'Beef Burger' is most often purchased with a 'Milkshake.' Creating a combo deal has a <strong class='text-white'>92% probability</strong> of increasing the average order value by 18%."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Launch a limited-time 'Burger & Shake' combo to test the model.</p>`
            },
            {
                title: 'Operational Edge',
                question: 'Why are my food costs so high on weekends?',
                answer: `<p>"Our analysis of your POS data shows a 40% increase in order errors and food waste between 7 PM and 9 PM on Fridays and Saturdays. This directly correlates with having only two chefs on staff during peak hours."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Add a third chef during peak weekend hours to reduce waste and improve efficiency.</p>`
            }
        ],
        'saas': [
            {
                title: 'Capital Intelligence',
                question: 'What is the real payback period for a new customer?',
                answer: `<p>"While your average customer pays back their acquisition cost in 6 months, our cohort analysis shows that customers acquired via your content marketing have a <strong class='text-white'>payback period of only 3.5 months</strong>."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Double down on content marketing to acquire more efficient customers.</p>`
            },
            {
                title: 'Growth Engine',
                question: 'I\'m losing customers. Where is the churn coming from?',
                answer: `<p>"Our model has identified a critical friction point. Customers who do not use 'Feature X' within their first 7 days have an <strong class='text-white'>85% higher churn rate</strong>. Your onboarding is not highlighting this feature effectively."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Redesign your onboarding flow to prioritize the adoption of Feature X.</p>`
            },
            {
                title: 'Operational Edge',
                question: 'Is my pricing model optimized?',
                answer: `<p>"Our analysis shows that 80% of your customer support tickets are coming from users on your lowest-priced 'Basic' tier. This tier only accounts for 10% of your revenue but 60% of your support costs."</p><p class="mt-2 text-sm text-white font-semibold">Recommendation: Consider sunsetting the Basic tier or increasing its price to align with its support cost.</p>`
            }
        ]
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            name: formData.name,
            email: formData.email,
            inquiryType: 'Apex',
            message: formData.challenge || 'Apex Partner Lead',
            details: {
                revenue: formData.revenue,
                teamSize: formData.teamSize || "N/A"
            }
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Request Received. A partner will be in touch securely.');
                setModalOpen(false);
                setFormData({ name: '', email: '', revenue: '$1M - $5M', teamSize: '', challenge: 'Profitability' });
            } else {
                alert('Connection Error. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Connection Error. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const calculateEfficiency = () => {
        const revenue = parseFloat(trackerInput.revenue) || 0;
        if (revenue === 0) {
            alert("Please enter a valid revenue amount.");
            return;
        }

        let rate = 0.12;
        let source = "";
        let industryName = "";

        if (trackerInput.industry === 'saas') {
            rate = 0.15;
            source = "⚠️ Cloud Over-provisioning & Churn Reduction.";
            industryName = "SaaS Sector Analysis";
        } else if (trackerInput.industry === 'agency') {
            rate = 0.18;
            source = "⚠️ Billable Utilization & scope Creep.";
            industryName = "Agency Sector Analysis";
        } else {
            rate = 0.08;
            source = "⚠️ Supply Chain Logistics & Inventory Hold.";
            industryName = "Manufacturing Analysis";
        }

        const reclaimable = revenue * rate;
        setTrackerResults({ industry: industryName, amount: reclaimable, source });
    };

    const Accordion = ({ item }) => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <div className="bg-[#1F2937] rounded-lg overflow-hidden border border-gray-700">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full p-5 text-left flex justify-between items-center"
                >
                    <h4 className="font-semibold text-lg text-white">{item.title}</h4>
                    <svg
                        className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div
                    className={`transition-all duration-500 overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                >
                    <div className="p-5 border-t border-gray-700">
                        <p className="font-semibold text-blue-400">{item.question}</p>
                        <div className="mt-2 text-gray-300" dangerouslySetInnerHTML={{ __html: item.answer }}></div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-[#111827] text-gray-200 antialiased min-h-screen">
            <canvas id="tech-canvas" className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none opacity-30"></canvas>

            {/* Header */}
            <header className="fixed top-0 left-0 w-full bg-[#111827]/80 backdrop-blur-lg z-50 border-b border-[#30363D]">
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-x-3">
                        <div className="w-8 h-8 flex items-center justify-center">
                            <svg className="w-7 h-7 text-blue-500" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 12L7 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 12L17 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold text-white">Apex <span className="text-blue-500">Partners</span></span>
                    </Link>
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#why-us" className="text-gray-400 hover:text-white transition">Why Us</a>
                        <a href="#services" className="text-gray-400 hover:text-white transition">Services</a>
                        <button onClick={() => setModalOpen(true)} className="text-gray-400 hover:text-white transition">Pricing</button>
                        <a href="#use-cases" className="text-gray-400 hover:text-white transition">Use Cases</a>
                        <button onClick={() => setModalOpen(true)} className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition shadow-md">Book a Consultation</button>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-300 focus:outline-none">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7"></path>
                            </svg>
                        </button>
                    </div>
                </nav>
                {mobileMenuOpen && (
                    <div className="md:hidden px-6 pb-4 space-y-2">
                        <a href="#services" className="block text-gray-400 hover:text-white transition">Services</a>
                        <button onClick={() => setModalOpen(true)} className="block text-gray-400 hover:text-white transition">Pricing</button>
                        <a href="#use-cases" className="block text-gray-400 hover:text-white transition">Use Cases</a>
                        <button onClick={() => setModalOpen(true)} className="block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition text-center mt-2 w-full">Book a Consultation</button>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="relative z-10">
                {/* Hero Section */}
                <section className="py-24 md:py-32 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 to-transparent"></div>
                    <div className="absolute inset-0 opacity-5" style={{
                        backgroundImage: `linear-gradient(45deg, #374151 25%, transparent 25%),
                              linear-gradient(-45deg, #374151 25%, transparent 25%),
                              linear-gradient(45deg, transparent 75%, #374151 75%),
                              linear-gradient(-45deg, transparent 75%, #374151 75%)`,
                        backgroundSize: '20px 20px',
                        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                    }}></div>
                    <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2 text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-800" data-aos="fade-down">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                Intelligence Layer Active
                            </div>
                            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-6" data-aos="fade-up" data-aos-delay="100">
                                The Intelligence Layer <br />
                                <span className="text-blue-500">For Your Business.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
                                Don't just hire consultants. <strong>Install a decision engine.</strong> We combine fractional C-Suite expertise with real-time financial modeling to guide your every move.
                            </p>
                            <div className="flex gap-4" data-aos="fade-up" data-aos-delay="300">
                                <button onClick={() => setModalOpen(true)} className="bg-blue-600 text-white px-8 py-4 rounded-full text-md font-semibold hover:bg-blue-700 shadow-lg transition">Meet Your Board</button>
                                <a href="#services" className="px-8 py-4 rounded-full text-md font-semibold text-gray-300 border border-gray-700 hover:text-white hover:border-white transition">View Strategy Services</a>
                            </div>
                        </div>

                        <div className="md:w-1/2 relative">
                            {/* Partner Profile Card */}
                            <div data-aos="zoom-in" data-aos-delay="400" className="bg-[#1F2937] rounded-xl border border-gray-700 p-6 shadow-2xl relative z-10 max-w-md mx-auto transform rotate-1 hover:rotate-0 transition duration-500">
                                <div className="flex items-center gap-4 mb-6 border-b border-gray-700 pb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">JD</div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg">Jameson Day</h4>
                                        <p className="text-xs text-blue-400 font-bold uppercase tracking-wider">Strategic CFO • Former Fortune 500</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-[#111827] rounded-lg p-4 text-sm text-gray-300 italic">
                                        "I've reviewed the Q3 forecast. By reallocating the supply chain budget, we can loosen up $40k in cash flow for the holiday push."
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                            <span>Strategic Audit Complete</span>
                                        </div>
                                        <span className="border border-gray-700 px-2 py-1 rounded">Reply</span>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-10 -right-4 w-full h-full border-2 border-blue-500/20 rounded-xl z-0"></div>
                        </div>
                    </div>
                </section>

                {/* Strategic Alliance Network */}
                <section className="py-16 bg-[#0B1120] border-b border-[#30363D]">
                    <div className="container mx-auto px-6 text-center">
                        <p className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-10">Strategic Alliance Network</p>
                        <div className="flex flex-wrap justify-center items-center gap-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                            <Link to="/ascend" className="group flex items-center gap-3 transition">
                                <div className="w-8 h-8 bg-white group-hover:bg-blue-600 rounded-tr rounded-bl flex items-center justify-center text-black group-hover:text-white font-bold text-xs transform rotate-45 transition">
                                    <span className="transform -rotate-45">A</span>
                                </div>
                                <span className="font-bold text-2xl text-white group-hover:text-blue-600 transition">Ascend <span className="text-gray-500 group-hover:text-blue-400">Studio</span></span>
                            </Link>

                            <Link to="/socket-logic" className="group flex items-center gap-3 transition">
                                <span className="font-mono font-bold text-2xl text-white group-hover:text-[#00ff41] transition">SocketLogic<span className="text-gray-500 group-hover:text-white">Labs</span>_</span>
                            </Link>
                            {/* The Shield */}
                            <Link to="/the-sheild" className="group flex items-center gap-2 hover:opacity-100 transition">
                                <svg className="w-8 h-8 text-white group-hover:text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <span className="font-serif font-bold text-2xl text-white group-hover:text-[#D4AF37] transition">The Shield</span>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Why Us Section */}
                <section id="why-us" className="py-24 bg-[#111827] relative overflow-hidden">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6" data-aos="fade-up">
                                The Consulting Model <br />
                                <span className="text-blue-500">Is Obsolete</span>.
                            </h2>
                            <p className="text-xl text-gray-400">
                                A full-time CFO costs $250k+. A strategy consultant charges $300/hr. <br />Apex gives you the entire C-Suite for a single fractional fee.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {[
                                {
                                    icon: (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                                    ),
                                    title: 'Multi-Disciplinary',
                                    description: 'We don\'t just look at finance or marketing in isolation. We align them. When Marketing spends $1, Finance knows the exact ROI impact instantly.'
                                },
                                {
                                    icon: (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                    ),
                                    title: 'Speed of AI',
                                    description: 'Human consultants take weeks to analyze data. Our \'Analyst\' engine does it in seconds, allowing our human advisors to spend time on strategy, not spreadsheets.'
                                },
                                {
                                    icon: (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    ),
                                    title: 'Outcome-Based',
                                    description: 'We don\'t sell hours. We sell growth. Our \'Growth\' and \'Full-Stack\' tiers include performance incentives, aligning our bank account with yours.'
                                }
                            ].map((feature, idx) => (
                                <div key={idx} data-aos="fade-up" data-aos-delay={idx * 100} className="bg-[#1F2937] p-8 rounded-xl border border-gray-700 hover:border-blue-500 transition duration-300 group">
                                    <div className="w-12 h-12 bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                                        <svg className="w-6 h-6 text-blue-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            {feature.icon}
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                    <p className="text-gray-400 text-sm">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">The Apex Operating System</h2>
                            <p className="mt-4 text-lg text-gray-400">A modular suite of services designed to install a data-driven C-Suite into your business, at a fraction of the cost.</p>
                        </div>
                        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Capital Intelligence */}
                            <div className="bg-[#1F2937] p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition duration-300 hover:-translate-y-2" data-aos="fade-up" data-aos-delay="0">
                                <div className="relative w-16 h-16 flex items-center justify-center rounded-xl bg-blue-600/10 border border-blue-500/30">
                                    <div className="flex items-end gap-1 h-8">
                                        <div className="w-3 h-4 bg-blue-500/50 rounded-t-sm"></div>
                                        <div className="w-3 h-8 bg-blue-400 rounded-t-sm"></div>
                                        <div className="w-3 h-6 bg-blue-500/50 rounded-t-sm"></div>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-white mt-6">Capital Intelligence</h3>
                                <p className="mt-2 text-gray-400">We move beyond historical accounting to deliver probabilistic forecasting, risk analysis, and profitability modeling to optimize your financial health.</p>
                                <ul className="mt-4 space-y-2 text-gray-400 text-sm">
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Probabilistic Cash Flow Forecasting</span></li>
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Value at Risk (VaR) on Major Decisions</span></li>
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Real-Time Profitability Analysis</span></li>
                                </ul>
                            </div>

                            {/* Growth Engine */}
                            <div className="bg-[#1F2937] p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition duration-300 hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
                                <div className="relative w-16 h-16 flex items-center justify-center rounded-xl bg-blue-600/10 border border-blue-500/30">
                                    <div className="flex flex-col items-center">
                                        <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-blue-400"></div>
                                        <div className="w-3 h-6 bg-blue-500/50 mt-0.5"></div>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-white mt-6">Growth Engine</h3>
                                <p className="mt-2 text-gray-400">We transform your marketing into a predictable profit center. Our models analyze your entire customer acquisition funnel to optimize for ROI and true lifetime value (LTV).</p>
                                <ul className="mt-4 space-y-2 text-gray-400 text-sm">
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Marketing Mix & Attribution Modeling</span></li>
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Customer Lifetime Value (LTV) Forecasting</span></li>
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Automated Budget Allocation Advice</span></li>
                                </ul>
                            </div>

                            {/* Operational Edge */}
                            <div className="bg-[#1F2937] p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition duration-300 hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
                                <div className="relative w-16 h-16 flex items-center justify-center rounded-xl bg-blue-600/10 border border-blue-500/30">
                                    <div className="relative w-10 h-10">
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-blue-400 rounded-full"></div>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#1F2937] rounded-full"></div>
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-2 bg-blue-500/50"></div>
                                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-2 bg-blue-500/50"></div>
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-1 bg-blue-500/50"></div>
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-1 bg-blue-500/50"></div>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-white mt-6">Operational Edge</h3>
                                <p className="mt-2 text-gray-400">We analyze your internal operations—from supply chain to team productivity—to identify hidden inefficiencies, reduce costs, and unlock your unique competitive edge.</p>
                                <ul className="mt-4 space-y-2 text-gray-400 text-sm">
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Inventory & Demand Forecasting</span></li>
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Supply Chain Cost Optimization</span></li>
                                    <li className="flex items-start"><span className="text-blue-400 mr-2 mt-1">✓</span><span>Process Bottleneck Analysis</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="py-20">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">The Boardroom Model</h2>
                        <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">We combine the speed of algorithms with the wisdom of experience.</p>
                        <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                            <div className="bg-[#1F2937] p-8 rounded-lg border border-gray-700" data-aos="fade-right">
                                <h3 className="text-xl font-bold text-blue-400 mb-2">1. The Analyst (AI)</h3>
                                <p className="text-gray-400">Our engine runs 24/7 in the background, ingesting your financial, marketing, and operational data to find patterns no human could spot. <strong className="text-gray-300">It's like having a team of 100 math PhDs in your basement.</strong></p>
                            </div>
                            <div className="bg-[#1F2937] p-8 rounded-lg border border-gray-700" data-aos="fade-left">
                                <h3 className="text-xl font-bold text-blue-400 mb-2">2. The Advisor (Human)</h3>
                                <p className="text-gray-400">Your dedicated Board Member (a real human strategist) reviews the data, filters the noise, and presents you with <strong className="text-white">The Apex Report</strong>: A simple, 1-page strategic roadmap for the month ahead.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Efficiency Opportunity Tracker Section */}
                <section id="efficiency-tracker" className="py-20 bg-gray-900 border-y border-gray-800">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="md:w-1/2" data-aos="fade-right">
                                <h2 className="text-3xl font-bold text-white mb-6">Quantify Your Untapped Potential</h2>
                                <p className="text-gray-400 mb-6 text-lg">
                                    Every business has "Reclaimable Margin"—profit lost to inefficiency.
                                    Use our sector-specific benchmarks to estimate what you could add to your bottom line.
                                </p>
                                <ul className="space-y-3 text-gray-400 mb-8">
                                    <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Industry Benchmarked Data</li>
                                    <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Instant Financial Impact Analysis</li>
                                    <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Identify Top "Leakage" Points</li>
                                </ul>
                            </div>
                            <div className="md:w-1/2 w-full" data-aos="zoom-in">
                                <div className="bg-[#111] rounded-xl p-8 border-2 border-[#FFD700] shadow-[0_0_35px_rgba(255,215,0,0.25)] relative overflow-hidden">
                                    {!trackerResults ? (
                                        <div>
                                            <h3 className="text-xl font-bold text-[#FFD700] mb-6 border-b border-gray-800 pb-4">Efficiency Opportunity Tracker</h3>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-300 mb-1">Industry Sector</label>
                                                    <select
                                                        value={trackerInput.industry}
                                                        onChange={(e) => setTrackerInput({ ...trackerInput, industry: e.target.value })}
                                                        className="w-full bg-gray-900 border border-gray-600 rounded-lg text-white px-4 py-3 focus:border-blue-500 outline-none"
                                                    >
                                                        <option value="saas">SaaS / Software</option>
                                                        <option value="agency">Agency / Professional Services</option>
                                                        <option value="manufacturing">Manufacturing / Logistics</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-300 mb-1">Annual Revenue</label>
                                                    <div className="relative">
                                                        <span className="absolute left-4 top-3 text-gray-500">$</span>
                                                        <input
                                                            type="number"
                                                            placeholder="5000000"
                                                            value={trackerInput.revenue}
                                                            onChange={(e) => setTrackerInput({ ...trackerInput, revenue: e.target.value })}
                                                            className="w-full bg-gray-900 border border-gray-600 rounded-lg text-white pl-8 pr-4 py-3 focus:border-blue-500 outline-none"
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={calculateEfficiency}
                                                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg transition shadow-lg mt-2"
                                                >
                                                    Calculate Reclaimable Margin
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <div className="mb-2 text-sm font-bold text-gray-500 uppercase tracking-widest">Analysis Complete</div>
                                            <h4 className="text-lg text-white font-medium mb-1">{trackerResults.industry}</h4>
                                            <div className="py-6">
                                                <p className="text-sm text-gray-400 mb-1">Estimated Reclaimable Margin</p>
                                                <div className="text-5xl font-black text-green-400 mb-2">${trackerResults.amount.toLocaleString()}</div>
                                                <p className="text-xs text-gray-500">per year added to bottom line</p>
                                            </div>
                                            <div className="bg-gray-900/50 rounded p-4 text-left border border-gray-700 mb-6">
                                                <p className="text-sm font-bold text-white mb-2">Top Opportunity Source:</p>
                                                <p className="text-sm text-gray-300">{trackerResults.source}</p>
                                            </div>
                                            <button onClick={() => setModalOpen(true)} className="inline-block w-full bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-200 transition">Initialize Optimization</button>
                                            <button onClick={() => setTrackerResults(null)} className="block w-full mt-4 text-sm text-gray-500 hover:text-white">New Calculation</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Interactive Use Cases Section */}
                <section id="use-cases" className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">Real Impact: Data-Driven Answers</h2>
                            <p className="mt-4 text-lg text-gray-400">Select your industry to see a playbook of high-value problems we solve.</p>
                        </div>
                        <div className="mt-12 max-w-4xl mx-auto">
                            <div className="flex flex-wrap justify-center gap-2 bg-[#1F2937] border border-[#30363D] rounded-full p-2 text-sm mb-8">
                                <button
                                    onClick={() => setActiveTab('e-commerce')}
                                    className={`px-6 py-2 rounded-full transition ${activeTab === 'e-commerce' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
                                >
                                    E-commerce
                                </button>
                                <button
                                    onClick={() => setActiveTab('restaurant')}
                                    className={`px-6 py-2 rounded-full transition ${activeTab === 'restaurant' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
                                >
                                    Restaurant
                                </button>
                                <button
                                    onClick={() => setActiveTab('saas')}
                                    className={`px-6 py-2 rounded-full transition ${activeTab === 'saas' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
                                >
                                    SaaS
                                </button>
                            </div>
                            <div className="space-y-4">
                                {useCases[activeTab].map((item, idx) => (
                                    <Accordion key={idx} item={item} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Results / Pain Points Section */}
                <section id="results" className="py-24 bg-[#0B1120] border-t border-[#30363D]">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Executive Pain Points</p>
                            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-6">
                                Problems We Solve at the C-Suite Level
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    challenge: '"Our margins are shrinking"',
                                    description: 'Costs are climbing but you can\'t pinpoint where the leaks are. Vendor contracts haven\'t been renegotiated in years.',
                                    approach: 'Fractional COO deployment for operational audit + vendor renegotiation + supply chain optimization.',
                                    expected: '+10-20% Net Margin',
                                    color: 'blue'
                                },
                                {
                                    challenge: '"We need to raise capital"',
                                    description: 'Your financials aren\'t investor-ready. No data room, no compelling model, no story that closes the round.',
                                    approach: 'Fractional CFO for financial model buildout + investor deck + data room preparation + intro facilitation.',
                                    expected: 'Funding-Ready in 90 Days',
                                    color: 'green'
                                },
                                {
                                    challenge: '"Marketing spend doesn\'t convert"',
                                    description: 'High ad spend, low ROAS. Brand lacks a clear position. Acquisition costs are unsustainable.',
                                    approach: 'Fractional CMO for brand repositioning + marketing mix optimization + LTV-focused channel strategy.',
                                    expected: '-30% CPA, +2x LTV',
                                    color: 'purple'
                                },
                                {
                                    challenge: '"We\'re leaving money on the table"',
                                    description: 'Pricing was set years ago. You suspect you\'re undercharging but don\'t know by how much.',
                                    approach: 'Pricing strategy audit + value-based pricing transition + margin-optimized tier structure.',
                                    expected: '+15-25% Revenue Lift',
                                    color: 'white'
                                },
                                {
                                    challenge: '"We\'re looking at an acquisition"',
                                    description: 'Exciting target, but are you overpaying? What operational landmines are hidden in their P&L?',
                                    approach: 'M&A due diligence + operational risk assessment + synergy analysis + negotiation support.',
                                    expected: 'De-Risked Deal',
                                    color: 'red'
                                },
                                {
                                    challenge: '"Cash flow is keeping us up at night"',
                                    description: 'Seasonal dips, late-paying clients, or inventory tied up in working capital. You\'re growth-constrained by cash.',
                                    approach: 'Working capital optimization + AR/AP restructuring + strategic financing negotiation.',
                                    expected: 'Breathing Room',
                                    color: 'yellow'
                                }
                            ].map((painPoint, idx) => (
                                <div key={idx} className={`bg-[#1F2937]/50 p-8 border border-gray-800 hover:border-${painPoint.color}-500 transition duration-500 group`}>
                                    <div className="flex justify-between items-start mb-6">
                                        <span className="bg-red-900/30 text-red-400 px-2 py-1 text-xs font-bold tracking-wider rounded">CHALLENGE</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{painPoint.challenge}</h3>
                                    <p className="text-gray-400 text-sm mb-4">{painPoint.description}</p>
                                    <div className={`border-t border-gray-800 pt-4 group-hover:border-${painPoint.color}-500/30 transition`}>
                                        <p className={`text-xs font-bold text-${painPoint.color}-400 uppercase mb-1`}>Apex Approach</p>
                                        <p className="text-sm text-gray-300 mb-3">{painPoint.approach}</p>
                                        <div className={`bg-${painPoint.color}-900/20 text-${painPoint.color}-400 text-sm font-bold px-3 py-2 rounded text-center group-hover:bg-${painPoint.color}-900/40 transition`}>
                                            Expected: {painPoint.expected}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* High-Stakes CTA Section */}
                <section id="contact-cta" className="py-24 bg-[#050505] border-t border-[#FFD700]/30 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFD700] rounded-full mix-blend-screen filter blur-[128px] animate-pulse"></div>
                    </div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 border border-[#FFD700]/20 bg-[#111] p-12 rounded-2xl shadow-[0_0_60px_rgba(255,215,0,0.1)]">
                            <div className="md:w-1/2 text-left">
                                <div className="inline-block border border-[#FFD700] text-[#FFD700] text-xs font-bold px-3 py-1 rounded mb-6 tracking-widest uppercase">
                                    Exclusive Access
                                </div>
                                <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                                    Request <span className="text-[#FFD700]">Private Client</span> Partnership
                                </h2>
                                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                    We restrict our active partner portfolio to ensure maximum resource allocation per asset.
                                    <br /><br />
                                    <span className="text-white">Current Status:</span> <span className="text-[#FFD700] font-bold">2 Spots Remaining for Q1.</span>
                                </p>
                            </div>

                            <div className="md:w-1/2 w-full">
                                <div className="bg-[#0a0a0a] p-8 rounded-xl border border-gray-800 relative">
                                    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#FFD700] rounded-tr-xl"></div>

                                    <h3 className="text-xl font-bold text-white mb-2">Capitalize on Your Efficiency Gains</h3>
                                    <p className="text-gray-500 text-sm mb-6">Initialize the partnership process to lock in your reclaimable margin.</p>

                                    <button
                                        onClick={() => setModalOpen(true)}
                                        className="w-full bg-[#FFD700] hover:bg-[#E5C100] text-black font-bold text-lg py-4 rounded-lg transition transform hover:-translate-y-1 shadow-lg shadow-[#FFD700]/20 flex justify-center items-center gap-2"
                                    >
                                        <span>Request Access Information</span>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                        </svg>
                                    </button>

                                    <div className="mt-4 flex justify-between text-xs text-gray-600 font-mono">
                                        <span>SECURE SSL ENCRYPTED</span>
                                        <span>INVITATION ONLY</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#0B1120] border-t border-[#30363D] py-12">
                    <div className="container mx-auto px-6 text-center">
                        <p className="text-gray-500 font-medium">&copy; {new Date().getFullYear()} Apex Partners. Strategic Advisors for Growth.</p>
                        <div className="mt-6">
                            <Link to="/" className="text-blue-500 hover:text-blue-400 transition">← Back to The Asas Group</Link>
                        </div>
                    </div>
                </footer>
            </main>

            {/* Contact Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-[100] overflow-y-auto">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-[#000000] bg-opacity-90 transition-opacity" onClick={() => setModalOpen(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                        <div className="inline-block align-bottom bg-[#1F2937] border border-gray-700 rounded-xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full">
                            <div className="px-6 pt-6 pb-6">
                                <h3 className="text-3xl leading-8 font-bold text-white mb-2">Partner with Apex</h3>
                                <p className="text-gray-400 mb-8">Fractional C-Suite services for serious capital allocators.</p>
                                <form onSubmit={handleFormSubmit}>
                                    <div className="space-y-5">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full bg-[#111827] border border-gray-600 rounded-lg text-white px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full bg-[#111827] border border-gray-600 rounded-lg text-white px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-1">Annual Revenue</label>
                                            <select
                                                value={formData.revenue}
                                                onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                                                className="w-full bg-[#111827] border border-gray-600 rounded-lg text-white px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                            >
                                                <option value="$1M - $5M">$1M - $5M</option>
                                                <option value="$5M - $20M">$5M - $20M</option>
                                                <option value="$20M - $50M">$20M - $50M</option>
                                                <option value="$50M+">$50M+</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-1">Team Size</label>
                                            <input
                                                type="number"
                                                placeholder="e.g. 15"
                                                value={formData.teamSize}
                                                onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                                                className="w-full bg-[#111827] border border-gray-600 rounded-lg text-white px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-1">Core Challenge</label>
                                            <select
                                                value={formData.challenge}
                                                onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                                                className="w-full bg-[#111827] border border-gray-600 rounded-lg text-white px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                            >
                                                <option value="Profitability">Profitability / Margins</option>
                                                <option value="Fundraising">Fundraising / M&A</option>
                                                <option value="Operations">Operational Efficiency</option>
                                                <option value="Growth Strategy">New Market Entry</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mt-8">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full inline-flex justify-center rounded-full border border-transparent shadow-lg px-6 py-3 bg-blue-600 text-base font-bold text-white hover:bg-blue-500 focus:outline-none transition transform hover:scale-[1.02]"
                                        >
                                            {isSubmitting ? 'Processing...' : 'Request Consultation'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                            <div className="bg-[#111827] px-4 py-4 sm:flex sm:flex-row-reverse border-t border-gray-800">
                                <button
                                    onClick={() => setModalOpen(false)}
                                    className="w-full inline-flex justify-center rounded-full border border-gray-600 shadow-sm px-4 py-2 bg-transparent text-base font-medium text-gray-400 hover:text-white hover:border-white focus:outline-none sm:w-auto sm:text-sm transition"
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

export default Apex;
