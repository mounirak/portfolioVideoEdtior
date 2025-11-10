import React, { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import YouTubeIcon from '@mui/icons-material/YouTube';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const videoRefs = useRef([]);
  const statsRefs = useRef([]);
  const titleRefs = useRef([]);
  const sectionRef = useRef(null);

  const videos = [
    {
      id: 1,
      channelName: "LOCKDOWNLIFE",
      views: 5900000,
      youtubeEmbed: "https://www.youtube.com/embed/S4fe-YEqAf4",
      subscribers: 2290000,
      channelLogo: "/src/assets/img/logocChanl/lock.jpg"
    },
    {
      id: 2,
      channelName: "Teets", 
      views: 356760,
      youtubeEmbed: "https://www.youtube.com/embed/ez5j1m0OdSM",
      subscribers: 223000,
      channelLogo: "/src/assets/img/logocChanl/teets.jpg"
    },
    {
      id: 3,
      channelName: "CJ VR",
      views: 204087,
      youtubeEmbed: "https://www.youtube.com/embed/-VY1dA-hIoU",
      subscribers: 787000,
      channelLogo: "/src/assets/img/logocChanl/cj.jpg"
    },
    {
      id: 4,
      channelName: "Tyler Blanchard",
      views: 3734649,
      youtubeEmbed: "https://www.youtube.com/watch?v=zV3rEIfx7ng",
      subscribers: 3770000,
      channelLogo: "/src/assets/img/logocChanl/chn4.jpg"
    }
  ];

  const getEmbedUrl = useCallback((url) => {
    // ... keep your existing URL conversion function
    try {
      if (url.includes('youtube.com/embed/')) {
        return url;
      }
      
      let videoId = '';
      
      if (url.includes('watch?v=')) {
        videoId = url.split('watch?v=')[1]?.split('&')[0];
      }
      else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1]?.split('?')[0];
      }
      else if (url.includes('embed/')) {
        videoId = url.split('embed/')[1]?.split('?')[0];
      }
      
      videoId = videoId?.split('&')[0]?.split('?')[0];
      
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=0`;
      }
      
      return url;
    } catch (error) {
      console.error('Error processing YouTube URL:', error);
      return url;
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      videoRefs.current.forEach((el, index) => {
        if (el) {
          gsap.fromTo(el,
            {
              opacity: 0,
              y: 50,
              scale: 0.95
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
                markers: false
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const formatNumber = useCallback((num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }, []);

  const StatCounter = React.memo(({ number, label, icon, delay = 0 }) => {
    const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.1,
      rootMargin: '50px'
    });

    return (
      <div 
        ref={ref} 
        className="text-center p-4 rounded-2xl bg-white/30 backdrop-blur-lg border border-white/40 transition-all duration-300 transform hover:scale-105 group cursor-pointer"
      >
        <div className="flex items-center justify-center mb-2">
          <div className="text-2xl text-[#ff5404] stat-icon">
            {icon}
          </div>
        </div>
        <div className="text-2xl font-bold text-[#071925] mb-1 font-mono">
          {inView ? (
            <CountUp
              end={number}
              duration={2}
              delay={delay}
              separator=","
              formattingFn={formatNumber}
            />
          ) : (
            '0'
          )}
        </div>
        <div className="text-[#071925] text-sm font-medium">
          {label}
        </div>
      </div>
    );
  });

  return (
    <div ref={sectionRef} className="min-h-screen bg-[#eddaba] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Mobile Header */}
        <div className="lg:hidden text-center py-8">
          <h2 className="text-3xl font-bold text-[#071925] mb-4"
          style={{ fontFamily: 'fontWlid, sans-serif' }}>
            Featured Videos
          </h2>
          <p className="text-[#071925]/80 text-lg">
            Amazing content from our creators
          </p>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block text-center py-20">
          <h2 className="text-6xl font-bold text-[#071925] mb-6"
          style={{ fontFamily: 'fontWlid, sans-serif' }}>
            Featured <span className="text-[#ff5404]">Videos</span>
          </h2>
        </div>

        {/* MOBILE LAYOUT - Completely Different */}
        <div className="lg:hidden space-y-8 py-8">
          {videos.map((video, index) => (
            <div
              key={video.id}
              ref={el => videoRefs.current[index] = el}
              className="bg-white/20 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-lg"
            >
              {/* Channel Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 text-8xl rounded-full flex items-center justify-center">
                  <img src={video.channelLogo} alt="YouTube" className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#071925]">
                    {video.channelName}
                  </h3>
                  <p className="text-[#071925]/70 text-sm">YouTube Channel</p>
                </div>
              </div>

              {/* Video Player - Full Width */}
              <div className="mb-6 rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src={getEmbedUrl(video.youtubeEmbed)}
                  title={`YouTube video - ${video.channelName}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-56"
                  loading="lazy"
                />
              </div>

              {/* Stats - Horizontal Layout */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/30 rounded-2xl p-4 text-center">
                  <VisibilityIcon className="text-[#ff5404] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-[#071925]">
                    {formatNumber(video.views)}
                  </div>
                  <div className="text-sm text-[#071925]/70">Views</div>
                </div>
                <div className="bg-white/30 rounded-2xl p-4 text-center">
                  <PersonAddIcon className="text-[#ff5404] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-[#071925]">
                    {formatNumber(video.subscribers)}
                  </div>
                  <div className="text-sm text-[#071925]/70">Subscribers</div>
                </div>
              </div>

             
            </div>
          ))}
        </div>

        {/* DESKTOP LAYOUT - Your Original Design */}
        <div className="hidden lg:block space-y-32 py-20">
          {videos.map((video, index) => (
            <div
              key={video.id}
              ref={el => videoRefs.current[index] = el}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-16 will-change-transform`}
            >
              {/* Video Player */}
              <div className="w-full lg:w-7/12 xl:w-8/12">
                <div className="relative group">
                  <div className="video-container relative rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 border-2 border-white/30 bg-white/10 backdrop-blur-sm will-change-transform">
                    <iframe
                      src={getEmbedUrl(video.youtubeEmbed)}
                      title={`YouTube video - ${video.channelName}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-96 xl:h-[450px] transition-transform duration-300 will-change-transform"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Video Info */}
              <div className="w-full lg:w-5/12 xl:w-4/12">
                <div className="space-y-8">
                  {/* Channel Info */}
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                      <YouTubeIcon className="w-4 h-4 text-[#071925]" />
                      <span className="text-sm font-medium text-[#071925]">YouTube</span>
                    </div>
                    <h3 className="text-5xl font-bold text-[#071925] leading-tight drop-shadow-sm"
                      style={{ fontFamily: 'fontspace, sans-serif' }}
                    >
                      {video.channelName}
                    </h3>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <StatCounter
                        number={video.views}
                        label="Views"
                        icon={<VisibilityIcon fontSize="inherit" />}
                        delay={0.1}
                      />
                    </div>
                    <div>
                      <StatCounter
                        number={video.subscribers}
                        label="Subscribers"
                        icon={<PersonAddIcon fontSize="inherit" />}
                        delay={0.2}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        html, body {
          margin: 0;
          padding: 0;
          font-family: 'Space Grotesk', sans-serif;
          background: #eddaba;
        }
        
        /* Mobile-specific animations */
        @media (max-width: 1023px) {
          .mobile-card {
            transition: transform 0.3s ease;
          }
          .mobile-card:active {
            transform: scale(0.98);
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;