import { Heart, Sparkles, Star, Moon, Flame } from 'lucide-react';

const promises = [
  {
    icon: Heart,
    text: 'Te amar incondicionalmente, todos os dias, em todas as formas e circunstâncias',
  },
  {
    icon: Star,
    text: 'Fazer você sorrir mesmo nos dias mais difíceis e nunca deixar você sozinha',
  },
  {
    icon: Sparkles,
    text: 'Crescer ao seu lado e construir nossos sonhos juntos, dia após dia',
  },
  {
    icon: Moon,
    text: 'Ser seu melhor amigo, seu confidente, seu escudo e seu amor eternamente',
  },
  {
    icon: Flame,
    text: 'Consertar tudo que precisar consertar para nossa história ser eterna e linda',
  },
  {
    icon: Heart,
    text: 'Te escolher em cada vida, em cada tempo, em cada universo paralelo',
  },
];

export default function Promise() {
  return (
    <section className="relative py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 mb-6">
            Minhas Promessas Para Você
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto mb-6 rounded-full" />
          <p className="text-rose-600 text-lg font-light">
            Compromissos sagrados que faço com todo meu ser
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {promises.map((promise, index) => {
            const Icon = promise.icon;
            return (
              <div
                key={index}
                className="group flex items-start gap-5 p-8 bg-gradient-to-br from-white/80 to-rose-50/60 backdrop-blur-sm rounded-3xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-rose-200/50 hover:border-rose-400"
              >
                <div className="p-4 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full shadow-lg group-hover:animate-pulse flex-shrink-0">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-rose-700 text-lg flex-1 leading-relaxed font-light">
                  {promise.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="relative bg-gradient-to-br from-rose-500 via-pink-500 to-red-500 rounded-3xl p-1 shadow-3xl">
          <div className="bg-gradient-to-br from-white/98 to-rose-50/90 backdrop-blur-lg rounded-3xl p-12 md:p-16">
            <div className="text-center max-w-4xl mx-auto">
              <div className="mb-8">
                <Heart className="w-16 h-16 text-rose-500 fill-rose-500 mx-auto animate-heartbeat" />
              </div>

              <h3 className="text-4xl md:text-5xl font-black text-rose-700 mb-6 leading-tight">
                Kauanny, meu amor,
              </h3>

              <p className="text-xl md:text-2xl text-rose-700 font-light leading-relaxed mb-8 italic">
                Estou disposto a consertar tudo, a lutar contra qualquer obstáculo, a superar cada desafio que venha em nosso caminho. Porque você não é só minha namorada. Você é meu destino. Quero você como mãe dos meus filhos, como minha esposa, como minha companheira em cada amanhecer.
              </p>

              <p className="text-lg md:text-xl text-rose-600 font-light leading-relaxed mb-8">
                Nossa história é sagrada, e eu vou defender nosso amor com toda minha força, todos os dias. Você merece ser feliz, ser amada, ser escolhida. E eu escolho você, agora e para sempre.
              </p>

              <div className="h-1 w-20 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto mb-8 rounded-full" />

              <div className="flex items-center justify-center gap-4">
                <Heart className="w-7 h-7 fill-rose-600 text-rose-600 animate-heartbeat" />
                <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600">
                  Para Sempre Seu
                </p>
                <Heart className="w-7 h-7 fill-rose-600 text-rose-600 animate-heartbeat" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
