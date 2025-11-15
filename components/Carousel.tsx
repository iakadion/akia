import React, { useState } from 'react';
import { CarouselSlide } from '../types';
import { Icon } from './Icon';

interface CarouselProps {
  slides: CarouselSlide[];
}

const Carousel: React.FC<CarouselProps> = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className="my-8 relative h-96 w-full max-w-4xl mx-auto group">
      <div style={{ backgroundImage: `url(${slides[currentIndex].image})` }} className="w-full h-full rounded-2xl bg-center bg-cover duration-500 border border-white/10">
        <div className="w-full h-full bg-gradient-to-t from-black/80 via-black/20 to-black/50 rounded-2xl flex flex-col justify-end p-8 text-white">
            <h3 className="text-3xl font-bold font-heading">{slides[currentIndex].title}</h3>
            <p className="mt-2 text-lg text-white/80">{slides[currentIndex].description}</p>
        </div>
      </div>
      {/* Left Arrow */}
      <div className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 left-5 text-2xl rounded-full p-2 bg-black/40 text-white cursor-pointer hover:bg-black/60 transition-all">
        <Icon name="chevron-left" className="h-6 w-6" onClick={prevSlide} />
      </div>
      {/* Right Arrow */}
      <div className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 right-5 text-2xl rounded-full p-2 bg-black/40 text-white cursor-pointer hover:bg-black/60 transition-all">
        <Icon name="chevron-right" className="h-6 w-6" onClick={nextSlide} />
      </div>
       <div className='flex top-4 justify-center py-2 absolute bottom-5 left-1/2 -translate-x-1/2'>
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => setCurrentIndex(slideIndex)}
            className={`text-2xl cursor-pointer p-1 ${currentIndex === slideIndex ? 'text-brand-primary' : 'text-white/50'}`}
          >
            <span>●</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;