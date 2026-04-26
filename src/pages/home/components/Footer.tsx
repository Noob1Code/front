export default function Footer() {
  return (
    <footer className="bg-[#D4A017] text-white mt-16">
      <div className="px-4 py-12 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Sobre Nós</h3>
            <p className="text-white/90 text-sm leading-relaxed">
              Flor de Pequi é uma marca dedicada à moda evangélica feminina, oferecendo peças elegantes e modernas que respeitam seus valores e fé.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-white/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                  Início
                </a>
              </li>
              <li>
                <a href="/catalog" className="text-white/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="/about" className="text-white/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <i className="ri-phone-line w-5 h-5 flex items-center justify-center"></i>
                <span className="text-white/90">(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="ri-mail-line w-5 h-5 flex items-center justify-center"></i>
                <span className="text-white/90">contato@flordepequi.com.br</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="ri-map-pin-line w-5 h-5 flex items-center justify-center"></i>
                <span className="text-white/90">São Paulo, SP</span>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                aria-label="Instagram"
              >
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                aria-label="Facebook"
              >
                <i className="ri-facebook-line text-xl"></i>
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                aria-label="WhatsApp"
              >
                <i className="ri-whatsapp-line text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/80">
          <p>&copy; 2025 Flor de Pequi - Moda Evangélica. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}