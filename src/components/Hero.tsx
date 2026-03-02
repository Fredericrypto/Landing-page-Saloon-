
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage?.imageUrl || ''}
          alt={heroImage?.description || ''}
          fill
          className="object-cover"
          priority
          data-ai-hint="beauty salon"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <h1 className="font-headline text-5xl md:text-7xl text-white drop-shadow-lg leading-tight">
          Transforme seu visual no <br />
          <span className="text-primary-foreground font-bold">melhor salão de Blumenau</span>
        </h1>
        
        <p className="font-body text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
          Sinta-se única, sinta-se poderosa. Especialistas em beleza, realçando a sua essência floral.
        </p>

        <div className="pt-4">
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white text-lg px-10 py-8 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto"
          >
            <a href="https://wa.me/5547999999999" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-6 h-6" />
              Agende Agora
            </a>
          </Button>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-12 text-background fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,103.49,144,117.2,217.41,114.32a321.14,321.14,0,0,0,103.98-57.88Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
