import { Heart, Mail } from 'lucide-react';
import { useState } from 'react';

const letters = [
  {
    title: 'Você é Meu Tudo',
    content: 'Kauanny, não tenho palavras suficientes para descrever o que você significa para mim. Você é meu ar, minha luz, meu motivo de acordar todos os dias sorrindo. Seu jeito de rir, seu rostinho feliz cura minhas dores, seu abraço é meu escudo contra o mundo. Você transformou minha vida em uma história linda, e eu sou grato por cada página que escrevemos juntos.',
  },
  {
    title: 'Meu Porto Seguro',
    content: 'Em seus braços encontrei o lar que meu coração procurava por toda a vida. Não importa o quão tempestuoso o mundo esteja lá fora, ao seu lado me sinto amado e completamente seguro. Você é a paz que acalma minha alma. Com você, nem mesmo as piores situações ou medos me assustam, porque eu sei que você está comigo. Você é meu refúgio, meu porto seguro.',
  },
  {
    title: 'Minha Razão',
    content: 'Prometo estar ao seu lado em cada momento. Nos dias de alegria e celebração, mas especialmente nos dias difíceis e incertos. Prometo te fazer sorrir mesmo quando o mundo pareça desabar. Prometo secar suas lágrimas com beijos suaves e celebrar cada vitória sua como se fosse a conquista mais importante do universo. Estou disposto a consertar tudo, a lutar contra qualquer obstáculo, porque juntos somos melhores.',
  },
  {
    title: 'Para Sempre',
    content: 'Kauanny, meu amor por você é infinito e cresce a cada amanhecer, a cada olhar, a cada toque de nossas mãos. Você é meu ontem, meu hoje e todos os meus amanhãs. Quero construir uma vida linda com você, quero que você seja a mãe dos meus filhos, quero envelhecer ao seu lado contando histórias dos nossos momentos lindos. Eu te amo mais do que palavras podem expressar. Você é meu amor para sempre.',
  },
];

export default function LoveLetters() {
  const [openLetter, setOpenLetter] = useState<number | null>(0);

  return (
    <section className="relative py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Mail className="w-10 h-10 text-rose-500" />
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600">
              Do meu coração
            </h2>
            <Mail className="w-10 h-10 text-rose-500" />
          </div>
          <div className="h-1.5 w-32 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto mb-6 rounded-full" />
          <p className="text-rose-600 text-lg font-light max-w-2xl mx-auto">
            Como descrever meu amor por você?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {letters.map((letter, index) => (
            <div
              key={index}
              className={`group relative cursor-pointer transition-all duration-500 ${
                openLetter === index ? 'md:col-span-2' : ''
              }`}
              onClick={() => setOpenLetter(openLetter === index ? null : index)}
            >
              <div
                className={`bg-gradient-to-br from-white/95 to-rose-50/80 backdrop-blur-lg rounded-3xl p-8 md:p-10 shadow-2xl hover:shadow-3xl transition-all duration-400 border-2 ${
                  openLetter === index
                    ? 'border-rose-500 scale-105 bg-gradient-to-br from-white to-pink-50/60'
                    : 'border-rose-200/60 hover:border-rose-400'
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-3xl font-black text-rose-700 flex items-center gap-3">
                    <Heart
                      className={`w-8 h-8 transition-all duration-300 ${
                        openLetter === index
                          ? 'fill-rose-500 text-rose-500 animate-heartbeat scale-110'
                          : 'text-rose-400'
                      }`}
                    />
                    {letter.title}
                  </h3>
                  <div
                    className={`transition-transform duration-300 flex-shrink-0 ${
                      openLetter === index ? 'rotate-180' : ''
                    }`}
                  >
                    <Mail className="w-8 h-8 text-rose-500" />
                  </div>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openLetter === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-rose-700 leading-relaxed text-lg font-light">
                    {letter.content}
                  </p>
                </div>

                {openLetter !== index && (
                  <p className="text-rose-500 text-sm mt-4 group-hover:text-rose-600 transition-colors font-semibold">
                    ► Clique para ler a carta completa
                  </p>
                )}

                {openLetter === index && (
                  <div className="mt-6 pt-6 border-t-2 border-rose-200/50">
                    <p className="text-rose-500 text-center italic font-light">
                      Com todo meu amor,<br />
                      Seu amor eterno
                    </p>
                  </div>
                )}
              </div>

              {openLetter === index && (
                <div className="absolute -top-3 -right-3 animate-bounce">
                  <Heart className="w-10 h-10 fill-rose-500 text-rose-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
