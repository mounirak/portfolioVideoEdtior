import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

export default function InfoNum({ nbr, description }) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  // Simple number formatting function
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return { value: num / 1000000, suffix: 'M' };
    } else if (num >= 1000) {
      return { value: num / 1000, suffix: 'K' };
    }
    return { value: num, suffix: '' };
  };

  const formatted = formatNumber(nbr);
  const hasDecimal = formatted.value % 1 !== 0;

  return (
    <div 
      ref={ref}
      className="flex flex-col items-center p-3 sm:p-4 transition-all duration-300 hover:scale-105 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:bg-[#071925]/5"
    >
      <h2 
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071925] mb-2 hover:text-[#ff5404] transition-colors duration-300"
        style={{ fontFamily: 'fontspace, sans-serif' }}
      >
        +
        <CountUp 
          end={inView ? formatted.value : 0} 
          duration={2.5} 
          separator=","
          decimals={hasDecimal ? 1 : 0}
          decimal="."
        />
        {formatted.suffix}
      </h2>
      
      <p 
        className="text-sm sm:text-base md:text-lg text-[#071925] text-center font-medium px-2 hover:text-[#ff5404] transition-colors duration-300"
        style={{ fontFamily: 'fontspace, sans-serif' }}
      >
        {description}
      </p>
    </div>
  );
}