
import React from 'react';
import { Scissors, Sparkles, User, Heart } from 'lucide-react';

const services = [
  {
    icon: <Scissors className="w-10 h-10 text-accent" />,
    title: 'Cabelo e Coloração',
    description: 'Cortes modernos, mechas personalizadas e tratamentos profundos para fios saudáveis.'
  },
  {
    icon: <Sparkles className="w-10 h-10 text-accent" />,
    title: 'Manicure e Pedicure',
    description: 'Esmaltação de luxo, spa dos pés e alongamento em gel com acabamento impecável.'
  },
  {
    icon: <User className="w-10 h-10 text-accent" />,
    title: 'Maquiagem Profissional',
    description: 'Para noivas, festas e eventos. Realçamos sua beleza natural com produtos premium.'
  },
  {
    icon: <Heart className="w-10 h-10 text-accent" />,
    title: 'Estética Facial',
    description: 'Limpeza de pele, massagens relaxantes e procedimentos que renovam o seu rosto.'
  }
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-4xl md:text-5xl text-primary">Nossos Serviços</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            Oferecemos uma experiência completa de cuidado e bem-estar para você se sentir deslumbrante.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-primary/10 group hover:-translate-y-2"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-headline text-2xl text-primary mb-3">{service.title}</h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
