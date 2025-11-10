import React, { useState, useEffect } from 'react';
import './App.css';
import Welcome from './components/Welcome';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import ClientReviews from './components/ClientReviews';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useRef } from 'react';

const theme = createTheme({
  typography: {
    fontFamily: [
      'fontWlid',
      'Poppins',
      'fontspace',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif'
    ].join(','),
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollBehavior: 'smooth',
        },
      },
    },
  },
});

function App() {
  const portfolioRef = useRef(null); 
  const contactRef = useRef(null);
  const welcomeRef = useRef(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Function to scroll to contact section
  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Function to scroll to portfolio section
  const scrollToPortfolio = () => {
    portfolioRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Function to scroll to welcome section
  const scrollToWelcome = () => {
    welcomeRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Check scroll position to show/hide back to top button
  useEffect(() => {
    const handleScroll = () => {
      const welcomeSection = document.getElementById('welcome');
      if (welcomeSection) {
        const welcomeBottom = welcomeSection.offsetTop + welcomeSection.offsetHeight;
        const currentScroll = window.scrollY + window.innerHeight;
        
        // Show button when user has scrolled past the welcome section
        setShowBackToTop(window.scrollY > welcomeBottom - 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <div className="size-dvw bg-gray-900 text-white relative">
        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToWelcome}
            className="fixed bottom-8 right-8 z-50 bg-gradient-to-br from-[#ff5404] to-[#ff8c42] text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group animate-bounce"
            style={{
              animation: 'bounce 2s infinite',
            }}
          >
            <svg 
              className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
            <span className="sr-only">Back to Top</span>
            
            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-[#071925] text-white text-sm py-1 px-3 rounded-lg whitespace-nowrap">
              Back to Welcome
            </div>
          </button>
        )}

        <div ref={welcomeRef}>
          <Welcome
            scrollToSection={scrollToContact}
            scrollToHeroSection={scrollToPortfolio}
          />
        </div>
        <div ref={portfolioRef}>
          <Portfolio />
        </div>
        <ClientReviews />
        <div ref={contactRef}>
          <Footer />
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        
        .hover\\:shadow-3xl:hover {
          box-shadow: 0 25px 50px -12px rgba(255, 84, 4, 0.4);
        }
      `}</style>
    </ThemeProvider>
  );
}

export default App;