import React, { useState, useEffect } from 'react';

const Clients = () => {
  const clients = [
    { name: "Electric Enzo", logo: "/src/assets/img/logocChanl/electro.jpg", subs: 444000 },
    { name: "Tyler Blanchard", logo: "/src/assets/img/logocChanl/chn4.jpg", subs: 3770000 },
    { name: "LockDownLife", logo: "/src/assets/img/logocChanl/lock.jpg", subs: 2300000 },
    { name: "CJ VR", logo: "/src/assets/img/logocChanl/cj.jpg", subs: 787000 },
    { name: "NicoIsCold", logo: "/src/assets/img/logocChanl/NicoIsCold.jpg", subs: 2370000 },
  ];

  // Function to format subscriber numbers
  const formatSubscribers = (subs) => {
    if (subs >= 1000000) {
      return (subs / 1000000).toFixed(1) + 'M';
    } else if (subs >= 1000) {
      return (subs / 1000).toFixed(1) + 'K';
    }
    return subs;
  };

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="clients" className="py-24 bg-gradient-to-br from-[#eddaba] to-[#f4e5c7] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-[#ff5404]/10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#071925]/10 rounded-full animate-pulse"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-[#ff5404]/5 rounded-full animate-bounce"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#ff5404]/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${10 + i * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg mb-6 animate-pulse">
            <span className="w-2 h-2 bg-[#ff5404] rounded-full animate-ping"></span>
            <span className="text-[#071925] text-sm font-semibold tracking-wider">PARTNERSHIPS</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-[#071925] leading-tight"
              style={{ fontFamily: 'fontWlid, sans-serif' }}>
            Channels <span className="text-[#ff5404] bg-gradient-to-r from-[#ff5404] to-[#ff8c04] bg-clip-text text-transparent">I've Worked With</span>
          </h2>
          
          <p className="text-xl text-[#071925]/70 max-w-2xl mx-auto leading-relaxed">
            Collaborating with top-tier channels to deliver exceptional results and drive meaningful engagement.
          </p>
        </div>
        
        {/* Clients Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {clients.map((client, index) => (
            <div 
              key={index}
              className="group relative bg-white/90 backdrop-blur-md p-6 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl border border-white/60 flex flex-col items-center justify-between min-h-[280px] overflow-hidden"
            >
              {/* Gradient border effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff5404] to-[#ff8c04] rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
              
              {/* Logo Container with fallback */}
              <div className="relative w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#ff5404] to-[#ff8c04] rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 overflow-hidden">
                {client.logo ? (
                  <img 
                    src={client.logo} 
                    alt={`${client.name} logo`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className={`w-full h-full flex items-center justify-center text-white font-bold text-xl ${client.logo ? 'hidden' : 'flex'}`}>
                  {client.name.split(' ').map(word => word[0]).join('')}
                </div>
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
              
              {/* Client Info */}
              <div className="flex-1 flex flex-col justify-center w-full space-y-3">
                <h3 className="text-lg font-bold text-[#071925] leading-tight group-hover:text-[#ff5404] transition-colors duration-300 px-2">
                  {client.name}
                </h3>
                <div className="bg-gradient-to-r from-[#ff5404]/10 to-[#ff8c04]/10 text-[#ff5404] font-semibold text-sm py-2 px-4 rounded-full border border-[#ff5404]/20 group-hover:from-[#ff5404] group-hover:to-[#ff8c04] group-hover:text-white transition-all duration-300 shadow-sm">
                  {formatSubscribers(client.subs)} Subscribers
                </div>
              </div>

              {/* Animated hover indicator */}
              <div className="w-0 h-1 bg-gradient-to-r from-[#ff5404] to-[#ff8c04] rounded-full mt-3 group-hover:w-16 transition-all duration-500"></div>
            </div>
          ))}
        </div>





      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Clients;