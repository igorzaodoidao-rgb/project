import { Calendar, Heart, Sparkles, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const moments = [
  {
    title: '2 de Junho de 2022',
    subtitle: 'Seu Aniversário - Nosso Segundo Beijo',
    description: 'Naquele dia especial, quando você fez um ano a mais, eu tive o privilégio de te beijar novamente. Mas desta vez foi diferente. Senti toda minha alma entregue naquele beijo. Prometi para você e para mim que todo beijo nosso seria um juramento de amor infinito. Você é o meu aniversário, meu presente, minha vida.',
    icon: Heart,
    date: '02/06/2022',
  },
    {
    title: '12 de Junho de 2021',
    subtitle: '19:00 - O Começo',
    description: 'Naquele exato momento, quando nossos olhos se encontraram, senti que o universo inteiro parou de girar. Você não era apenas linda, amor. você era meu destino. Cada batida do meu coração mudou de ritmo naquela noite. Eu soube, com toda certeza, que você seria minha para sempre.',
    icon: Star,
    date: '12/06/2021',
  },
  {
    title: 'Cada Dia Com Você',
    subtitle: 'Nossa História Contínua',
    description: 'Cada manhã ao acordar ao seu lado é um novo motivo para agradecer. Cada risada sua toca minha alma, cada conversa nos deixa mais perto, cada silêncio confortável nos aproxima mais da eternidade. Você transformou meus dias comuns em momentos extraordinários. Com você, mesmo os dias difíceis se tornam suportáveis simplesmente porque você está lá.',
    icon: Sparkles,
    date: 'Todos os dias',
  },
  {
    title: 'Nosso Futuro Infinito',
    subtitle: 'Meu Sonho Mais Bonito',
    description: 'Vejo você como a mãe dos meus filhos, como minha companheira pela eternidade. Quero envelhecer ao seu lado, quero criar vidas lindas com você, quero que cada filho nosso herde seu coração generoso e seu sorriso celestial. O futuro é nosso, e eu vou lutar cada dia para torná-lo tão bonito quanto seu amor.',
    icon: Calendar,
    date: 'Para Sempre',
  },
];

export default function Timeline() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = moments.map((_, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleItems((prev) => [...new Set([...prev, index])]);
            }
          });
        },
        { threshold: 0.3 }
      );

      if (refs.current[index]) {
        observer.observe(refs.current[index]!);
      }

      return observer;
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-transparent via-rose-50/30 to-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 mb-6">
            Nossa Eterna História
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto mb-6 rounded-full" />
          <p className="text-center text-rose-600 text-lg font-light max-w-2xl mx-auto">
            Momentos que moldaram nosso destino e nos tornaram um
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-rose-400 via-pink-400 to-rose-300 hidden md:block" />

          {moments.map((moment, index) => {
            const Icon = moment.icon;
            const isVisible = visibleItems.includes(index);
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                ref={(el) => (refs.current[index] = el)}
                className={`relative mb-16 md:mb-24 transition-all duration-1000 ${
                  isVisible
                    ? 'opacity-100 translate-x-0'
                    : `opacity-0 ${isLeft ? '-translate-x-20' : 'translate-x-20'}`
                }`}
              >
                <div
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                    isLeft ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="flex-1 w-full">
                    <div className="bg-gradient-to-br from-white/95 to-rose-50/80 backdrop-blur-lg rounded-3xl p-8 md:p-10 shadow-2xl hover:shadow-3xl transition-all duration-400 border-2 border-rose-200/60 hover:border-rose-400 group">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="p-4 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-rose-500 uppercase tracking-widest mb-1">
                            {moment.date}
                          </p>
                          <h3 className="text-3xl font-black text-rose-700 leading-tight mb-1">
                            {moment.title}
                          </h3>
                          <p className="text-rose-500 font-semibold text-lg">
                            {moment.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="text-rose-700 leading-relaxed text-lg font-light italic">
                        {moment.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block relative">
                    <div className="w-6 h-6 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full border-4 border-white shadow-lg animate-pulse" />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
