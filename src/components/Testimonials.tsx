
import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Mariana Silva',
    text: 'A experiência no Essência Floral é única! O atendimento é impecável e o resultado do meu cabelo superou todas as expectativas.',
    image: PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageUrl
  },
  {
    name: 'Beatriz Costa',
    text: 'Melhor salão de Blumenau sem dúvidas. Faço minhas unhas aqui há anos e não troco por nada. O ambiente é super relaxante.',
    image: PlaceHolderImages.find(img => img.id === 'testimonial-2')?.imageUrl
  },
  {
    name: 'Carla Mendes',
    text: 'Equipe extremamente profissional e educada. A maquiagem para o meu casamento ficou perfeita e durou a festa inteira!',
    image: PlaceHolderImages.find(img => img.id === 'testimonial-3')?.imageUrl
  }
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 px-6 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-4xl md:text-5xl text-primary">O que dizem nossas clientes</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-md border border-primary/5 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-accent">
                  <Image
                    src={t.image || ''}
                    alt={t.name}
                    fill
                    className="object-cover"
                    data-ai-hint="woman portrait"
                  />
                </div>
                <p className="font-body italic text-muted-foreground leading-relaxed">
                  "{t.text}"
                </p>
                <h4 className="font-headline text-xl text-primary font-bold">{t.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
