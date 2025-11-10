import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Clients from './Clients';

const ClientReviews = () => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Electric Enzo",
      position: "Content Creator",
      message: "Extremely fast responding, takes edits and implements them",
      rating: 4,
      logo: "/src/assets/img/logocChanl/electro.jpg",
      project: "video youtube"
    },
    {
      id: 2,
      name: "Teets",
      position: "Content Creator",
      message: "Working with Dezitch was amazing. No matter what I requested he was able to provide. I'm looking forward to doing many more videos with him :)",
      rating: 5,
      logo: "/src/assets/img/logocChanl/teets.jpg",
      project: "video youtube"
    },
    {
      id: 3,
      name: "Toro",
      position: "Content Creator",
      message: "Dezitch is an amazing editor but most importantly an amazing person. They focus on making the video with love. Making it super natural and super engaging. Increasing the flow of the video. Not to mention the story telling aspect of editing is crucial for a great video and Dezitch just kills it every time with it.",
      rating: 5,
      logo: "/src/assets/img/logocChanl/toor.jpg",
      project: "video youtube"
    },
    {
      id: 4,
      name: "Roy Hibbert",
      position: "Content Creator",
      message: "I was particularly impressed by his ability to fulfill the tasks I assigned, meeting my expectations flawlessly. Additionally, his forward-thinking approach revealed a keen eye for long-term prospects, offering valuable solutions and suggestions. His dedication has exceeded expectations, significantly contributing to the growth of my channel.",
      rating: 5,
      logo: "/src/assets/img/logocChanl/roy.jpg",
      project: "video youtube"
    },
    {
      id: 5,
      name: "CallmeAsad",
      position: "Content Creator",
      message: "I love how Dezitch Does his work his communication skills are amazing every video he edited for me are 10/10 and I will definitely keep working with him",
      rating: 5,
      logo: "/src/assets/img/logocChanl/nage.jpg",
      project: "video youtube"
    },
  ]);

  const [expandedReviews, setExpandedReviews] = useState({});
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Toggle read more/less
  const toggleReadMore = (reviewId) => {
    setExpandedReviews(prev => ({
      ...prev,
      [reviewId]: !prev[reviewId]
    }));
  };

  // Simple star rating
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-sm sm:text-lg ${
          index < rating 
            ? 'text-[#ff5404]' 
            : 'text-[#071925]/20'
        }`}
      >
        ★
      </span>
    ));
  };

  // Smooth infinite scroll animation
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const totalWidth = container.scrollWidth / 2;
    let position = 0;
    const speed = 1.5;

    const animate = () => {
      if (!isPaused) {
        position -= speed;
        
        if (Math.abs(position) >= totalWidth) {
          position = 0;
        }
        
        gsap.set(container, { x: position });
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  // Fallback for logo if image fails to load
  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <div className="min-h-screen bg-[#eddaba] py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-48 h-48 sm:w-72 sm:h-72 bg-[#ff5404]/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#071925]/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      {/* Responsive header */}
      <div className="text-center mb-12 sm:mb-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#071925]/5 mb-4 sm:mb-6">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#ff5404] rounded-full"></span>
          <span className="text-[#071925] text-xs sm:text-sm font-medium">TESTIMONIALS</span>
        </div>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#071925] mb-4 sm:mb-6 px-2" 
        style={{ fontFamily: 'fontWlid, sans-serif' }}>
          Client <span className="text-[#ff5404]">Reviews</span>
        </h2>
      </div>

      {/* Smooth scrolling container */}
      <div 
        className="relative overflow-hidden py-8 sm:py-12 w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div 
          ref={containerRef}
          className="flex gap-4 sm:gap-6 lg:gap-8"
        >
          {[...reviews, ...reviews].map((review, index) => (
            <div
              key={`${review.id}-${index}`}
              className="flex-shrink-0 w-[85vw] sm:w-[400px] md:w-[450px] bg-white/95 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50 mx-2"
            >
              {/* Quote icon */}
              <div className="text-[#ff5404] text-2xl sm:text-3xl mb-1 sm:mb-2 opacity-80">"</div>
              
              {/* Rating */}
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap">
                <div className="flex items-center gap-1">
                  {renderStars(review.rating)}
                </div>
                <span className="text-[#071925] text-xs sm:text-sm font-semibold bg-[#ff5404]/10 px-2 sm:px-3 py-1 rounded-full whitespace-nowrap">
                  {review.rating}.0 Rating
                </span>
              </div>
              
              {/* Message with completely transparent buttons */}
              <div className="mb-4 sm:mb-6">
                <p className="text-[#071925] text-sm sm:text-[15px] leading-6 sm:leading-7 font-light">
                  {expandedReviews[review.id] 
                    ? review.message 
                    : review.message.length > 100 
                      ? `${review.message.slice(0, 100)}` 
                      : review.message
                  }
                  {review.message.length > 100 && !expandedReviews[review.id] && (
                    <button
                      onClick={() => toggleReadMore(review.id)}
                      className="text-[#ff5404] ml-1 bg-transparent border-none outline-none p-0 text-sm font-medium hover:underline focus:outline-none focus:ring-0 focus:bg-transparent active:bg-transparent hover:bg-transparent focus:text-[#ff5404] active:text-[#ff5404] transition-none"
                      style={{ backgroundColor: 'transparent', background: 'transparent' }}
                    >
                      ...more
                    </button>
                  )}
                  {expandedReviews[review.id] && (
                    <button
                      onClick={() => toggleReadMore(review.id)}
                      className="text-[#ff5404] ml-1 bg-transparent border-none outline-none p-0 text-sm font-medium hover:underline focus:outline-none focus:ring-0 focus:bg-transparent active:bg-transparent hover:bg-transparent focus:text-[#ff5404] active:text-[#ff5404] transition-none"
                      style={{ backgroundColor: 'transparent', background: 'transparent' }}
                    >
                      ...less
                    </button>
                  )}
                </p>
              </div>

              {/* Project badge */}
              <div className="inline-block bg-[#ff5404]/10 text-[#ff5404] text-xs font-semibold px-2 sm:px-3 py-1 rounded-full mb-4 sm:mb-6">
                {review.project}
              </div>

              {/* Client Info with Logo */}
              <div className="flex items-center gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-[#071925]/10">
                {/* Logo Container */}
                <div className="relative flex-shrink-0">
                  {/* Logo Image */}
                  {review.logo && (
                    <img 
                      src={review.logo} 
                      alt={`${review.name} logo`}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-white shadow-lg"
                      onError={handleImageError}
                    />
                  )}
                  {/* Fallback Initial */}
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#ff5404] to-[#ff8c04] flex items-center justify-center text-white font-bold text-sm sm:text-base shadow-lg ${review.logo ? 'hidden' : 'flex'}`}>
                    {review.name.charAt(0)}
                  </div>
                </div>
                
                {/* Client Details */}
                <div className="flex-1 min-w-0">
                  <div className="text-[#071925] font-bold text-base sm:text-lg truncate">{review.name}</div>
                  <div className="text-[#071925]/70 text-xs sm:text-sm truncate">{review.position}</div>
                </div>
                
                {/* Closing Quote */}
                <div className="text-[#ff5404] text-xl sm:text-2xl opacity-60 flex-shrink-0">"</div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-20 md:w-32 bg-gradient-to-r from-[#eddaba] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-20 md:w-32 bg-gradient-to-l from-[#eddaba] to-transparent z-20 pointer-events-none"></div>
      </div>

      {/* Simple instruction */}
      <div className="text-center mt-8 px-4">
        <p className="text-[#071925]/60 text-sm">Hover to pause • Continuous scroll</p>
      </div>
      
      <Clients />
    </div>
  );
};

export default ClientReviews;