import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 0,
      type: 'brand',
      bgColor: "bg-[#FDF5E6]",
    },
    {
      id: 1,
      type: 'product',
      bgColor: "bg-[#FF9EDE]",
      title: "Soluciones de\nembalaje\npersonalizadas\npara tu\nmarca",
      description: "Descubre nuestra amplia gama de envases premium diseñados para destacar en el estante y proteger tus productos.",
      buttonText: "VER CATÁLOGO",
      link: "/bolsas-doypack",
      image: "https://picsum.photos/seed/packaging-premium/800/600",
      badges: [
        { text: "Premium", className: "top-0 right-10 bg-white px-4 py-2 rounded-full font-bold text-xl text-gray-800 shadow-lg transform rotate-12 z-20" },
        { text: "Quality", className: "-top-6 right-0 bg-white px-6 py-3 rounded-full font-bold text-2xl text-pink-500 shadow-lg transform -rotate-6 z-20 border-2 border-pink-500" },
        { text: "Packaging", className: "-bottom-6 right-10 bg-pink-500 px-6 py-3 rounded-full font-bold text-2xl text-white shadow-lg transform rotate-3 z-20" }
      ]
    },
    {
      id: 2,
      type: 'product',
      bgColor: "bg-[#C4EB00]",
      title: "Bolsas\nstand-up pouch\nflexibles y\nresistentes",
      description: "La solución perfecta para alimentos, cosméticos y más. Totalmente personalizables y con barreras de alta protección.",
      buttonText: "CONFIGURAR AHORA",
      link: "/bolsas-doypack",
      image: "https://picsum.photos/seed/packaging-pouch/800/600",
      badges: [
        { text: "Eco", className: "top-0 right-10 bg-white px-4 py-2 rounded-full font-bold text-xl text-green-600 shadow-lg transform rotate-12 z-20" },
        { text: "Flexible", className: "-top-6 right-0 bg-white px-6 py-3 rounded-full font-bold text-2xl text-green-500 shadow-lg transform -rotate-6 z-20 border-2 border-green-500" },
        { text: "Pouch", className: "-bottom-6 right-10 bg-green-600 px-6 py-3 rounded-full font-bold text-2xl text-white shadow-lg transform rotate-3 z-20" }
      ]
    },
    {
      id: 3,
      type: 'product',
      bgColor: "bg-[#7F35F1]",
      title: "Envases de\nvidrio y\nfrascos\nelegantes",
      description: "Dale a tu producto un toque de distinción con nuestros frascos de vidrio. Ideales para cosmética y productos gourmet.",
      buttonText: "SABER MÁS",
      link: "/bolsas-planas",
      image: "https://picsum.photos/seed/packaging-glass/800/600",
      badges: [
        { text: "Glass", className: "top-0 right-10 bg-white px-4 py-2 rounded-full font-bold text-xl text-purple-800 shadow-lg transform rotate-12 z-20" },
        { text: "Premium", className: "-top-6 right-0 bg-white px-6 py-3 rounded-full font-bold text-2xl text-purple-500 shadow-lg transform -rotate-6 z-20 border-2 border-purple-500" },
        { text: "Design", className: "-bottom-6 right-10 bg-purple-800 px-6 py-3 rounded-full font-bold text-2xl text-white shadow-lg transform rotate-3 z-20" }
      ]
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 8000); // Increased time for brand slide
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={`relative overflow-hidden transition-colors duration-500 ${slides[currentSlide].bgColor} h-screen min-h-[600px]`}>
      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-800 hover:text-black hidden md:block z-50 bg-white/30 hover:bg-white/50 p-2 rounded-full transition-colors"
      >
        <ArrowLeft size={32} strokeWidth={1} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800 hover:text-black hidden md:block z-50 bg-white/30 hover:bg-white/50 p-2 rounded-full transition-colors"
      >
        <ArrowRight size={32} strokeWidth={1} />
      </button>

      {slides[currentSlide].type === 'brand' ? (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          {/* Blobs */}
          <div className="absolute top-0 left-0 w-[50%] h-[60%] -translate-x-1/4 -translate-y-1/4 z-0">
  <img src="/forma-azul.png" className="w-full h-full object-contain" />
</div>
          <div className="absolute top-0 right-0 w-[40%] h-[70%] translate-x-1/4 -translate-y-1/4 z-0">
  <img src="/forma-verde.png" className="w-full h-full object-contain" />
</div>
          <div className="absolute bottom-0 left-0 w-[50%] h-[50%] -translate-x-1/4 translate-y-1/4 z-0">
  <img src="/forma-rosa.png" className="w-full h-full object-contain" />
</div>
         <div className="absolute bottom-0 right-0 w-[60%] h-[60%] translate-x-1/4 translate-y-1/4 z-0">
  <img src="/forma-roja.png" className="w-full h-full object-contain" />
</div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="relative">
              <h1 className="text-[14vw] font-black tracking-tighter text-black leading-none select-none uppercase">
                FORPRINI
              </h1>
              {/* Red bag on F */}
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="absolute -top-[7vw] -left-[2vw] w-[12vw] scale-[0.7]">
                <img src="/Copia de Personaje4.png" alt="Mascota Roja" className="w-full h-auto drop-shadow-2xl" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Green tube on O */}
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="absolute top-[9vw] left-[12vw] w-[9vw] scale-[0.8]">
                <img src="/Copia de Personaje8.png" alt="Mascota Verde" className="w-full h-auto drop-shadow-2xl" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Blue jar on R */}
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="absolute -top-[5vw] left-[25vw] w-[11vw] scale-[0.8]">
                <img src="/Copia de Personaje3.png" alt="Mascota Azul" className="w-full h-auto drop-shadow-2xl" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Purple pump on P */}
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="absolute -top-[9vw] left-[41vw] w-[11vw] scale-[0.8]">
                <img src="/Copia de Personaje7.png" alt="Mascota Morada" className="w-full h-auto drop-shadow-2xl" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Pink dropper on last I */}
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }} className="absolute top-[1vw] -right-[9vw] w-[9vw] scale-[0.8]">
                <img src="/Copia de Personaje5.png" alt="Mascota Rosa" className="w-full h-auto drop-shadow-2xl" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 h-full flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 z-10 pl-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight whitespace-pre-line animate-in fade-in slide-in-from-left-8 duration-500" key={`title-${currentSlide}`}>
              {slides[currentSlide].title}
            </h1>
            <p className="text-gray-800 mb-8 max-w-md animate-in fade-in slide-in-from-left-8 duration-500 delay-100" key={`desc-${currentSlide}`}>
              {slides[currentSlide].description}
            </p>
            <Link to={slides[currentSlide].link || "#"} className="bg-[#C4EB00] text-black px-6 py-3 rounded-full font-medium inline-flex items-center gap-2 hover:bg-[#A5C600] transition-colors animate-in fade-in slide-in-from-left-8 duration-500 delay-200" key={`btn-${currentSlide}`}>
              {slides[currentSlide].buttonText} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="md:w-1/2 relative mt-8 md:mt-0 flex justify-center animate-in fade-in slide-in-from-right-8 duration-500" key={`img-${currentSlide}`}>
            <img src={slides[currentSlide].image} alt="Bolsas Packstyle" className="relative z-10 rounded-lg shadow-xl max-h-[400px] object-contain" referrerPolicy="no-referrer" />
            {slides[currentSlide].badges?.map((badge, index) => (
              <div key={index} className={`absolute ${badge.className}`}>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === index ? 'bg-gray-900' : 'bg-gray-900/30 hover:bg-gray-900/50'
            }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
