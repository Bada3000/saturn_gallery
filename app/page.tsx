"use client"
import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

const pictures = [
  {
    'title': 'Будда',
    'price': '64 любой еды',
    'map_id': '01'
  },
  {
    'title': 'Золотые губы',
    'price': '19 ар',
    'map_id': '02'
  }
]

// Подготавливаем слайды для лайтбокса
const slides = pictures.map(val => ({
  src: `/maps/map_${val.map_id}.png`,
  alt: val.title,
  title: val.title,
  price: val.price
}));

export default function Home() {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Функция для открытия лайтбокса с конкретной картинкой
  const handleImageClick = (index) => {
    setCurrentIndex(index);
    setOpen(true);
  };

  // Генерируем карточки картин
  const AllPictures = pictures.map((val, index) => (
    <div key={val.title} className="flex justify-center">
      <div 
        className="group flex gap-2 flex-col items-center bg-neutral-700 rounded-3xl p-5 cursor-pointer shadow-lg hover:-translate-y-1.5 hover:shadow-lg hover:shadow-mauve-400 transition-all duration-300"
        onClick={() => handleImageClick(index)}
      >
        <p className="font-medium">"{val.title}"</p>
        <div className="relative w-50 h-50 bg-black rounded-lg overflow-hidden">
          <Image
            src={`/maps/map_${val.map_id}.png`}
            alt={val.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300 pixelated"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
        <p className="font-medium">Цена: {val.price}</p>
      </div>
    </div>
  ));

  return (
    <div className="bg-neutral-800 px-16 py-12 min-h-screen">
      <div className="flex gap-2 items-center mb-8">
        <img 
          className="w-9 h-9" 
          src="https://img.icons8.com/liquid-glass/48/paint-palette.png" 
          alt="paint-palette"
        />
        <h1 className="text-2xl text-white font-bold">Картины</h1>
      </div>
      
      <div className="pictures grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
        {AllPictures}
      </div>

      {/* Лайтбокс для увеличения картин */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        index={currentIndex}
        plugins={[Zoom]}
        zoom={{
          maxZoomPixelRatio: 3,
          scrollToZoom: true,
        }}
        // Кастомный рендер с информацией о картине
        render={{
          slide: ({ slide }) => (
            <div className="relative w-full h-full">
              <img 
                src={slide.src} 
                alt={slide.alt}
                className="w-full h-full object-contain pixelated"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-2xl font-bold mb-2">"{slide.title}"</h3>
                <p className=" text-xl">Цена: {slide.price}</p>
              </div>
            </div>
          )
        }}
        // Кнопки навигации
        carousel={{
          finite: false,
          preload: 2,
        }}
        // Анимации
        animation={{
          fade: 300,
          swipe: 500,
        }}
      />
    </div>
  );
}