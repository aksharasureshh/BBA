
import React, { useState, useEffect } from 'react';
import { Section } from '../types';

interface HomeProps {
  onNavigate: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [currentReview, setCurrentReview] = useState(0);
  const [heroImage, setHeroImage] = useState('https://raw.githubusercontent.com/aksharasureshh/balloons/main/cover.JPG');

  const testimonials = [
    {
      name: "Private Client",
      event: "Birthday Party",
      quote: "Absolutely loved my setup! She was so creative and literally brought my inspo to life. Everything turned out even better than I imagined. 10/10 would recommend 💗.",
      rating: 5
    },
    {
      name: "Private Client",
      event: "Birthday Party",
      quote: "Balloonsbyaks was truly a pleasure all around to work with. I told them the theme colours and what i was looking for and they brought my vision to life 😍!!! all for an amazing price. so communicative and very understanding. they offer so many stunning add ons to level up your balloon backdrop to your expectations.",
      rating: 5
    },
    {
      name: "Corporate Client",
      event: "Health and Safety Event",
      quote: "I used balloonsbyaks for a health and safety event - absolutely amazing work! This was a last-minute request, and she still managed to deliver everything by the next morning. She was on time, professional, and completed the setup beautifully.",
      rating: 5
    },
    {
      name: "Private Client",
      event: "Birthday Party",
      quote: "Thank you so much for the balloons, you absolutely killed it. They were exactly what I envisioned, you nailed the colours perfectly, and you truly brought my vision to life. Can’t wait to book you again! :)",
      rating: 5
    },
    {
      name: "Private Client",
      event: "Birthday Party",
      quote: "I had an amazing experience with BalloonsByAks. Her professionalism, creativity, and attention to detail truly stood out, and the balloon setup was absolutely beautiful. I used her services for both my birthday and my brother’s event and will definitely be booking again!",
      rating: 5
    },
    {
      name: "Private Client",
      event: "Birthday Party",
      quote: "I hired BalloonsByAks for my birthday and I’m honestly so happy I did. The balloon setup looked even better than I imagined. My guests couldn’t stop complimenting it and taking pictures. If you’re looking for balloon décor that feels professional and elevated (not rushed or messy), I 100% recommend her!",
      rating: 5
    }
  ];

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % testimonials.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const customHero = localStorage.getItem('balloonsbyaks_hero_image');
    if (customHero) {
      setHeroImage(customHero);
    }

    const timer = setInterval(nextReview, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative pt-16 pb-32 overflow-hidden bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl font-serif mb-8 text-stone-900 leading-tight">
              Because Every Celebration <span className="italic text-[#fce7f3] brightness-90">Deserves</span> Balloons Done Right.
            </h1>
            <p className="text-lg text-stone-500 mb-10 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed">
              Elevate your celebration with balloon installations tailored to your unique vision.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button 
                onClick={() => onNavigate('builder')}
                className="px-8 py-4 bg-stone-900 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-all shadow-lg active:scale-95"
              >
                BUILD YOUR OWN ARCH TODAY
              </button>
              <button 
                onClick={() => onNavigate('gallery')}
                className="px-8 py-4 bg-white border border-stone-200 text-stone-900 rounded-full font-bold text-xs uppercase tracking-widest hover:border-stone-400 transition-all active:scale-95"
              >
                View Gallery
              </button>
            </div>
            
            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-stone-100 pt-12 max-w-sm mx-auto lg:mx-0">
              <div>
                <span className="block text-2xl font-serif text-stone-900">70+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Events</span>
              </div>
              <div>
                <span className="block text-2xl font-serif text-stone-900">GTA</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Coverage</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] aspect-[4/5]">
              <div className="absolute inset-0 bg-stone-50 rounded-[2.5rem] translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src={heroImage} 
                alt="Luxury Balloon Installation" 
                className="w-full h-full object-cover rounded-[2.5rem] shadow-xl border border-stone-100 relative z-10"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.src = "https://images.unsplash.com/photo-1530103862676-fa8c913a3d67?q=80&w=1200&auto=format&fit=crop";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 text-center">
            {[
              { 
                title: 'Custom Installations', 
                desc: 'Custom organic designs that flow naturally with your space.', 
                icon: (
                  <svg className="w-10 h-10 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 16c3.314 0 6-2.686 6-6s-2.686-6-6-6-6 2.686-6 6 2.686 6 6 6z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 16c0 1.5-1 2.5-1.5 2.5S9 17.5 9 16m3 0c0 1.5 1 2.5 1.5 2.5S15 17.5 15 16m-3 0v4" />
                  </svg>
                )
              },
              { 
                title: 'Event Styling', 
                desc: 'Professional color curation and backdrop matching for every theme.', 
                icon: (
                  <svg className="w-10 h-10 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                )
              },
              { 
                title: 'Full Delivery', 
                desc: 'Stress-free setup and teardown across the Greater Toronto Area.', 
                icon: (
                  <svg className="w-10 h-10 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )
              }
            ].map((s, i) => (
              <div key={i} className="group flex flex-col items-center">
                <div className="w-24 h-24 mb-8 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 border border-stone-100">
                  {s.icon}
                </div>
                <h3 className="text-xl font-serif text-stone-900 mb-4">{s.title}</h3>
                <p className="text-stone-500 font-light text-sm leading-relaxed max-w-[280px]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif text-stone-900 mb-4">Client Love</h2>
          <div className="w-8 h-1 bg-[#fce7f3] mx-auto mb-16"></div>
          
          <div className="relative max-w-3xl mx-auto flex items-center justify-center group">
            {/* Arrows */}
            <button 
              onClick={prevReview}
              className="absolute -left-4 md:-left-16 z-20 p-4 bg-white rounded-full shadow-md border border-stone-100 text-stone-300 hover:text-stone-900 transition-all active:scale-90"
              aria-label="Previous Review"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>

            <div className="relative w-full overflow-hidden bg-stone-50/50 rounded-[2.5rem] border border-stone-100 px-6 py-12 md:px-16 md:py-20 shadow-sm">
              <div className="min-h-[180px] flex items-center justify-center relative">
                {testimonials.map((t, i) => (
                  <div key={i} className={`absolute inset-0 transition-all duration-700 flex flex-col items-center justify-center ${i === currentReview ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                    <p className="text-lg md:text-xl font-serif text-stone-700 leading-relaxed italic mb-8 max-w-xl">"{t.quote}"</p>
                    <div className="space-y-1">
                      <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-stone-900">{t.name}</h4>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-stone-400">{t.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={nextReview}
              className="absolute -right-4 md:-right-16 z-20 p-4 bg-white rounded-full shadow-md border border-stone-100 text-stone-300 hover:text-stone-900 transition-all active:scale-90"
              aria-label="Next Review"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentReview(i)} 
                className={`h-1 transition-all duration-500 rounded-full ${i === currentReview ? 'w-8 bg-stone-900' : 'w-2 bg-stone-200 hover:bg-stone-300'}`} 
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Studio CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="relative bg-stone-900 rounded-[3rem] p-16 md:p-24 text-center text-white overflow-hidden shadow-2xl">
            <div className="absolute inset-0 z-0 opacity-20">
              <img src="https://images.unsplash.com/photo-1526644893888-9f17f970bc39?q=80&w=1600&auto=format&fit=crop" className="w-full h-full object-cover" alt="" />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Build Your Own Design</h2>
              <p className="text-stone-400 mb-10 font-light text-lg">Virtual studio for visualizing your dream balloon installation.</p>
              <button onClick={() => onNavigate('builder')} className="px-10 py-5 bg-white text-stone-900 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#fce7f3] transition-all shadow-xl">Launch Arch Studio</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
