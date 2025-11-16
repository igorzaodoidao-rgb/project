import { Heart, Sparkles, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';

const calculateDaysAndMonths = () => {
  const startDate = new Date('2021-06-12T19:00:00');
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - startDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const years = Math.floor(diffDays / 365);
  const months = Math.floor((diffDays % 365) / 30);
  const days = diffDays % 30;
  return { years, months, days, totalDays: diffDays };
};

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [time, setTime] = useState(calculateDaysAndMonths());

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setTime(calculateDaysAndMonths());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-100/50 via-pink-50/30 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl" />

      <div
        className={`relative z-10 text-center transition-all duration-1500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="flex items-center justify-center gap-4 mb-8 animate-bounce-slow">
          <Sparkles className="w-10 h-10 text-rose-500 animate-pulse" />
          <Heart className="w-16 h-16 text-rose-600 fill-rose-500 animate-heartbeat" />
          <Sparkles className="w-10 h-10 text-rose-500 animate-pulse" />
        </div>

        <div className="mb-8">
          <p className="text-sm md:text-base text-rose-500 font-semibold tracking-widest uppercase mb-6 opacity-90">
            Para a mulher que mudou minha vida
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-rose-600 via-pink-600 to-red-600 mb-6 animate-gradient leading-none">
            Kauanny
          </h1>
          <div className="h-1.5 w-24 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto mb-8 rounded-full" />
        </div>

        <p className="text-lg md:text-2xl text-rose-700 mb-8 font-light max-w-3xl mx-auto leading-relaxed italic">
          Desde 12 de junho de 2021 às 19:00, meu coração encontrou seu lar.
          Você é meu amor, meu sonho e minha razão de viver.
        </p>

        <div className="bg-white/60 backdrop-blur-lg rounded-2xl px-8 py-6 mb-12 inline-block border border-rose-200/50 shadow-2xl">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-rose-500" />
            <p className="text-sm text-rose-600 font-semibold">Juntos há</p>
          </div>
          <p className="text-4xl font-bold text-rose-700">
            {time.years > 0 && `${time.years}a `}
            {time.months}m {time.days}d
          </p>
          <p className="text-xs text-rose-500 mt-2">{time.totalDays.toLocaleString('pt-BR')} dias de história</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="w-px h-20 bg-gradient-to-b from-rose-400 to-transparent animate-extend" />
          <p className="text-rose-500 text-sm font-semibold animate-pulse">Continuar</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-rose-50 to-transparent" />
    </section>
  );
}
