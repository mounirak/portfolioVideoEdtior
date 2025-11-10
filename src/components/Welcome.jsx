import InfoNum from "./InfoNum";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Welcome = ({ scrollToHeroSection, scrollToSection }) => {
  const statsData = [
    { nbr: 38, description: "Projects Completed" },
    { nbr: 5, description: "Years of Experience" },
    { nbr: 19000000, description: "Views" },
    { nbr: 37, description: "Clients" },
  ];

  const handleViewWorkClick = () => {
    if (scrollToHeroSection) {
      scrollToHeroSection();
    } else {
      // Fallback si la fonction n'est pas passée en prop
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  const handleContactClick = () => {
    if (scrollToSection) {
      scrollToSection();
    } else {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  const logoRef = useRef(null);
  const backgroundRef = useRef(null);
  const particlesRef = useRef([]);
  const wavesRef = useRef([]);
  const linesRef = useRef([]);
  const gradientOrbsRef = useRef([]);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    // Text blur animation for first 3 seconds
    const textElements = [headingRef.current, subtitleRef.current, buttonsRef.current];
    
    // Initial state: blurred and slightly scaled down
    gsap.set(textElements, {
      filter: "blur(15px)",
      opacity: 0,
      scale: 0.95,
      y: 20
    });

    // Animate text elements with staggered timing
    const textTimeline = gsap.timeline();
    
    textTimeline
      // Heading animation
      .to(headingRef.current, {
        duration: 1.5,
        filter: "blur(0px)",
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "power3.out"
      })
      // Subtitle animation
      .to(subtitleRef.current, {
        duration: 1.2,
        filter: "blur(0px)",
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "power2.out"
      }, "-=1") // Overlap with previous animation
      // Buttons animation
      .to(buttonsRef.current, {
        duration: 1,
        filter: "blur(0px)",
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "back.out(1.7)"
      }, "-=0.8");

    // Add wave animation to logo on load
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        y: -8,
        rotation: 0.5,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
      });
    }

    // Initialize GSAP background animations
    initBackgroundAnimations();
  }, []);

  const initBackgroundAnimations = () => {
    // Create floating particles
    particlesRef.current = [];
    for (let i = 0; i < 25; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full';
      particle.style.width = `${Math.random() * 8 + 2}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.opacity = Math.random() * 0.4 + 0.1;
      particle.style.background = `radial-gradient(circle, #ff5404, #ff8c42)`;
      particle.style.filter = 'blur(0.5px)';
      backgroundRef.current?.appendChild(particle);
      particlesRef.current.push(particle);

      // Animate particle with more dynamic movement
      gsap.to(particle, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        rotation: Math.random() * 360,
        duration: Math.random() * 15 + 15,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 10
      });
    }

    // Create wave lines with gradient
    wavesRef.current = [];
    for (let i = 0; i < 6; i++) {
      const wave = document.createElement('div');
      wave.className = 'absolute h-px';
      wave.style.background = `linear-gradient(90deg, transparent, #ff5404/${0.1 + i * 0.05}, transparent)`;
      wave.style.width = '150%';
      wave.style.left = '-25%';
      wave.style.top = `${15 + i * 14}%`;
      wave.style.opacity = '0.4';
      wave.style.filter = 'blur(0.5px)';
      backgroundRef.current?.appendChild(wave);
      wavesRef.current.push(wave);

      // Animate wave with varying speeds
      gsap.to(wave, {
        x: 200,
        duration: 20 + i * 3,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % 200)
        }
      });
    }

    // Create connecting lines with gradient
    linesRef.current = [];
    for (let i = 0; i < 12; i++) {
      const line = document.createElement('div');
      line.className = 'absolute w-px h-0';
      line.style.background = `linear-gradient(to bottom, transparent, #ff5404/${0.2}, transparent)`;
      line.style.left = `${Math.random() * 100}%`;
      line.style.top = `${Math.random() * 100}%`;
      line.style.filter = 'blur(0.5px)';
      backgroundRef.current?.appendChild(line);
      linesRef.current.push(line);

      // Animate line growth with random delays
      gsap.to(line, {
        height: Math.random() * 150 + 50,
        duration: Math.random() * 10 + 6,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.3 + 0.1
      });
    }

    // Create pulsing gradient circles
    for (let i = 0; i < 5; i++) {
      const circle = document.createElement('div');
      circle.className = 'absolute rounded-full';
      circle.style.background = `radial-gradient(circle, #ff5404/${0.05}, transparent 70%)`;
      circle.style.width = `${Math.random() * 300 + 150}px`;
      circle.style.height = circle.style.width;
      circle.style.left = `${Math.random() * 100}%`;
      circle.style.top = `${Math.random() * 100}%`;
      circle.style.transform = 'translate(-50%, -50%)';
      circle.style.filter = 'blur(20px)';
      backgroundRef.current?.appendChild(circle);

      // Animate circle pulse with glow effect
      gsap.to(circle, {
        scale: 2.5,
        opacity: 0,
        duration: Math.random() * 12 + 8,
        ease: "sine.inOut",
        repeat: -1,
        delay: Math.random() * 4
      });
    }

    // Create floating gradient orbs
    gradientOrbsRef.current = [];
    for (let i = 0; i < 8; i++) {
      const orb = document.createElement('div');
      orb.className = 'absolute rounded-full';
      orb.style.background = `radial-gradient(circle, #ff8c42/${0.3}, #ff5404/${0.1}, transparent 60%)`;
      orb.style.width = `${Math.random() * 120 + 60}px`;
      orb.style.height = orb.style.width;
      orb.style.left = `${Math.random() * 100}%`;
      orb.style.top = `${Math.random() * 100}%`;
      orb.style.filter = 'blur(15px)';
      orb.style.opacity = '0.4';
      backgroundRef.current?.appendChild(orb);
      gradientOrbsRef.current.push(orb);

      // Animate orb floating
      gsap.to(orb, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        duration: Math.random() * 25 + 20,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 8
      });
    }

    // Create geometric shapes
    for (let i = 0; i < 6; i++) {
      const shape = document.createElement('div');
      shape.className = 'absolute';
      shape.style.width = `${Math.random() * 80 + 40}px`;
      shape.style.height = shape.style.width;
      shape.style.left = `${Math.random() * 100}%`;
      shape.style.top = `${Math.random() * 100}%`;
      shape.style.border = `2px solid #ff5404/${0.1}`;
      shape.style.borderRadius = Math.random() > 0.5 ? '50%' : '8px';
      shape.style.opacity = '0.15';
      shape.style.filter = 'blur(1px)';
      backgroundRef.current?.appendChild(shape);

      // Animate shape rotation and movement
      gsap.to(shape, {
        rotation: 360,
        x: Math.random() * 100 - 50,
        y: Math.random() * 100 - 50,
        duration: Math.random() * 30 + 20,
        ease: "none",
        repeat: -1,
        delay: Math.random() * 10
      });
    }

    // Create dynamic grid lines
    for (let i = 0; i < 15; i++) {
      const isHorizontal = Math.random() > 0.5;
      const gridLine = document.createElement('div');
      gridLine.className = 'absolute';
      gridLine.style.background = `linear-gradient(${isHorizontal ? 90 : 0}deg, transparent, #071925/${0.05}, transparent)`;
      gridLine.style.width = isHorizontal ? '100%' : '1px';
      gridLine.style.height = isHorizontal ? '1px' : '100%';
      gridLine.style.left = isHorizontal ? '0' : `${Math.random() * 100}%`;
      gridLine.style.top = isHorizontal ? `${Math.random() * 100}%` : '0';
      gridLine.style.opacity = '0.1';
      backgroundRef.current?.appendChild(gridLine);

      // Animate grid line pulse
      gsap.to(gridLine, {
        opacity: 0.3,
        duration: Math.random() * 8 + 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 3
      });
    }
  };

  return (
    <section id="welcome" className="relative py-12 bg-[#eddaba] min-h-screen flex items-center overflow-hidden">
      {/* Enhanced Background Container for GSAP Animations */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-30">
          <div 
            className="absolute inset-0 bg-gradient-to-br from-[#ff5404]/10 via-transparent to-[#ff8c42]/10"
            style={{
              animation: 'gradientShift 8s ease-in-out infinite'
            }}
          ></div>
        </div>

        {/* Static background pattern with subtle animation */}
        <div 
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(255, 84, 4, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(255, 140, 66, 0.1) 0%, transparent 50%),
              linear-gradient(45deg, transparent 48%, rgba(7, 25, 37, 0.03) 50%, transparent 52%)
            `,
            backgroundSize: '400px 400px, 400px 400px, 40px 40px',
            animation: 'patternFloat 20s ease-in-out infinite'
          }}
        ></div>

        {/* Dynamic noise texture */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px'
          }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10" style={{ fontFamily: 'fontWlid, sans-serif' }}>
        <div className="max-w-4xl mx-auto">
          
          {/* Logo Section with GSAP Animation */}
          <div className="m-0 p-0 -top-40">
            <div 
              ref={logoRef}
              className="w-70 h-70 pt-0  sm:w-[300px] sm:h-[300px] lg:w-[400px] lg:h-[400px] mx-auto -my-25 -mb-20 -top-40 hover:animate-pulse"
            >
              <img 
                src="src/assets/img/logo3.png" 
                alt="Logo" 
                className="w-full h-full object-contain block"
                style={{ 
                  animation: 'gentle-rotate 4s ease-in-out infinite',
                  filter: 'drop-shadow(0 10px 20px rgba(255, 84, 4, 0.2))'
                }}
              />
            </div>
          </div>
          
          {/* Main Heading with Blur Animation */}
          <h1 
            ref={headingRef}
            className="responsive-heading font-bold mb-6 text-[#071925] drop-shadow-lg pb-3"
          >
            Welcome In My <span className="text-[#ff5404] px-2 rounded-lg animate-color-shift bg-gradient-to-r from-[#ff5404] to-[#ff8c42] bg-clip-text text-transparent">Portfolio</span>
          </h1>
          
          {/* Subtitle with Blur Animation */}
          <p 
            ref={subtitleRef}
            className="text-lg sm:text-xl md:text-2xl text-[#071925] mb-8 sm:mb-10 leading-relaxed font-medium px-4 max-w-3xl mx-auto" 
            style={{ fontFamily: 'fontspace, sans-serif' }}
          >
            Ready to transform your ideas into epic videos? Let's create something amazing together
          </p>

          {/* Buttons Section with Blur Animation */}
          <div 
            ref={buttonsRef}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center px-4"
          >
            {/* View My Work Button - Enhanced with Wave Ripple */}
            <button 
              className="group relative px-12 py-6 bg-gradient-to-br from-[#ff5404] to-[#ff8c42] rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#ff5404]/30 w-full sm:w-auto max-w-xs sm:max-w-none overflow-hidden"
              onClick={handleViewWorkClick}
            >
              {/* Wave Ripple Effect */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
              
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff8c42] to-[#ff5404] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <span 
                className="relative text-white font-bold text-lg flex items-center justify-center gap-3 z-20 group-hover:gap-4 transition-all duration-300"
                style={{ fontFamily: 'fontWlid, sans-serif' }}
              >
                <svg className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                View My Work
              </span>
            </button>

            {/* Contact Button - Enhanced with Pulse Effect */}
            <button 
              className="group relative px-12 py-6 bg-gradient-to-br from-[#071925] to-[#0d2e42] rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#071925]/30 w-full sm:w-auto max-w-xs sm:max-w-none overflow-hidden border border-[#0d2e42] hover:border-[#ff5404]/30"
              onClick={handleContactClick}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0d2e42] to-[#071925] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Wave Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff5404]/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {/* Glow border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#ff5404] to-transparent rounded-2xl blur-sm opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10"></div>
              
              <span 
                className="relative text-white font-bold text-lg flex items-center justify-center gap-3 z-20 group-hover:text-[#ff8c42] transition-all duration-300"
                style={{ fontFamily: 'fontWlid, sans-serif' }}
              >
                <svg className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                Contact Me
              </span>
            </button>
          </div>
          
          {/* Stats Section with Staggered Animation */}
          <section 
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 py-10 sm:py-12 md:py-16 px-4"
            style={{ fontFamily: '"fontspace", sans-serif' }}
          >
            {statsData.map((stat, index) => (
              <div 
                key={index} 
                className="flex-1 min-w-[150px] max-w-[200px] animate-stagger-fade-in"
                style={{ animationDelay: `${index * 200 + 800}ms` }}
              >
                <InfoNum 
                  nbr={stat.nbr} 
                  description={stat.description} 
                  index={index}
                />
              </div>
            ))}
          </section>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes gentle-rotate {
          0%, 100% { 
            transform: rotate(0deg) scale(1); 
          }
          50% { 
            transform: rotate(1deg) scale(1.02); 
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes color-shift {
          0%, 100% { 
            color: #ff5404;
            text-shadow: 0 0 10px rgba(255, 84, 4, 0.3);
          }
          50% { 
            color: #ff8c42;
            text-shadow: 0 0 15px rgba(255, 140, 66, 0.5);
          }
        }
        
        @keyframes stagger-fade-in {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes gradientShift {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1) rotate(180deg);
            opacity: 0.4;
          }
        }

        @keyframes patternFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-10px, 10px) scale(1.02);
          }
          66% {
            transform: translate(10px, -5px) scale(0.98);
          }
        }
        
        /* Animation Classes */
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
          opacity: 0;
        }
        
        .animate-gentle-rotate {
          animation: gentle-rotate 4s ease-in-out infinite;
        }
        
        .animate-color-shift {
          animation: color-shift 2s ease-in-out infinite;
        }
        
        .animate-stagger-fade-in {
          animation: stagger-fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .delay-300 {
          animation-delay: 300ms !important;
        }
        
        .delay-500 {
          animation-delay: 500ms !important;
        }
        
        /* Hover effects */
        .hover-animate-pulse:hover {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </section>
  );
};

export default Welcome;