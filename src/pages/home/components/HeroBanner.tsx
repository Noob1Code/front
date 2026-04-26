export default function HeroBanner() {
  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      <img
        src="https://readdy.ai/api/search-image?query=elegant%20woman%20wearing%20a%20modest%20evangelical%20dress%20in%20soft%20cream%20and%20mustard%20tones%2C%20standing%20in%20a%20bright%20minimalist%20studio%20with%20natural%20light%2C%20professional%20fashion%20photography%2C%20clean%20background%20with%20subtle%20floral%20elements%2C%20sophisticated%20and%20feminine%20aesthetic%2C%20high-end%20boutique%20style&width=1920&height=700&seq=hero-banner-001&orientation=landscape"
        alt="Hero Banner"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30"></div>
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
          Elegância e Fé
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
          Descubra nossa coleção exclusiva de moda evangélica
        </p>
        <button className="bg-[#D4A017] hover:bg-[#B8900F] text-white px-8 py-3 rounded-lg font-semibold text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap">
          Ver Coleção
        </button>
      </div>
    </section>
  );
}