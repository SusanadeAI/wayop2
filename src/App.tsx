import React, { useState, useEffect, useRef } from 'react';
import {
    Menu, X, MapPin, ArrowUpRight, Play, Star, MessageCircle,
    Calendar, ArrowRight, BookOpen, Quote, MousePointer2,
    Phone, Mail, ChevronDown, ChevronUp, User, Users, Radio, ExternalLink, VideoOff, Clock, Utensils
} from 'lucide-react';

const LOGO_URL = "https://bb51b178a445404d5946a094ffc734df.cdn.bubble.io/f1765569244832x904310299199190700/LOGO_WAY_OF_PEACE__1_-removebg-preview.png";
const LIVE_VIDEO_ID = "-nEJyX4ZNps";
const YOUTUBE_CHANNEL = "https://www.youtube.com/@TheWayofPeaceMinistries";

const IMAGES = {
    BISHOP: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766420733774x394193274764895760/WhatsApp%20Image%202025-11-17%20at%2021.36.48_3b4a9041.jpg",
    BUKOLA: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766417634933x533137381718761000/Rev.%20Mrs%20Bukola%20M.%20Bankole.jpg",
    DAVID: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766417651150x949214447679578500/Rev.%20David%20Adegboyega%20Bankole.jpg",
    AMOS: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766417666041x327425448542881150/Olurinde_Amos.jpg",
    ADENIJI: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766417677266x857776611723875500/Pastor%20Isaac%20Adeniji.jpg",
    JUDAH: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766417710254x258975200335699550/Professor%20Judah%20Oluwatimilehin.jpg",
    ANJORIN: "https://26b82766b36e2bcaccbf34d65b6f5032.cdn.bubble.io/f1766418132381x327801097477040450/Pastor%20Joseph%20A.%20Anjorin%20%20%282%29.jpg"
};

const HISTORY_TEXT = `Established by God through Bishop Olufemi Elijah Bankole in 1989, The Way Of Peace Ministries Int'l Inc is an interdenominational Christian Organization which God has used to birth many Ministries, including a church denomination. The Ministries birthed by The Way of Peace Ministries include a Bible College, Women's Organization, Church denominations, and extensive charity work.`;

const PRESIDENT_SPEECH = {
    title: "A Word From The President",
    content: [
        "It is my honor to welcome you all to this celebration marking the 30th year of our great organization. The words of the popular Christian chorus are so true of me: 'I have seen the Lord’s goodness, His mercy and compassion... O Lord You are excellent in my life.'",
        "We give God all the glory for His mercy, grace, compassion and faithfulness. We are nothing apart from Him, but in Him and through Him, we can see that He has made something good of our lives as we have submitted them to Him for His use.",
        "I wish to remind us that we are still very far from fulfilling our God-given Vision, it is therefore no time for rest yet. There are still souls to be saved and saved souls to be taught and established in the Lord.",
        "Let us rebound and re-arm. Let us offer ourselves to God anew, sincerely saying: 'Here am I Lord, send me'. This is no time for retreat or surrender. Our hands are on the plough and we dare not look back."
    ],
    author: "Bishop Olufemi Elijah Bankole",
    role: "Founder and President"
};

const MINISTRIES_DATA = [
    {
        id: 1,
        title: "WOPEBICAS",
        sub: "BIBLE COLLEGE & SEMINARY",
        desc: "A solid Bible-teaching, non-denominational Institution with emphasis on the training of spirit-filled men and women to meet the spiritual challenges of this generation.",
        details: ["Established January 1991.", "Goal: Training spirit-filled men and women to meet spiritual challenges.", "Commitment to discipling of all nations and academic excellence.", "Location: Block XII, The Way of Peace Avenue, Akure."],
        contact: ["+234 803 435 3829", "0803 043 8452"],
        head: "Pastor Isaac Adeniji",
        headRole: "Provost",
        headImage: IMAGES.ADENIJI
    },
    {
        id: 2,
        title: "Sarahfolks",
        sub: "WOMEN'S ORGANIZATION",
        desc: "Interdenominational women's organization established in 1992 helping women find fulfillment in Christ through thorough knowledge of the Word of God.",
        details: ["Established in 1992.", "Official Women’s Wing of The Church of The Living Stone.", "Mission: To help women find fulfillment in Christ.", "Active in Nigeria and the U.S.A."],
        contact: ["See Main Office"],
        head: "Ministry Coordinator",
        headRole: "Sarahfolks Wing",
        headImage: null
    },
    {
        id: 3,
        title: "COTLIST",
        sub: "CHURCH OF THE LIVING STONE",
        desc: "A denomination established in 1994 - God's people of purity, power and prosperity. Functioning as a pure expression of Apostolic power.",
        details: ["Est. February 1994.", "Today, there are 21 Assemblies with outreaches to USA, Ghana, and Togo.", "HQ: Shalom Heights Christians Centre, New Town Bus Stop, Akure."],
        contact: ["+234 803 711 5802"],
        head: "Rev. Joseph A. Anjorin",
        headRole: "General Overseer",
        headImage: IMAGES.ANJORIN
    },
    {
        id: 4,
        title: "CMBC",
        sub: "MISSIONS BIBLE COLLEGE",
        desc: "Providing affordable sound training for African Missionaries, tuition and boarding free to prepare men and women for cross-cultural missions.",
        details: ["Established February 1994.", "Purpose: Preparation for national and cross-cultural Missions.", "Now located at Ayedaade, Ilogbo Village, Ogun State.", "Produced dozens of Missionaries serving across Africa."],
        contact: ["+234 0816 946 2382"],
        head: "Rev. Amos Olurinde",
        headRole: "Principal",
        headImage: IMAGES.AMOS
    },
    {
        id: 5,
        title: "Pastors Meeting",
        sub: "AKURE PRAYER FELLOWSHIP",
        desc: "A rallying interdenominational Prayer Fellowship for all Pastors desiring to study the word and pray in an atmosphere of undiluted love.",
        details: ["Meets once a month (every 2nd Friday).", "Atmosphere of undiluted love charged with God's power.", "Holds from 9AM to Noon at English Chapel of CAC, Oke Itura, Akure.", "Encouraged to come fasting."],
        contact: ["+234 803 411 9674"],
        head: "Prayer Coordinator",
        headRole: "Pastors Fellowship",
        headImage: null
    },
    {
        id: 6,
        title: "Success Seminar",
        sub: "SUCCESS IN MINISTRY",
        desc: "Ministry that organizes and conducts Ministers’ Seminars in cities across nations of the world in collaboration with local Ministries.",
        details: ["Commenced in 2007.", "Holds annually in Akure (usually 2nd week in October).", "Equips leaders for kingdom expansion.", "Global reach as doors open."],
        contact: ["+234 0803 419 3302"],
        head: "Ministry Outreach",
        headRole: "Seminar Coordinator",
        headImage: null
    },
    {
        id: 7,
        title: "Bethel Chapel",
        sub: "REVIVAL FELLOWSHIP",
        desc: "Established in 2016, this fellowship caters primarily to the spiritual needs of Afunbiowo Estate residents and neighborhood visitors.",
        details: ["Established November 2016.", "Functions as a spiritual oasis on a non-denominational basis.", "Training ground for spiritual maturity with a focus on Bible Study.", "Holds on the campus of WOPEBICAS, Akure."],
        contact: ["+234 0803 435 3829"],
        head: "Rev. Mrs. Bukola M. Bankole",
        headRole: "Senior Pastor",
        headImage: IMAGES.BUKOLA
    },
    {
        id: 8,
        title: "Meeting Place",
        sub: "PRAYER MOUNTAIN",
        desc: "A serene Prayer Resort for ALL seeking a place to meet with the LORD. It serves individuals, groups and churches from ANY Christian denomination.",
        details: ["Established April 2015.", "Serves individuals, groups and churches from ANY Christian denomination.", "Serene environment for focused prayer and retreats.", "Daily testimonies of God meeting seekers."],
        contact: ["+234 0803 435 3829", "0803 576 3154"],
        head: "Rev. David Adegboyega Bankole",
        headRole: "Coordinator",
        headImage: IMAGES.DAVID
    },
    {
        id: 9,
        title: "Lord's Kitchen",
        sub: "FEEDING THE NEEDY",
        desc: "A mercy project dedicated to feeding the poor and needy. Constructing a restaurant for free food service to open in early 2026.",
        details: ["Incepted in 2016; restaurant opening early 2026.", "Project to feed the poor and needy.", "Vision includes clothing, housing and support services.", "Partnership opportunities available."],
        contact: ["+234 0803 435 3829", "0806 690 5964"],
        head: "Mercy Project Team",
        headRole: "Project Manager",
        headImage: null
    }
];

const LEADERSHIP_TEAM = [
    { name: "Bishop Olufemi E. Bankole", role: "Founder and President", image: IMAGES.BISHOP },
    { name: "Rev. Mrs. Bukola M. Bankole", role: "Senior Pastor, Bethel Chapel", image: IMAGES.BUKOLA },
    { name: "Rev. Joseph A. Anjorin", role: "General Overseer, COTLIST", image: IMAGES.ANJORIN },
    { name: "Professor Judah T.B. Oluwatimilehin", role: "Trustee & Education Chairman", image: IMAGES.JUDAH },
    { name: "Rev. David Adegboyega Bankole", role: "Coordinator, The Meeting Place", image: IMAGES.DAVID },
    { name: "Pastor Isaac Adeniji", role: "Provost, WOPEBICAS", image: IMAGES.ADENIJI },
    { name: "Rev. Amos Olurinde", role: "Principal, CMBC", image: IMAGES.AMOS }
];

const GOVERNANCE_BOARDS = {
    trustees: ["Bishop Olufemi E. Bankole - Chairman", "Professor Judah T.B. Oluwatimilehin - Member"],
    directors: ["Bishop Dr. Olufemi E. Bankole - Chairman", "Professor Adewale R.T. - Member", "Professor Judah T.B. Oluwatimilehin - Member", "Rev. Joseph A. Anjorin - Member", "Barrister Sola Agboola - Member", "Professor Olayinka O. Ogunkoya - Member", "Rev. Mrs. Florence Uyi Falayi - Member", "Engr. Gabriel A. Olowofila - Member"],
    education: ["Professor Judah Tunde B. Oluwatimilehin - Chairman", "Professor Esan A. Aderinola - Member", "Professor Zach D. Adeyewa - Member", "Rev. Mrs. Margaret O. Ajibola - Secretary"]
};

const LiveStreamModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4">
            <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl" onClick={onClose}></div>
            <div className="relative bg-midnight-950 border border-white/10 w-full max-w-5xl max-h-[90vh] rounded-sm shadow-2xl animate-in fade-in zoom-in duration-500 overflow-hidden flex flex-col">
                <button onClick={onClose} className="absolute top-4 right-4 z-[210] w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <X size={20} />
                </button>

                <div className="p-1 px-1 bg-gradient-to-r from-red-600/30 to-transparent flex-shrink-0">
                    <div className="flex items-center gap-3 p-4 sm:p-6">
                        <VideoOff size={18} className="text-red-500" />
                        <span className="text-white text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase">Status: Offline</span>
                    </div>
                </div>

                <div className="aspect-video relative bg-black overflow-hidden flex items-center justify-center flex-shrink-0">
                    <iframe
                        className="absolute inset-0 w-full h-full z-10"
                        src={`https://www.youtube.com/embed/${LIVE_VIDEO_ID}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                        title="Live"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>

                <div className="p-6 sm:p-10 bg-midnight-900 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 overflow-y-auto">
                    <div className="text-center md:text-left">
                        <h4 className="font-serif text-2xl sm:text-3xl text-white mb-1 uppercase tracking-tight">The Way of Peace Ministries</h4>
                        <p className="text-white/40 text-[10px] sm:text-sm font-light">Join our online sanctuary for spiritual transformation.</p>
                    </div>
                    <a
                        href={YOUTUBE_CHANNEL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full md:w-auto px-10 py-4 bg-red-600 text-white text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-red-600 transition-all rounded-full flex items-center justify-center gap-4 group"
                    >
                        Subscribe <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </div>
    );
};

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLiveOpen, setIsLiveOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-midnight-950/98 backdrop-blur-xl py-3 border-b border-white/10 shadow-2xl' : 'bg-transparent py-6 sm:py-8'}`}>
                <div className="max-w-[1540px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
                    <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="flex items-center gap-3 sm:gap-4 group shrink-0">
                        <img src={LOGO_URL} alt="Logo" className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                        <div className="flex flex-col text-left">
                            <span className="text-white font-serif text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-none tracking-tight font-medium uppercase group-hover:text-champagne-500 transition-colors">THE WAY OF PEACE</span>
                            <span className="text-champagne-500 font-mono text-[7px] sm:text-[8px] xl:text-[9px] tracking-[0.25em] uppercase font-bold mt-1 opacity-80">Ministries Int'l Inc.</span>
                        </div>
                    </a>

                    <div className="hidden lg:flex items-center gap-6 xl:gap-12">
                        <div className="flex items-center gap-6 xl:gap-10 text-[9px] xl:text-[10px] font-bold tracking-[0.3em] uppercase text-white/60">
                            {['About', 'Ministries', 'Leadership', 'Events'].map((item) => (
                                <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => scrollToSection(e, item.toLowerCase())} className="hover:text-champagne-500 transition-all hover:-translate-y-0.5 whitespace-nowrap">{item}</a>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 xl:gap-6 border-l border-white/10 pl-6 xl:pl-10">
                            <button onClick={() => setIsLiveOpen(true)} className="live-pulse bg-red-600 text-white px-5 xl:px-7 py-2 rounded-full text-[9px] xl:text-[10px] font-bold tracking-[0.3em] uppercase flex items-center gap-2 hover:bg-white hover:text-red-600 transition-all shrink-0">
                                <Radio size={14} /> Live
                            </button>
                            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-white/5 border border-white/15 text-white px-6 xl:px-8 py-2.5 rounded-full text-[9px] xl:text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all shrink-0">Get In Touch</a>
                        </div>
                    </div>

                    <div className="flex lg:hidden items-center gap-3">
                        <button onClick={() => setIsLiveOpen(true)} className="live-pulse bg-red-600 text-white p-2.5 rounded-full"><Radio size={16} /></button>
                        <button onClick={() => setIsMenuOpen(true)} className="text-white p-1.5 hover:bg-white/5 rounded-full border border-white/10"><Menu size={24} /></button>
                    </div>
                </div>
            </nav>
            <LiveStreamModal isOpen={isLiveOpen} onClose={() => setIsLiveOpen(false)} />
            <div className={`fixed inset-0 z-[60] bg-midnight-950 transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'}`}>
                <div className="p-8 flex justify-between items-center">
                    <span className="font-serif text-xl text-white uppercase tracking-[0.2em] font-medium">WAY OF PEACE</span>
                    <button onClick={() => setIsMenuOpen(false)} className="text-white p-3 hover:bg-white/5 rounded-full border border-white/10"><X size={36} /></button>
                </div>
                <div className="flex flex-col items-center justify-center h-[75%] gap-8 sm:gap-12">
                    {['Home', 'About', 'Ministries', 'Leadership', 'Events', 'Contact'].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => scrollToSection(e, item.toLowerCase())} className="font-serif text-4xl sm:text-6xl text-white uppercase tracking-widest hover:text-champagne-500 transition-all hover:scale-105">{item}</a>
                    ))}
                </div>
            </div>
        </>
    );
};

const Hero = () => (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 sm:pt-32 lg:pt-40">
        <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=2400&q=80" className="w-full h-full object-cover filter brightness-[0.22] scale-105" alt="Hero Background" />
            <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-midnight-950 via-midnight-950/75 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14 w-full">
            <div className="reveal-item flex items-center gap-6 mb-10 lg:mb-16">
                <div className="w-16 h-[1px] bg-champagne-500/40"></div>
                <span className="text-white/50 font-mono text-[9px] xl:text-[10px] tracking-[0.5em] uppercase font-bold">Divine Mandate • Since 1989</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] xl:text-[8rem] 2xl:text-[9.5rem] leading-[0.95] text-white tracking-tighter mb-16 hero-heading">
                <span className="block reveal-item">BRINGING</span>
                <span className="block reveal-item italic text-champagne-500/95 font-medium">SALVATION</span>
                <span className="block reveal-item text-stroke font-light uppercase opacity-30">TO THE LOST</span>
            </h1>
            <div className="max-w-xl reveal-item text-center md:text-left mx-auto md:mx-0">
                <p className="text-white/60 text-base sm:text-lg lg:text-xl mb-14 leading-relaxed font-light">
                    Equipping spirit-filled believers to meet the spiritual challenges of this generation with purity, power, and prosperity.
                </p>
                <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-8 group mx-auto md:mx-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-champagne-500 group-hover:bg-champagne-500 transition-all duration-500 shadow-xl">
                        <ArrowRight size={24} className="text-white group-hover:translate-x-1 group-hover:text-black transition-all" />
                    </div>
                    <span className="text-white text-[10px] xl:text-[11px] font-bold tracking-[0.4em] uppercase group-hover:text-champagne-500 transition-colors">Begin Journey</span>
                </button>
            </div>
        </div>
    </section>
);

const About = () => {
    const [showLegacy, setShowLegacy] = useState(false);
    return (
        <section id="about" className="py-24 sm:py-32 lg:py-48 bg-midnight-950 relative overflow-hidden">
            <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14 grid lg:grid-cols-2 gap-16 lg:gap-32 items-center">
                <div className="relative reveal-item order-2 lg:order-1">
                    <div className="aspect-[4/5] overflow-hidden rounded-sm relative shadow-3xl max-w-[280px] sm:max-w-[340px] mx-auto lg:mx-0 border border-white/10 group">
                        <img src={IMAGES.BISHOP} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" alt="Bishop" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-700"></div>
                    </div>
                    <div className="absolute -bottom-6 -right-2 sm:-bottom-10 sm:-right-10 bg-midnight-900 border border-white/10 p-8 sm:p-10 max-w-[240px] sm:max-w-[280px] z-10 shadow-3xl reveal-item" style={{ transitionDelay: '0.2s' }}>
                        <Quote className="text-champagne-500/30 mb-6 sm:mb-8" size={32} />
                        <p className="font-serif italic text-white/95 leading-relaxed text-base sm:text-lg">"We are nothing apart from Him, but in Him, He has made something good of our lives."</p>
                        <p className="text-[10px] text-champagne-500 mt-6 uppercase font-bold tracking-[0.3em] border-t border-white/10 pt-6">BISHOP OLUFEMI E. BANKOLE</p>
                    </div>
                </div>
                <div className="reveal-item order-1 lg:order-2 text-center lg:text-left">
                    <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white mb-10 leading-tight tracking-tight">Heritage of <br /><span className="italic text-white/20">Kingdom Influence</span></h2>
                    <div className="space-y-6 sm:space-y-8 text-white/50 font-light text-base sm:text-lg xl:text-xl mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-justify lg:text-left">
                        <p>{HISTORY_TEXT.split('.')[0]}.</p>
                        <p>Our focus remains on spiritual and academic excellence, equipping men and women for global kingdom impact since 1989. We believe in the power of the Word to transform lives and restore peace to the human soul.</p>
                    </div>
                    <button onClick={() => setShowLegacy(true)} className="px-10 py-4 border border-white/10 text-white text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all rounded-sm shadow-lg">Read Full Profile</button>
                </div>
            </div>
            {showLegacy && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/98 backdrop-blur-2xl" onClick={() => setShowLegacy(false)}></div>
                    <div className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-4xl max-h-[85vh] overflow-y-auto p-8 sm:p-20 rounded-sm modal-content-scroll shadow-3xl animate-in fade-in zoom-in duration-500">
                        <button onClick={() => setShowLegacy(false)} className="absolute top-6 right-6 text-white/40 hover:text-white p-3 hover:bg-white/5 rounded-full transition-all"><X size={28} /></button>
                        <h3 className="font-serif text-4xl sm:text-5xl text-white mb-12 uppercase tracking-widest leading-none">History & Mandate</h3>
                        <div className="space-y-8 text-white/70 text-lg sm:text-xl leading-relaxed font-light text-justify">
                            <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-champagne-500 first-letter:mr-3 first-letter:float-left">{HISTORY_TEXT}</p>
                            <div className="mt-24 pt-16 border-t border-white/5">
                                <h4 className="text-champagne-500 text-[11px] tracking-[0.5em] uppercase mb-10 font-bold border-l-2 border-champagne-500 pl-6">{PRESIDENT_SPEECH.title}</h4>
                                <div className="space-y-8">
                                    {PRESIDENT_SPEECH.content.map((p, i) => <p key={i} className="leading-relaxed">{p}</p>)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

const Ministries = () => {
    const [selected, setSelected] = useState<any>(null);
    return (
        <section id="ministries" className="py-24 sm:py-32 lg:py-48 bg-midnight-950 border-t border-white/5">
            <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14 mb-24 text-center lg:text-left flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
                <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-none uppercase">Arms of <br /><span className="italic text-white/20">The Ministry</span></h2>
                <p className="max-w-md text-white/40 text-base font-light leading-relaxed text-center lg:text-left border-l border-white/10 pl-8 lg:pl-10">Diverse expressions of one vision: to disciple nations and equip the saints for global excellence.</p>
            </div>
            <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 shadow-2xl">
                {MINISTRIES_DATA.map((m) => (
                    <div key={m.id} onClick={() => setSelected(m)} className="bg-midnight-950 p-10 sm:p-14 hover:bg-white/[0.02] transition-all cursor-pointer group relative min-h-[380px] sm:min-h-[420px] flex flex-col justify-between overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-champagne-500/0 group-hover:bg-champagne-500/40 transition-all duration-700"></div>
                        <div>
                            <span className="text-[12px] font-mono text-champagne-500/30 font-bold">0{m.id}</span>
                            <h3 className="text-2xl sm:text-3xl font-serif text-white mt-10 mb-5 uppercase tracking-tight group-hover:text-champagne-500 transition-colors duration-500 leading-tight">{m.title}</h3>
                            <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] mb-10 font-bold">{m.sub}</p>
                            <p className="text-white/50 text-base font-light leading-relaxed line-clamp-2">{m.desc}</p>
                        </div>
                        <div className="flex justify-end pt-10">
                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-champagne-500 group-hover:bg-champagne-500 transition-all duration-500">
                                <ArrowUpRight size={20} className="text-white group-hover:text-black transition-all" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {selected && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
                    <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl" onClick={() => setSelected(null)}></div>
                    <div className="relative bg-[#0d0d0d] border border-white/10 w-full max-w-6xl rounded-sm overflow-hidden flex flex-col md:flex-row h-[85vh] animate-in fade-in zoom-in duration-500 shadow-3xl">
                        <button
                            onClick={() => setSelected(null)}
                            className="absolute top-6 right-6 z-[120] text-white/60 hover:text-white p-3 bg-black/90 rounded-full transition-all hover:scale-110 active:scale-95 border border-white/20 shadow-2xl"
                            aria-label="Close Modal"
                        >
                            <X size={32} />
                        </button>

                        <div className="w-full md:w-[45%] bg-[#080808] p-10 sm:p-14 lg:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10 text-center md:text-left shrink-0 overflow-y-auto modal-content-scroll h-full">
                            <span className="text-champagne-500 text-[11px] tracking-[0.5em] uppercase mb-6 font-bold opacity-70">DEPARTMENT 0{selected.id}</span>
                            <h3 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white mb-8 uppercase tracking-tighter leading-none">{selected.title}</h3>
                            <p className="text-white/20 text-[11px] tracking-[0.3em] uppercase mb-12 font-bold">{selected.sub}</p>
                            {selected.headImage && (
                                <div className="max-w-[280px] mx-auto md:mx-0 w-full aspect-[4/5] rounded-sm overflow-hidden shadow-2xl grayscale border border-white/10 group mb-8">
                                    <img src={selected.headImage} className="w-full h-full object-cover transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" alt={selected.head} />
                                </div>
                            )}
                        </div>

                        <div className="w-full md:w-[55%] p-10 sm:p-14 lg:p-16 flex flex-col bg-midnight-950 h-full modal-content-scroll">
                            <div className="flex-1">
                                <h4 className="font-serif text-3xl text-white mb-10 uppercase tracking-[0.1em] border-b border-white/5 pb-6">Apostolic Overview</h4>
                                <p className="text-white/70 text-lg lg:text-xl font-light leading-relaxed mb-14 text-justify">{selected.desc}</p>

                                <h5 className="text-[11px] font-bold text-champagne-500 tracking-[0.4em] uppercase mb-10 flex items-center gap-4">
                                    <div className="w-8 h-[1px] bg-champagne-500/40"></div>
                                    CORE MANDATES
                                </h5>
                                <ul className="space-y-8 mb-16">
                                    {selected.details.map((d: string, i: number) => (
                                        <li key={i} className="text-white/50 text-base lg:text-lg flex gap-6 font-light leading-relaxed items-start">
                                            <Star size={18} className="text-champagne-500/40 mt-1 shrink-0" />
                                            <span>{d}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-auto p-8 lg:p-10 bg-white/[0.03] border border-white/10 rounded-sm shadow-inner shrink-0">
                                <div className="flex items-center gap-8 mb-8">
                                    <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-champagne-500/10 flex items-center justify-center border border-champagne-500/20 shadow-xl">
                                        {selected.title === "Lord's Kitchen" ? <Utensils size={28} className="text-champagne-500" /> : <User size={28} className="text-champagne-500" />}
                                    </div>
                                    <div>
                                        <h6 className="text-white font-serif text-2xl lg:text-3xl italic leading-none">{selected.head}</h6>
                                        <p className="text-champagne-500/60 text-[10px] lg:text-[11px] uppercase tracking-[0.4em] mt-3 font-bold">{selected.headRole}</p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-4 lg:gap-5">
                                    {selected.contact.map((c: string, i: number) => (
                                        <span key={i} className="px-6 lg:px-8 py-3 bg-black text-white/70 font-mono text-[10px] lg:text-xs rounded-sm border border-white/10 tracking-[0.2em] font-medium shadow-lg hover:border-white/30 transition-colors">
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

const Leadership = () => (
    <section id="leadership" className="py-24 sm:py-32 lg:py-48 bg-[#040404] relative overflow-hidden">
        <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="text-center mb-24 lg:mb-32 reveal-item">
                <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-white mb-8 uppercase tracking-tighter">Divine Leadership</h2>
                <p className="text-white/30 text-[11px] font-bold tracking-[0.5em] uppercase border-t border-white/5 pt-6 inline-block">Stewards of the Global Mandate</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 shadow-2xl">
                {LEADERSHIP_TEAM.map((leader, i) => (
                    <div key={i} className="group bg-midnight-950 p-12 sm:p-16 xl:p-20 hover:bg-white/[0.02] transition-all duration-700 flex flex-col items-center text-center reveal-item">
                        <div className="w-full aspect-[4/5] overflow-hidden mb-12 grayscale group-hover:grayscale-0 transition-all duration-1000 shadow-3xl rounded-sm border border-white/10 max-w-[300px] mx-auto relative">
                            <img src={leader.image} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" alt={leader.name} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl xl:text-4xl text-white uppercase tracking-tight group-hover:text-champagne-500 transition-colors duration-500 mb-4 leading-none">{leader.name}</h3>
                        <p className="text-champagne-500/70 text-[10px] sm:text-[11px] font-bold tracking-[0.4em] uppercase">{leader.role}</p>
                    </div>
                ))}
            </div>

            <div className="mt-40 pt-32 border-t border-white/5 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-[2px] bg-champagne-500/20"></div>
                <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white/20 text-center mb-24 italic uppercase tracking-[0.4em]">Governance & Boards</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
                    {[
                        { title: "Trustees", data: GOVERNANCE_BOARDS.trustees },
                        { title: "Directors", data: GOVERNANCE_BOARDS.directors },
                        { title: "Education", data: GOVERNANCE_BOARDS.education }
                    ].map((board, idx) => (
                        <div key={idx} className="bg-white/[0.01] border border-white/5 p-10 sm:p-12 xl:p-16 rounded-sm hover:bg-white/[0.03] transition-all text-center flex flex-col items-center shadow-2xl">
                            <h4 className="text-2xl font-serif text-white mb-12 border-b border-white/10 pb-8 italic tracking-[0.3em] uppercase w-full">{board.title}</h4>
                            <div className="space-y-10 w-full">
                                {board.data.map((p, i) => (
                                    <div key={i} className="group">
                                        <p className="text-white/80 font-medium text-sm xl:text-base uppercase tracking-widest leading-tight mb-2 group-hover:text-champagne-500 transition-colors">{p.split('-')[0].trim()}</p>
                                        <p className="text-champagne-500/40 text-[9px] tracking-[0.3em] uppercase font-bold">{p.split('-')[1]?.trim() || 'Board Member'}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const Events = () => (
    <section id="events" className="py-24 sm:py-32 lg:py-48 bg-midnight-950">
        <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="flex flex-col items-center text-center mb-32 reveal-item">
                <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-white mb-8 uppercase tracking-[0.2em] italic opacity-25 leading-none">Gatherings</h2>
                <div className="w-24 h-[2px] bg-champagne-500/20"></div>
            </div>
            <div className="space-y-px bg-white/5 border border-white/5 rounded-sm overflow-hidden shadow-3xl">
                {[
                    { date: "SUNDAYS", title: "Sunday Worship Encounter", loc: "Shalom Heights Centre", time: "09:00 AM - 12:00 NOON", type: "Main Apostolic Service" },
                    { date: "WEDNESDAYS", title: "Bethel Revival Fellowship", loc: "WOPEBICAS Campus", time: "05:00 PM - 07:00 PM", type: "Bible Study Fellowship" },
                    { date: "FRIDAYS", title: "Pastors Prayer Meeting", loc: "CAC Oke Itura", time: "09:00 AM - 12:00 NOON", type: "Monthly (2nd Friday)" },
                    { date: "OCTOBER", title: "Success in Ministry Seminar", loc: "Akure (Various Cities)", time: "Annually (2nd Week)", type: "Annual Ministers Outreach" }
                ].map((ev, i) => (
                    <div key={i} className="group p-10 sm:p-14 xl:p-16 bg-midnight-950 hover:bg-white/[0.03] transition-all duration-500 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 relative overflow-hidden reveal-item">
                        <div className="absolute top-0 left-0 h-full w-[2px] bg-champagne-500/0 group-hover:bg-champagne-500 transition-all duration-700"></div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-24 lg:gap-32">
                            <span className="text-champagne-500 font-mono text-xs sm:text-sm tracking-[0.5em] font-bold w-40 shrink-0 border-l border-champagne-500/30 pl-6 uppercase">{ev.date}</span>
                            <div>
                                <h4 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-white uppercase tracking-tight leading-none group-hover:text-champagne-500 transition-all duration-500">{ev.title}</h4>
                                <p className="text-white/30 text-[10px] xl:text-[11px] uppercase tracking-[0.4em] mt-3 font-bold opacity-60">{ev.type}</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-8 lg:gap-12 text-white/40 text-[11px] xl:text-[12px] font-medium tracking-[0.3em] uppercase">
                            <span className="flex items-center gap-3 transition-colors group-hover:text-white/60"><MapPin size={16} className="text-champagne-500/50" /> {ev.loc}</span>
                            <span className="flex items-center gap-3 transition-colors group-hover:text-white/60"><Clock size={16} className="text-champagne-500/50" /> {ev.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Contact = () => {
    const handleEmail = (email: string) => { window.location.href = `mailto:${email}`; };

    return (
        <section id="contact" className="py-24 sm:py-32 lg:py-48 bg-midnight-950 border-t border-white/5 relative">
            <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row gap-20 lg:gap-32 lg:items-start">
                <div className="w-full lg:w-1/2 text-center lg:text-left">
                    <h2 className="font-serif text-6xl sm:text-8xl lg:text-[8rem] xl:text-[10rem] text-white leading-[0.8] tracking-tighter mb-16 uppercase reveal-item">CONNECT</h2>
                    <p className="text-white/40 text-lg sm:text-xl font-light leading-relaxed max-w-lg mx-auto lg:mx-0 mb-16 lg:mb-20 text-justify reveal-item">
                        For more information on any area of our ministry, or for partnership opportunities, please reach out to us. We believe in the power of shared vision.
                    </p>
                    <div className="space-y-12 lg:space-y-16 reveal-item" style={{ transitionDelay: '0.2s' }}>
                        <p className="text-champagne-500 text-[10px] sm:text-[11px] font-bold tracking-[0.6em] uppercase border-b border-white/5 pb-4 inline-block opacity-80">Divine Networks</p>
                        <div className="flex flex-col gap-8 lg:gap-10 font-serif text-4xl sm:text-5xl lg:text-6xl text-white/95">
                            <a href="tel:+2348034353829" className="hover:text-champagne-500 transition-all flex items-center justify-center lg:justify-start gap-6 lg:gap-8 group hover:translate-x-2 transition-transform duration-500">+234 0803 435 3829 <Phone size={24} className="opacity-20 group-hover:opacity-100 transition-opacity" /></a>
                            <a href="tel:+2348066905964" className="hover:text-champagne-500 transition-all flex items-center justify-center lg:justify-start gap-6 lg:gap-8 group hover:translate-x-2 transition-transform duration-500">0806 690 5964 <Phone size={24} className="opacity-20 group-hover:opacity-100 transition-opacity" /></a>
                            <a href="tel:+2348030438452" className="hover:text-champagne-500 transition-all flex items-center justify-center lg:justify-start gap-6 lg:gap-8 group hover:translate-x-2 transition-transform duration-500">0803 043 8452 <Phone size={24} className="opacity-20 group-hover:opacity-100 transition-opacity" /></a>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col gap-10 reveal-item" style={{ transitionDelay: '0.3s' }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden shadow-3xl">
                        <div className="contact-card p-10 sm:p-12 xl:p-14 bg-midnight-950 text-center border-b md:border-b-0 md:border-r border-white/10 group hover:bg-white/[0.03] transition-all">
                            <div>
                                <div className="w-16 h-16 rounded-full bg-champagne-500/5 mx-auto mb-8 flex items-center justify-center border border-white/5 group-hover:border-champagne-500/30 transition-all duration-700">
                                    <Mail className="text-champagne-500/40 group-hover:text-champagne-500 transition-colors duration-500" size={32} />
                                </div>
                                <span className="text-white/20 text-[11px] tracking-[0.4em] uppercase font-bold block mb-6">Bishop's Direct</span>
                                <p className="text-white/70 font-serif text-xl italic hover:text-champagne-500 transition-colors mb-10 line-clamp-1 break-all cursor-pointer leading-tight" onClick={() => handleEmail('bishopbankole@thewayofpeaceministries.com')}>bishopbankole@...</p>
                            </div>
                            <button onClick={() => handleEmail('bishopbankole@thewayofpeaceministries.com')} className="w-full px-8 py-4 bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all rounded-full shadow-lg">Launch Email</button>
                        </div>
                        <div className="contact-card p-10 sm:p-12 xl:p-14 bg-midnight-950 text-center group hover:bg-white/[0.03] transition-all">
                            <div>
                                <div className="w-16 h-16 rounded-full bg-champagne-500/5 mx-auto mb-8 flex items-center justify-center border border-white/5 group-hover:border-champagne-500/30 transition-all duration-700">
                                    <Mail className="text-champagne-500/40 group-hover:text-champagne-500 transition-colors duration-500" size={32} />
                                </div>
                                <span className="text-white/20 text-[11px] tracking-[0.4em] uppercase font-bold block mb-6">General Support</span>
                                <p className="text-white/70 font-serif text-xl italic hover:text-champagne-500 transition-colors mb-10 line-clamp-1 break-all cursor-pointer leading-tight" onClick={() => handleEmail('support@thewayofpeaceministries.com')}>support@theway...</p>
                            </div>
                            <button onClick={() => handleEmail('support@thewayofpeaceministries.com')} className="w-full px-8 py-4 bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all rounded-full shadow-lg">Launch Email</button>
                        </div>
                    </div>

                    <div className="p-10 sm:p-12 xl:p-16 bg-white/[0.02] border border-white/10 rounded-sm group hover:bg-white/[0.04] transition-all relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 left-0 w-[3px] h-full bg-champagne-500/10 group-hover:bg-champagne-500 transition-all duration-1000"></div>
                        <h6 className="text-champagne-500 font-bold tracking-[0.5em] uppercase text-[11px] xl:text-[12px] mb-8 lg:mb-10 flex items-center gap-4 lg:gap-5">
                            <MapPin size={20} className="text-champagne-500/60" /> Ministry Headquarters
                        </h6>
                        <p className="text-white/70 text-lg sm:text-xl xl:text-2xl font-light leading-loose text-center lg:text-justify italic tracking-tight">
                            Block XII, The Way Of Peace Avenue, Oba Afunbiowo Housing Estate, Idanre Road, P.M.B 652, Akure, Ondo State, Nigeria.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="py-20 lg:py-24 bg-black border-t border-white/10 relative overflow-hidden">
        <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row justify-between items-center gap-16 relative z-10">
            <div className="flex flex-col sm:flex-row items-center gap-8 lg:gap-10">
                <img src={LOGO_URL} className="h-16 xl:h-20 grayscale opacity-40 hover:opacity-100 transition-all duration-700 hover:scale-105" alt="Logo" />
                <div className="text-center sm:text-left border-l sm:border-white/10 sm:pl-10">
                    <span className="text-white font-serif text-xl xl:text-2xl tracking-[0.1em] block mb-2">The Way of Peace Ministries Int'l Inc.</span>
                    <span className="text-white/20 text-[10px] xl:text-[11px] tracking-[0.5em] uppercase block font-bold">Divine Mandate • Established 1989 • Akure, Nigeria</span>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-8 lg:gap-12 text-white/30 text-[11px] xl:text-[12px] tracking-[0.4em] uppercase font-bold items-center">
                <div className="flex gap-10 lg:gap-12">
                    <a href="#" className="hover:text-champagne-500 transition-all hover:scale-105">Privacy</a>
                    <a href="#" className="hover:text-champagne-500 transition-all hover:scale-105">Terms</a>
                </div>
                <span className="text-[10px] xl:text-[11px] opacity-30 border-l border-white/10 pl-12 hidden sm:block">© {new Date().getFullYear()} ALL RIGHTS RESERVED</span>
                <span className="text-[10px] xl:text-[11px] opacity-30 sm:hidden">© {new Date().getFullYear()} ALL RIGHTS RESERVED</span>
            </div>
        </div>
        <div className="absolute inset-0 bg-noise opacity-[0.02] mix-blend-overlay pointer-events-none"></div>
    </footer>
);

const WhatsAppWidget = () => (
    <a href="https://wa.me/2348034353829" target="_blank" rel="noopener" className="fixed bottom-8 right-8 z-[100] whatsapp-float p-5 sm:p-6 bg-[#25D366] text-white rounded-full shadow-3xl hover:scale-115 transition-all duration-500 flex items-center justify-center border border-white/20 group">
        <MessageCircle size={32} className="group-hover:rotate-12 transition-transform sm:w-[36px] sm:h-[36px]" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-ping"></div>
    </a>
);

const App = () => {
    useEffect(() => {
        const revealItems = () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal-visible');
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

            document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));
            return observer;
        };

        const observer = revealItems();
        return () => observer.disconnect();
    }, []);

    return (
        <div className="bg-midnight-950 min-h-screen font-sans selection:bg-champagne-500 selection:text-black overflow-x-hidden relative">
            <Navbar />
            <Hero />
            <About />
            <Ministries />
            <Leadership />
            <Events />
            <Contact />
            <Footer />
            <WhatsAppWidget />
            <div className="fixed inset-0 pointer-events-none opacity-[0.06] z-[100] bg-noise mix-blend-overlay"></div>
        </div>
    );
};

export default App;
