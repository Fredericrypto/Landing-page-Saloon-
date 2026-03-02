
import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Instagram, Flower2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-10 px-6 text-white overflow-hidden relative">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        <div className="space-y-6">
          <Link href="#" className="flex items-center gap-2 group">
            <Flower2 className="w-8 h-8 text-white" />
            <span className="font-headline text-3xl tracking-wide">Essência Floral</span>
          </Link>
          <p className="font-body text-white/80 leading-relaxed max-w-sm">
            Especialistas em realçar a beleza única de cada mulher com sofisticação e carinho, no coração de Blumenau.
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-headline text-2xl font-bold">Onde Estamos</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-accent shrink-0" />
              <p className="font-body text-white/80">
                Rua das Flores, 123 - Centro <br />
                Blumenau - SC, 89010-000
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-accent shrink-0" />
              <p className="font-body text-white/80">(47) 99999-9999</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-headline text-2xl font-bold">Horário de Atendimento</h3>
          <div className="space-y-2 font-body text-white/80">
            <p className="flex justify-between"><span>Segunda - Sexta:</span> <span>09:00 - 19:00</span></p>
            <p className="flex justify-between border-t border-white/10 pt-2"><span>Sábado:</span> <span>09:00 - 16:00</span></p>
            <p className="flex justify-between border-t border-white/10 pt-2"><span>Domingo:</span> <span>Fechado</span></p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center font-body text-white/60">
        <p>&copy; {new Date().getFullYear()} Essência Floral Salon. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
