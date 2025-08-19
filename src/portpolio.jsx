import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, Linkedin, Github, ExternalLink, Award, Calendar, MapPin, Code, Briefcase, GraduationCap, User, Star, Sparkles } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const NavLink = ({ href, children, onClick }) => (
    <a
      href={href}
      onClick={onClick}
      className={`relative px-6 py-3 rounded-xl transition-all duration-500 hover:scale-105 transform group ${
        activeSection === href.substring(1) 
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
          : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'
      }`}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
    </a>
  );

  const FloatingElement = ({ delay, children, className }) => (
    <div 
      className={`animate-pulse ${className}`}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: '3s'
      }}
    >
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <FloatingElement key={i} delay={i * 0.5} className={`absolute w-2 h-2 bg-white/20 rounded-full`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `translate(${Math.sin(Date.now() * 0.001 + i) * 20}px, ${Math.cos(Date.now() * 0.001 + i) * 20}px)`
            }}>
            <div className="w-full h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-ping"></div>
          </FloatingElement>
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-2xl z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className={`transition-all duration-1000 transform ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ramprakash R
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className={`hidden lg:flex space-x-2 transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
              <NavLink href="#home" onClick={() => scrollToSection('home')}>Home</NavLink>
              <NavLink href="#about" onClick={() => scrollToSection('about')}>About</NavLink>
              <NavLink href="#experience" onClick={() => scrollToSection('experience')}>Experience</NavLink>
              <NavLink href="#projects" onClick={() => scrollToSection('projects')}>Projects</NavLink>
              <NavLink href="#skills" onClick={() => scrollToSection('skills')}>Skills</NavLink>
              <NavLink href="#contact" onClick={() => scrollToSection('contact')}>Contact</NavLink>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <div className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
                <div className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden transition-all duration-500 transform ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
            <div className="pb-6 space-y-3">
              <NavLink href="#home" onClick={() => scrollToSection('home')}>Home</NavLink>
              <NavLink href="#about" onClick={() => scrollToSection('about')}>About</NavLink>
              <NavLink href="#experience" onClick={() => scrollToSection('experience')}>Experience</NavLink>
              <NavLink href="#projects" onClick={() => scrollToSection('projects')}>Projects</NavLink>
              <NavLink href="#skills" onClick={() => scrollToSection('skills')}>Skills</NavLink>
              <NavLink href="#contact" onClick={() => scrollToSection('contact')}>Contact</NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-24 relative">
        <div className="text-center max-w-5xl mx-auto relative z-10">
          <div className={`mb-12 transition-all duration-1500 transform ${isLoaded ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
            {/* Animated Avatar */}
            <div className="relative mb-8 inline-block">
              <div className="w-40 h-40 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full mx-auto flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full animate-spin" style={{animationDuration: '3s'}}></div>
                <div className="absolute inset-2 bg-gradient-to-r from-slate-900 to-purple-900 rounded-full flex items-center justify-center">
                  <User size={60} className="text-white relative z-10" />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/50 to-purple-500/50 animate-pulse"></div>
              </div>
              
              {/* Floating Icons */}
              <div className="absolute -top-4 -right-4 animate-bounce" style={{animationDelay: '0.5s'}}>
                <Sparkles className="text-yellow-400" size={24} />
              </div>
              <div className="absolute -bottom-4 -left-4 animate-bounce" style={{animationDelay: '1s'}}>
                <Star className="text-blue-400" size={20} />
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 relative">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                Ramprakash R
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-2xl -z-10 animate-pulse"></div>
            </h1>
            
            <div className="mb-8">
              <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
                Frontend Developer & React.js Specialist
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full animate-pulse"></div>
            </div>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Over 3.5 years of experience crafting dynamic and responsive web applications with cutting-edge technologies
            </p>
          </div>
          
          <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-16 transition-all duration-2000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 font-semibold">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative border-2 border-blue-400 text-blue-400 px-10 py-4 rounded-2xl hover:bg-blue-400 hover:text-white transition-all duration-500 transform hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 font-semibold">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>

          <div className="animate-bounce cursor-pointer" onClick={() => scrollToSection('about')}>
            <ChevronDown size={40} className="mx-auto text-blue-400 hover:text-purple-400 transition-colors duration-300" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10 hover:border-white/20 transition-all duration-500 group">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  I'm a passionate Frontend Developer with over 3.5 years of experience in creating dynamic and responsive web applications. 
                  My expertise lies in React.js, Next.js, and modern web technologies, with a strong focus on delivering exceptional user experiences.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  I have a proven track record of building SEO-friendly applications, implementing content management systems, and working with 
                  blockchain technologies. I'm committed to writing clean, efficient code and staying up-to-date with the latest industry trends.
                </p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4 group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl group-hover:from-blue-500/40 group-hover:to-purple-500/40 transition-all duration-300">
                    <Code className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">Technical Excellence</h3>
                    <p className="text-gray-400">Proficient in modern web technologies and best practices</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl group-hover:from-purple-500/40 group-hover:to-pink-500/40 transition-all duration-300">
                    <Briefcase className="text-purple-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">Problem Solving</h3>
                    <p className="text-gray-400">Strong analytical skills and creative approach to challenges</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Work Experience
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-8 relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>
            
            {/* Applogiq */}
            <div className="relative group">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 md:ml-16">
                <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-slate-900 hidden md:block group-hover:scale-125 transition-transform duration-300"></div>
                
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Software Engineer</h3>
                    <p className="text-xl text-blue-400 font-semibold mb-2">Applogiq</p>
                    <div className="flex items-center text-gray-400 mb-2">
                      <MapPin size={16} className="mr-2" />
                      <span>Coimbatore, Tamil Nadu</span>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-400 bg-white/5 px-4 py-2 rounded-full">
                    <Calendar size={16} className="mr-2" />
                    <span>Nov 2022 - July 2025</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    "Developed responsive web application with 100% SEO friendly using Next.js",
                    "Built responsive and dynamic web applications with Content Management System using React and Redux toolkit",
                    "Collaborated with team for automation which reduced 30% of developer setup process for microservices architecture"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group/item hover:transform hover:translate-x-2 transition-all duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-2 group-hover/item:scale-125 transition-transform duration-300"></div>
                      <p className="text-gray-300 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hexamarvel Technologies */}
            <div className="relative group">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10 md:ml-16">
                <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-slate-900 hidden md:block group-hover:scale-125 transition-transform duration-300"></div>
                
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Front End WordPress Developer</h3>
                    <p className="text-xl text-purple-400 font-semibold mb-2">Hexamarvel Technologies</p>
                    <div className="flex items-center text-gray-400 mb-2">
                      <MapPin size={16} className="mr-2" />
                      <span>Coimbatore, Tamil Nadu</span>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-400 bg-white/5 px-4 py-2 rounded-full">
                    <Calendar size={16} className="mr-2" />
                    <span>Nov 2021 - Jun 2022</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    "Created web pages in WordPress (CMS) with use of plugins",
                    "Proficient in creating and customizing web pages in WordPress, utilizing plugins to enhance functionality and user experience"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group/item hover:transform hover:translate-x-2 transition-all duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-4 mt-2 group-hover/item:scale-125 transition-transform duration-300"></div>
                      <p className="text-gray-300 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Achievement */}
          <div className="mt-16 relative group">
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-xl rounded-3xl p-8 border border-yellow-500/30 hover:border-yellow-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/10">
              <div className="text-center">
                <div className="inline-block p-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mb-6 group-hover:rotate-12 transition-transform duration-500">
                  <Award size={48} className="text-yellow-900" />
                </div>
                <h3 className="text-3xl font-bold text-yellow-400 mb-4">Achievement</h3>
                <p className="text-xl text-gray-300">Won Best Programmer of the Year Award in Anniversary Ceremony (2024)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Vigilance Web Application */}
            <div className="group relative">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 h-full">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">Vigilance Web Application</h3>
                  <div className="p-3 bg-blue-500/20 rounded-xl group-hover:bg-blue-500/40 transition-all duration-300 hover:rotate-12 cursor-pointer">
                    <ExternalLink className="text-blue-400" size={20} />
                  </div>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Vigilance simplifies security report creation for property assessments. Field managers use it to document on-site observations and potential risks.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium hover:bg-blue-500/30 transition-colors duration-300 cursor-default">React JS</span>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium hover:bg-purple-500/30 transition-colors duration-300 cursor-default">Redux</span>
                  <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-sm font-medium hover:bg-green-500/30 transition-colors duration-300 cursor-default">Tailwind</span>
                </div>
                <p className="text-gray-400 text-sm">Jan 2025 - July 2025</p>
              </div>
            </div>

            {/* Game of Silks */}
            <div className="group relative">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10 h-full">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">Game of Silks Gaming Application</h3>
                  <div className="p-3 bg-purple-500/20 rounded-xl group-hover:bg-purple-500/40 transition-all duration-300 hover:rotate-12 cursor-pointer">
                    <ExternalLink className="text-purple-400" size={20} />
                  </div>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Developed a real-time NFT creation project with blockchain contract interactions. Digital racehorses earn a percentage of their real-world racing and breeding income.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium hover:bg-blue-500/30 transition-colors duration-300 cursor-default">Next JS</span>
                  <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-sm font-medium hover:bg-green-500/30 transition-colors duration-300 cursor-default">Tailwind</span>
                  <span className="px-4 py-2 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium hover:bg-yellow-500/30 transition-colors duration-300 cursor-default">Etherscan</span>
                  <span className="px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full text-sm font-medium hover:bg-orange-500/30 transition-colors duration-300 cursor-default">MetaMask</span>
                </div>
                <p className="text-gray-400 text-sm">May 2023 - Apr 2024</p>
              </div>
            </div>

            {/* ShopQ Web Application */}
            <div className="group relative">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10 h-full">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">ShopQ Web Application</h3>
                  <div className="p-3 bg-green-500/20 rounded-xl group-hover:bg-green-500/40 transition-all duration-300 hover:rotate-12 cursor-pointer">
                    <ExternalLink className="text-green-400" size={20} />
                  </div>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  A customizable shopping cart solution that bridges customers, users, and suppliers. Tailored to meet client-specific needs for seamless online transactions.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium hover:bg-blue-500/30 transition-colors duration-300 cursor-default">Next JS</span>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium hover:bg-purple-500/30 transition-colors duration-300 cursor-default">Redux</span>
                </div>
                <p className="text-gray-400 text-sm">Feb 2023 - May 2023</p>
              </div>
            </div>

            {/* Garen Jewellery */}
            <div className="group relative">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-pink-500/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/10 h-full">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-pink-400 transition-colors duration-300">Garen Jewellery Web Application</h3>
                  <div className="p-3 bg-pink-500/20 rounded-xl group-hover:bg-pink-500/40 transition-all duration-300 hover:rotate-12 cursor-pointer">
                    <ExternalLink className="text-pink-400" size={20} />
                  </div>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Expert in PSD to HTML responsive conversion and web page creation with excellent UX using WordPress CMS and plugins.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-full text-sm font-medium hover:bg-indigo-500/30 transition-colors duration-300 cursor-default">WordPress</span>
                  <span className="px-4 py-2 bg-pink-500/20 text-pink-300 rounded-full text-sm font-medium hover:bg-pink-500/30 transition-colors duration-300 cursor-default">CMS</span>
                </div>
                <p className="text-gray-400 text-sm">Feb 2022 - May 2022</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Core Skills */}
            <div className="group">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 h-full">
                <h3 className="text-2xl font-bold mb-8 text-white group-hover:text-blue-400 transition-colors duration-300">Core Skills</h3>
                <div className="space-y-8">
                  <div className="group/skill">
                    <div className="flex justify-between mb-4">
                      <span className="font-bold text-gray-200 text-lg group-hover/skill:text-blue-400 transition-colors duration-300">React.js & Next.js</span>
                      <span className="text-blue-400 font-semibold">2.8 years</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000 hover:animate-pulse" style={{width: '90%'}}></div>
                    </div>
                  </div>
                  <div className="group/skill">
                    <div className="flex justify-between mb-4">
                      <span className="font-bold text-gray-200 text-lg group-hover/skill:text-purple-400 transition-colors duration-300">WordPress</span>
                      <span className="text-purple-400 font-semibold">8 months</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-1000 hover:animate-pulse" style={{width: '70%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frontend Skills */}
            <div className="group">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10 h-full">
                <h3 className="text-2xl font-bold mb-8 text-white group-hover:text-green-400 transition-colors duration-300">Frontend Technologies</h3>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "HTML5", color: "blue" },
                    { name: "CSS3", color: "pink" },
                    { name: "Tailwind CSS", color: "green" },
                    { name: "Bootstrap 5", color: "purple" },
                    { name: "JavaScript", color: "yellow" },
                    { name: "Web3.js", color: "indigo" },
                    { name: "Redux", color: "red" },
                    { name: "Redux Toolkit", color: "pink" }
                  ].map((skill, index) => (
                    <span 
                      key={index}
                      className={`px-4 py-3 bg-${skill.color}-500/20 text-${skill.color}-300 rounded-xl font-medium hover:bg-${skill.color}-500/40 hover:scale-110 transition-all duration-300 cursor-default border border-${skill.color}-500/30 hover:border-${skill.color}-500/60`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Backend Skills */}
            <div className="group">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-orange-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10 h-full">
                <h3 className="text-2xl font-bold mb-8 text-white group-hover:text-orange-400 transition-colors duration-300">Backend Technologies</h3>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "Node.js", color: "green" },
                    { name: "Express.js", color: "blue" },
                    { name: "MongoDB", color: "emerald" }
                  ].map((skill, index) => (
                    <span 
                      key={index}
                      className={`px-4 py-3 bg-${skill.color}-500/20 text-${skill.color}-300 rounded-xl font-medium hover:bg-${skill.color}-500/40 hover:scale-110 transition-all duration-300 cursor-default border border-${skill.color}-500/30 hover:border-${skill.color}-500/60`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tools */}
            <div className="group">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10 h-full">
                <h3 className="text-2xl font-bold mb-8 text-white group-hover:text-cyan-400 transition-colors duration-300">Tools & Methodologies</h3>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "Agile", color: "orange" },
                    { name: "GitHub", color: "gray" }
                  ].map((skill, index) => (
                    <span 
                      key={index}
                      className={`px-4 py-3 bg-${skill.color === 'gray' ? 'slate' : skill.color}-500/20 text-${skill.color === 'gray' ? 'slate' : skill.color}-300 rounded-xl font-medium hover:bg-${skill.color === 'gray' ? 'slate' : skill.color}-500/40 hover:scale-110 transition-all duration-300 cursor-default border border-${skill.color === 'gray' ? 'slate' : skill.color}-500/30 hover:border-${skill.color === 'gray' ? 'slate' : skill.color}-500/60`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="group">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl group-hover:from-blue-500/40 group-hover:to-purple-500/40 transition-all duration-300 group-hover:rotate-6">
                  <GraduationCap className="text-blue-400" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">Master of Computer Application (MCA)</h3>
                  <p className="text-xl text-blue-400 font-bold mb-2">Bharathidasan University</p>
                  <p className="text-gray-400 mb-4">Tiruchirappalli, Tamil Nadu</p>
                  <div className="flex items-center space-x-6 text-gray-300">
                    <div className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full">
                      <span className="font-semibold">CGPA: 7.1</span>
                    </div>
                    <div className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full">
                      <span>April 2020</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-purple-900/50"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-6 text-white">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting projects. Let's create something amazing together!
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group">
              <div className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/10">
                <div className="p-4 bg-blue-500/20 rounded-2xl inline-block mb-6 group-hover:bg-blue-500/40 group-hover:rotate-12 transition-all duration-300">
                  <Mail size={32} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Email</h3>
                <a href="mailto:prakashrohit719@gmail.com" className="text-gray-300 hover:text-blue-400 transition-colors duration-300 break-all">
                  prakashrohit719@gmail.com
                </a>
              </div>
            </div>
            
            <div className="group">
              <div className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-green-500/50 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-green-500/10">
                <div className="p-4 bg-green-500/20 rounded-2xl inline-block mb-6 group-hover:bg-green-500/40 group-hover:rotate-12 transition-all duration-300">
                  <Phone size={32} className="text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Phone</h3>
                <a href="tel:+918754835900" className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                  +91 8754835900
                </a>
              </div>
            </div>
            
            <div className="group">
              <div className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/10">
                <div className="p-4 bg-purple-500/20 rounded-2xl inline-block mb-6 group-hover:bg-purple-500/40 group-hover:rotate-12 transition-all duration-300">
                  <Linkedin size={32} className="text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">LinkedIn</h3>
                <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors duration-300">
                  Ramprakash R
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="mailto:prakashrohit719@gmail.com"
              className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center font-semibold">
                <Mail size={20} className="mr-3" />
                Send Email
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            <a
              href="tel:+918754835900"
              className="group relative border-2 border-blue-400 text-blue-400 px-10 py-4 rounded-2xl hover:bg-blue-400 hover:text-white transition-all duration-500 transform hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center font-semibold">
                <Phone size={20} className="mr-3" />
                Call Now
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-black/50 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-400">&copy; 2025 Ramprakash R. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;