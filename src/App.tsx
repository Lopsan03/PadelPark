import { useState, useEffect } from 'react';
import { 
  Calendar, 
  Users, 
  Trophy, 
  GraduationCap, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  Menu, 
  X,
  Check,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import paddleBackground from '../images/paddleBackground.avif';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Paquetes', href: '#paquetes' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-padel-black/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-padel-green rounded-lg flex items-center justify-center font-display font-bold text-padel-black text-xl">P</div>
          <span className="font-display font-bold text-2xl tracking-tight">Padel Park</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-padel-green transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="tel:+528183094206" className="flex items-center gap-2 text-sm font-medium hover:text-padel-green transition-colors">
            <Phone size={16} className="text-padel-green" />
            81 8309 4206
          </a>
          <a href="#reservar" className="bg-padel-green hover:bg-padel-green-dark text-padel-black px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 active:scale-95">
            Reservar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-padel-black border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href="#reservar" className="bg-padel-green text-padel-black text-center py-3 rounded-xl font-bold mt-2">
              Reservar cancha
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={paddleBackground}
          alt="Someone playing Padel" 
          className="w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-padel-black/70 via-padel-black/35 to-padel-black/80"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-padel-green/10 border border-padel-green/20 text-padel-green text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-padel-green animate-pulse"></span>
            Nuevo León, México
          </div>
          
          <h1 className="font-display text-5xl md:text-8xl font-extrabold leading-[1.1] mb-6 tracking-tight">
            El mejor club de <span className="text-padel-green">Pádel</span> en Nuevo León
          </h1>
          
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Reserva de canchas • Clases particulares • Academia infantil/juvenil • Torneos
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#reservar" className="group w-full sm:w-auto bg-padel-green hover:bg-padel-green-dark text-padel-black px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 green-glow">
              <Calendar size={20} />
              Reservar cancha
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#paquetes" className="w-full sm:w-auto bg-white hover:bg-gray-100 text-padel-black px-8 py-4 rounded-full font-bold text-lg transition-all">
              Ver paquetes
            </a>
          </div>
        </motion.div>

        <div className="mt-12 mb-12">
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-padel-green rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Reserva de Canchas",
      description: "Canchas de primer nivel disponibles para ti. Reserva fácilmente tu horario preferido y disfruta del mejor pádel.",
      icon: <Calendar className="text-padel-green" size={32} />,
    },
    {
      title: "Clases Particulares",
      description: "Mejora tu técnica con nuestros entrenadores certificados. Clases personalizadas para todos los niveles.",
      icon: <GraduationCap className="text-padel-green" size={32} />,
    },
    {
      title: "Academia Infantil / Juvenil",
      description: "Formamos a las futuras estrellas del pádel. Programas diseñados especialmente para niños y jóvenes.",
      icon: <Users className="text-padel-green" size={32} />,
    },
    {
      title: "Torneos",
      description: "Compite y demuestra tu nivel. Organizamos torneos emocionantes para todas las categorías.",
      icon: <Trophy className="text-padel-green" size={32} />,
    },
  ];

  return (
    <section id="servicios" className="py-24 bg-gradient-to-b from-padel-black to-white/1">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-padel-green font-bold uppercase tracking-widest text-sm mb-4">Nuestros Servicios</h2>
          <h3 className="text-4xl md:text-5xl font-display font-extrabold">Todo lo que necesitas para <span className="text-padel-green">jugar pádel</span></h3>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">Ofrecemos una experiencia completa para jugadores de todos los niveles</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="group glass-card p-8 rounded-3xl transition-all duration-300 hover:border-padel-green hover:bg-padel-green/5 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] cursor-pointer"
            >
              <div className="w-16 h-16 bg-padel-green/10 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:scale-110 group-hover:bg-padel-green/20">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 transition-colors group-hover:text-padel-green">{service.title}</h4>
              <p className="text-white/60 leading-relaxed text-sm transition-colors group-hover:text-white">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const packages = [
    {
      name: "RED",
      price: "1,200",
      credits: "6 créditos",
      perGame: "$200 por juego",
      color: "border-red-500/40 hover:border-red-500 bg-red-500/5",
      btnColor: "bg-red-500 hover:bg-red-600 text-white",
      textColor: "text-red-500",
      glow: "hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]"
    },
    {
      name: "WHITE",
      price: "2,000",
      credits: "12 créditos",
      perGame: "$167 por juego",
      color: "border-white/40 hover:border-white bg-white/5",
      btnColor: "bg-white text-padel-black hover:bg-gray-200",
      textColor: "text-white",
      glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
    },
    {
      name: "GREEN",
      price: "3,000",
      credits: "20 créditos",
      perGame: "$150 por juego",
      popular: true,
      color: "border-padel-green/40 hover:border-padel-green bg-padel-green/5",
      btnColor: "bg-padel-green hover:bg-padel-green-dark text-padel-black",
      textColor: "text-padel-green",
      glow: "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]"
    },
  ];

  return (
    <section id="paquetes" className="py-24 bg-gradient-to-b from-white/1 to-padel-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-padel-green/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-padel-green/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-padel-green font-bold uppercase tracking-widest text-sm mb-4">Paquetes</h2>
          <h3 className="text-4xl md:text-5xl font-display font-extrabold">Elige tu <span className="text-padel-green">paquete ideal</span></h3>
          <p className="text-white/60 mt-4">Compra créditos y ahorra en cada juego</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-10 rounded-[2.5rem] border-2 transition-all duration-500 flex flex-col ${pkg.color} ${pkg.glow} ${pkg.popular ? 'scale-105 z-10' : ''}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-padel-green text-padel-black px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Zap size={12} fill="currentColor" />
                  Más Popular
                </div>
              )}
              <h4 className={`text-center text-xl font-bold mb-6 ${pkg.textColor}`}>{pkg.name}</h4>
              <div className="text-center mb-8">
                <span className="text-5xl font-extrabold">${pkg.price}</span>
                <span className="text-white/40 ml-2 font-medium">MXN</span>
              </div>
              
              <div className="space-y-4 mb-10 flex-grow">
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${pkg.name === 'RED' ? 'bg-red-500/20' : pkg.name === 'WHITE' ? 'bg-white/20' : 'bg-padel-green/20'}`}>
                    <Check size={12} className={pkg.textColor} />
                  </div>
                  <span className="font-medium">{pkg.credits}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${pkg.name === 'RED' ? 'bg-red-500/20' : pkg.name === 'WHITE' ? 'bg-white/20' : 'bg-padel-green/20'}`}>
                    <Check size={12} className={pkg.textColor} />
                  </div>
                  <span className="font-medium">{pkg.perGame}</span>
                </div>
                {pkg.popular && (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-padel-green/20 flex items-center justify-center">
                      <Check size={12} className="text-padel-green" />
                    </div>
                    <span className="font-medium">Mejor precio por juego</span>
                  </div>
                )}
              </div>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all transform active:scale-95 ${pkg.btnColor}`}>
                Comprar Paquete
              </button>
            </motion.div>
          ))}
        </div>

        {/* Refill Option */}
        <div className="max-w-2xl mx-auto">
          <div className="glass-card p-8 rounded-3xl border-padel-green/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-padel-green/10 rounded-2xl flex items-center justify-center">
                <Zap className="text-padel-green" size={24} />
              </div>
              <div>
                <h5 className="text-xl font-bold">Recarga</h5>
                <p className="text-white/60 text-sm">Válido con paquetes Green y White</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="text-2xl font-bold">5 créditos por <span className="text-padel-green">$500 MXN</span></div>
            </div>
          </div>
          <p className="text-center text-white/30 text-xs mt-8">Precios en pesos mexicanos. Aplican restricciones.</p>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contacto" className="py-24 bg-gradient-to-b from-padel-black to-padel-green/2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-padel-green font-bold uppercase tracking-widest text-sm mb-4">Ubicación</h2>
          <h3 className="text-4xl md:text-5xl font-display font-extrabold">Visítanos en <span className="text-padel-green">Padel Park</span></h3>
          <p className="text-white/60 mt-4">Te esperamos para que vivas la mejor experiencia de pádel</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="glass-card p-8 rounded-3xl flex items-start gap-6">
              <div className="w-12 h-12 bg-padel-green/10 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="text-padel-green" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Dirección</h4>
                <p className="text-white/60 leading-relaxed">
                  Av. Richard E. Byrd 5005, Dominio Cumbres, 66036 García, N.L.
                </p>
                <a href="https://maps.app.goo.gl/..." target="_blank" className="text-padel-green text-sm font-bold mt-4 inline-flex items-center gap-1 hover:underline">
                  Cómo llegar <ChevronRight size={14} />
                </a>
              </div>
            </div>

            <div className="glass-card p-8 rounded-3xl flex items-start gap-6">
              <div className="w-12 h-12 bg-padel-green/10 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="text-padel-green" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Teléfono</h4>
                <p className="text-white/60 leading-relaxed">+52 81 8309 4206</p>
                <p className="text-white/40 text-sm mt-1">Llámanos o escríbenos por WhatsApp</p>
              </div>
            </div>

            <div className="glass-card p-8 rounded-3xl flex items-start gap-6">
              <div className="w-12 h-12 bg-padel-green/10 rounded-2xl flex items-center justify-center shrink-0">
                <Calendar className="text-padel-green" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Horario</h4>
                <div className="space-y-1 text-white/60">
                  <p>Lunes - Viernes: 7:00 AM - 11:00 PM</p>
                  <p>Sábado - Domingo: 7:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            <a 
              href="https://wa.me/528183094206" 
              target="_blank" 
              className="w-full bg-padel-green hover:bg-padel-green-dark text-padel-black py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all green-glow"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contáctanos por WhatsApp
            </a>
          </div>

          <div className="h-[500px] rounded-[2.5rem] overflow-hidden border border-white/10 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.444709214713!2d-100.4682333!3d25.7558333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662990000000001%3A0x0!2zMjXCsDQ1JzIxLjAiTiAxMDDCsDI4JzA1LjYiVw!5e0!3m2!1sen!2smx!4v1710000000000!5m2!1sen!2smx" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-padel-green rounded-lg flex items-center justify-center font-bold text-padel-black">P</div>
                <div>
                  <h6 className="font-bold text-sm">Padel Park</h6>
                  <p className="text-white/60 text-xs">García, Nuevo León</p>
                </div>
              </div>
              <a href="https://maps.app.goo.gl/..." target="_blank" className="bg-white text-padel-black px-4 py-2 rounded-lg text-xs font-bold">
                Abrir
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-padel-black to-white/2 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-padel-green rounded-lg flex items-center justify-center font-display font-bold text-padel-black text-xl">P</div>
              <span className="font-display font-bold text-2xl tracking-tight">Padel Park</span>
            </div>
            <p className="text-padel-green font-bold text-sm mb-6 italic">Pasión por el Pádel</p>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              El mejor club de pádel en Nuevo León. Canchas de primer nivel, clases personalizadas y torneos emocionantes para todos los niveles.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/padelpark.mx/" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/padelpark.mx/" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bold mb-6">Enlaces Rápidos</h5>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#inicio" className="hover:text-padel-green transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-padel-green transition-colors">Servicios</a></li>
              <li><a href="#paquetes" className="hover:text-padel-green transition-colors">Paquetes</a></li>
              <li><a href="#contacto" className="hover:text-padel-green transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6">Contacto</h5>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-padel-green shrink-0 mt-1" />
                <span>+52 81 8309 4206</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-padel-green shrink-0 mt-1" />
                <span>Av. Richard E. Byrd 5005, Dominio Cumbres, García, N.L.</span>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6">Newsletter</h5>
            <p className="text-white/50 text-sm mb-4">Recibe noticias sobre torneos y promociones.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm w-full focus:outline-none focus:border-padel-green"
              />
              <button className="bg-padel-green text-padel-black p-2 rounded-xl">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© 2026 Padel Park. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ en Nuevo León</p>
        </div>
      </div>
    </footer>
  );
};

const SectionDivider = () => (
  <div className="w-full flex justify-center py-8 bg-gradient-to-b from-transparent to-white/1">
    <div className="w-1/2 h-px bg-gradient-to-r from-transparent via-padel-green/60 to-transparent"></div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-padel-green selection:text-padel-black">
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <Pricing />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
