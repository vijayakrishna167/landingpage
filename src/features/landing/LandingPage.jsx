import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BookOpen,
    Code2,
    Terminal,
    Award,
    CheckCircle2,
    PlayCircle,
    ArrowRight,
    MonitorPlay,
    Brain,
    Cpu,
    Download,
    Phone,
    MessageCircle,
    ShieldCheck,
    Users,
    ChevronDown,
    ChevronUp,
    Globe,
    Menu,
    X
} from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleEnrollClick = () => {
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-cyan-100 selection:text-blue-900">

            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <img src="/launchpad-logo.jpg" alt="Launchpad Logo" className="h-10 w-auto object-contain" />
                            {/* <span className="font-bold text-xl tracking-tight text-gray-900">Launchpad<span className="text-cyan-500">Coding</span></span> */}
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#program" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Program</a>
                            <a href="#curriculum" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Curriculum</a>
                            <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</a>
                            <button
                                onClick={handleEnrollClick}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-0.5"
                            >
                                Enroll Now
                            </button>
                        </div>
                        <div className="md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-indigo-600 p-2">
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 z-50 animate-fade-in-down">
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            <a href="#program" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50">Program</a>
                            <a href="#curriculum" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50">Curriculum</a>
                            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50">Features</a>
                            <button
                                onClick={() => { setIsMobileMenuOpen(false); handleEnrollClick(); }}
                                className="w-full mt-4 bg-indigo-600 text-white px-3 py-3 rounded-lg font-medium shadow-lg hover:bg-indigo-700 transition-colors"
                            >
                                Enroll Now
                            </button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-30">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-blue-100/50 to-transparent blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-tr from-cyan-100/50 to-transparent blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="text-center lg:text-left space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm animate-fade-in-up">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                                </span>
                                New Batch Starting Soon for Future Engineers
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-gray-900">
                                Master Coding Before <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                                    Join B.Tech
                                </span>
                            </h1>

                            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                A premium live coding program designed for Intermediate completed students. Build a strong foundation in C, Logic Building, and Web Dev to stay ahead in your engineering journey.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <button
                                    onClick={handleEnrollClick}
                                    className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-300 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                                >
                                    Start Learning Now <ArrowRight size={20} />
                                </button>
                                <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2">
                                    <Download size={20} /> Download Syllabus
                                </button>
                            </div>

                            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-sm font-medium text-gray-500">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 size={18} className="text-green-500" /> Verified Certificate
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users size={18} className="text-blue-500" /> 500+ Students
                                </div>
                            </div>
                        </div>

                        <div className="relative lg:block">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                {/* Abstract placeholder for UI/LMS screenshot */}
                                <div className="bg-gray-900 text-white p-6 aspect-[4/3] flex flex-col">
                                    <div className="flex gap-2 mb-4">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="flex-1 flex gap-4">
                                        <div className="w-1/4 bg-gray-800 rounded-lg p-2 space-y-2 hidden sm:block">
                                            <div className="h-2 w-3/4 bg-gray-700 rounded"></div>
                                            <div className="h-2 w-1/2 bg-gray-700 rounded"></div>
                                            <div className="h-2 w-full bg-gray-700 rounded"></div>
                                        </div>
                                        <div className="flex-1 bg-gray-800 rounded-lg p-4 font-mono text-sm leading-relaxed overflow-hidden relative">
                                            <div className="text-green-400">#include &lt;stdio.h&gt;</div>
                                            <br />
                                            <div className="text-purple-400">int</div> <div className="text-yellow-300 inline">main</div>() {'{'}
                                            <div className="pl-4">
                                                <div className="text-gray-400">// Your journey starts here</div>
                                                <div className="text-blue-300">printf</div>(<span className="text-orange-300">"Hello, Future Engineer!\n"</span>);
                                                <br />
                                                <span className="text-purple-400">return</span> 0;
                                            </div>
                                            {'}'}

                                            {/* Floating elements */}
                                            <div className="absolute top-1/2 right-4 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-xl animate-pulse">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-green-500 p-1.5 rounded-full">
                                                        <CheckCircle2 size={16} className="text-white" />
                                                    </div>
                                                    <div>
                                                        <div className="text-xs text-gray-300">Output</div>
                                                        <div className="font-bold text-white">Success</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative blobs */}
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Overview */}
            <section id="program" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why This Program?</h2>
                        <p className="text-gray-600 text-lg">
                            Bridge the gap between Intermediate and Engineering. Don't struggle in your first year—master the fundamentals now.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Brain className="w-8 h-8 text-blue-600" />,
                                title: "Build Logic First",
                                desc: "Most students struggle with programming logic. We focus on building your problem-solving mindset before syntax."
                            },
                            {
                                icon: <MonitorPlay className="w-8 h-8 text-cyan-600" />,
                                title: "Live Interactive Classes",
                                desc: "Not just recorded videos. clear your doubts instantly in our daily live sessions with expert mentors."
                            },
                            {
                                icon: <Terminal className="w-8 h-8 text-pink-600" />,
                                title: "Be B.Tech Ready",
                                desc: "Walk into your engineering college with confidence. Ace your first-year C programming labs easily."
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100">
                                <div className="bg-white p-3 w-fit rounded-xl shadow-sm mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Highlight */}
            <section id="curriculum" className="py-20 bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">World-Class Curriculum</h2>
                            <p className="text-gray-400 mb-8 text-lg">
                                Designed by industry experts to take you from a complete beginner to a confident coder.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "Computer Fundamentals & Architecture",
                                    "C Programming Mastery",
                                    "Data Structures Basics",
                                    "HTML5 & CSS3 for Web Design",
                                    "JavaScript Interactivity",
                                    "Daily Coding Problems & Quizzes"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                        <div className="bg-blue-500/20 p-2 rounded-lg text-indigo-400">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <span className="font-medium text-lg">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="md:w-1/2">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4 translate-y-8">
                                    <div className="bg-indigo-600 p-6 rounded-2xl">
                                        <Terminal className="w-8 h-8 text-white mb-4" />
                                        <div className="font-bold text-xl">C Lang</div>
                                        <div className="text-indigo-200 text-sm mt-1">Foundations</div>
                                    </div>
                                    <div className="bg-gray-800 p-6 rounded-2xl">
                                        <Cpu className="w-8 h-8 text-purple-400 mb-4" />
                                        <div className="font-bold text-xl">Logic</div>
                                        <div className="text-gray-400 text-sm mt-1">Algorithms</div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-gray-800 p-6 rounded-2xl">
                                        <Globe className="w-8 h-8 text-blue-400 mb-4" />
                                        <div className="font-bold text-xl">Web</div>
                                        <div className="text-gray-400 text-sm mt-1">HTML/CSS/JS</div>
                                    </div>
                                    <div className="bg-pink-600 p-6 rounded-2xl">
                                        <Code2 className="w-8 h-8 text-white mb-4" />
                                        <div className="font-bold text-xl">Practice</div>
                                        <div className="text-pink-100 text-sm mt-1">Daily Labs</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How Training Works (Steps) */}
            <section className="py-20 bg-indigo-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-16">How Your Training Works</h2>

                    <div className="relative">
                        {/* Connecting Line (Mobile hidden) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                            {[
                                { title: "Live Class", icon: PlayCircle, color: "bg-blue-500" },
                                { title: "Practice", icon: Keyboard, color: "bg-blue-500" },
                                { title: "Quiz", icon: Brain, color: "bg-purple-500" },
                                { title: "Coding", icon: Code2, color: "bg-pink-500" },
                                { title: "Certificate", icon: Award, color: "bg-yellow-500" },
                            ].map((step, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center group">
                                    <div className={`w-16 h-16 rounded-full ${step.color} text-white flex items-center justify-center shadow-lg mb-4 transform group-hover:scale-110 transition-transform`}>
                                        <step.icon size={28} />
                                    </div>
                                    <h4 className="font-bold text-lg text-gray-900">{step.title}</h4>
                                    <div className="w-8 h-1 bg-gray-300 mt-2 rounded-full md:hidden"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Certificate Section */}
            <section className="py-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-indigo-600 rounded-xl rotate-3 group-hover:rotate-6 transition-transform opacity-20"></div>
                            <div className="relative bg-white border-2 border-gray-100 rounded-xl shadow-2xl p-2">
                                {/* Certificate Mockup */}
                                <div className="border border-gray-200 p-8 text-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-gray-50 h-[300px] flex flex-col justify-center items-center relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                        <Award size={100} />
                                    </div>
                                    <h3 className="font-serif text-3xl text-gray-900 mb-2">Certificate of Completion</h3>
                                    <p className="text-gray-500 mb-6">This certifies that</p>
                                    <div className="text-2xl font-script text-indigo-700 font-bold mb-4 border-b-2 border-indigo-100 pb-2 px-8">John Doe</div>
                                    <p className="text-gray-600 text-sm max-w-xs mx-auto">Has successfully completed the <b>Pre-Engineering Coding Bootcamp</b></p>
                                    <div className="mt-8 flex justify-between w-full px-8 opacity-70">
                                        <div className="h-0.5 w-20 bg-gray-400"></div>
                                        <div className="h-0.5 w-20 bg-gray-400"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-sm font-semibold">
                                <Award size={16} /> Official Certification
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Get Certified & Recognized</h2>
                            <p className="text-lg text-gray-600">
                                Earn a professional certificate upon course completion. Add it to your resume and LinkedIn profile to stand out from other students even before college starts.
                            </p>
                            <ul className="space-y-4 pt-4">
                                <li className="flex items-center gap-3">
                                    <ShieldCheck className="text-green-500" size={24} />
                                    <span className="font-medium">Verifyable ID on every certificate</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Download className="text-blue-500" size={24} />
                                    <span className="font-medium">Instant PDF Download</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-blue-900 to-cyan-900 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-64 h-64 bg-cyan-500 rounded-full mix-blend-overlay filter blur-3xl"></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
                    <p className="text-xl text-cyan-100 mb-10 max-w-2xl mx-auto">
                        Join 500+ students who are already learning. Don't wait for college to start—get ahead today!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleEnrollClick}
                            className="px-8 py-4 bg-white text-blue-900 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all transform hover:-translate-y-1"
                        >
                            Enroll Now - Start Learning
                        </button>
                        <button className="px-8 py-4 bg-green-600 text-white rounded-xl font-bold text-xl shadow-lg hover:bg-green-700 transition-all flex items-center justify-center gap-2">
                            <MessageCircle size={24} /> Chat on WhatsApp
                        </button>
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-6 text-cyan-200 text-sm">
                        <span className="flex items-center gap-2"><Phone size={16} /> Call us: +91 98765 43210</span>
                        <span className="flex items-center gap-2"><Globe size={16} /> www.launchpadacademy.com</span>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 text-white mb-4">
                                <Code2 size={24} />
                                <span className="font-bold text-xl">Launchpad<span className="text-cyan-500">Academy</span></span>
                            </div>
                            <p className="text-sm leading-relaxed max-w-xs">
                                Empowering students with industry-relevant coding skills. We help you build the future, one line of code at a time.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Program</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Curriculum</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                        <div>&copy; 2026 Launchpad Coding Academy. All rights reserved.</div>
                        <div className="flex gap-4">
                            {/* Socials placeholders */}
                            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer"><FacebookIcon size={16} /></div>
                            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer"><TwitterIcon size={16} /></div>
                            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer"><InstagramIcon size={16} /></div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

// Mini icon wrappers for footer socials
const FacebookIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
const TwitterIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>;
const InstagramIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
const Keyboard = ({ size, className }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="12" x="2" y="6" rx="2" /><path d="M6 10h1" /><path d="M10 10h1" /><path d="M14 10h1" /><path d="M18 10h1" /><path d="M6 14h1" /><path d="M18 14h1" /><path d="M10 14h4" /></svg>;

export default LandingPage;
