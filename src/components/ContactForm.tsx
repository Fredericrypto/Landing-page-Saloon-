
"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  email: z.string().email({ message: 'E-mail inválido.' }),
  phone: z.string().min(10, { message: 'Informe um telefone válido.' }),
  message: z.string().min(10, { message: 'Sua mensagem deve ter pelo menos 10 caracteres.' }),
});

const ContactForm = () => {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  // Nota: Para integrar com EmailJS, você deve configurar o serviço em https://www.emailjs.com/
  // e instalar o pacote: npm install @emailjs/browser
  // Em seguida, use emailjs.sendForm(...) dentro desta função.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato o mais breve possível.",
    });
    form.reset();
  }

  return (
    <section id="contato" className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-primary/10">
          <div className="text-center mb-10 space-y-3">
            <h2 className="font-headline text-4xl text-primary">Fale Conosco</h2>
            <p className="font-body text-muted-foreground">Tire suas dúvidas ou peça um orçamento personalizado.</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary">Nome Completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Maria Silva" {...field} className="focus:border-accent" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary">E-mail</FormLabel>
                      <FormControl>
                        <Input placeholder="maria@exemplo.com" {...field} className="focus:border-accent" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-primary">Telefone/WhatsApp</FormLabel>
                    <FormControl>
                      <Input placeholder="(47) 99999-9999" {...field} className="focus:border-accent" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-primary">Sua Mensagem</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Como podemos ajudar você?"
                        className="min-h-[120px] focus:border-accent"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-6 text-lg rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Enviar Mensagem
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
