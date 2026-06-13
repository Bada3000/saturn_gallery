import Image from "next/image";
const pictures = [
  {
    'title': 'Будда',
    'price': '17 ар'
  },
  {
    'title': 'Золотые губы',
    'price': '19 ар'
  },
  {
    'title': 'Варден',
    'price': '23 ар'
  },
  {
    'title': 'Шоколад',
    'price': '4 ар' 
  }
]

const AllPictures = pictures.map((val) =>
          <div key={val.title} className="flex justify-center">
            <div className="group flex gap-2 flex-col items-center bg-neutral-700 rounded-3xl p-5 cursor-pointer shadow-lg [*&:hover]:-translate-y-1.5 [*&:hover]:shadow-lg [*&:hover]:shadow-mauve-400 transition">
              <p>"{val.title}"</p>
              <img src="https://placehold.co/400x400" alt="фото" className="bg-black w-50 h-50 rounded-lg group-hover:scale-105 transition-all hov" />
              <p>Цена: {val.price}</p>
            </div>
          </div>
          )
export default function Home() {
  return (
    <div className="bg-neutral-800 px-16 py-12 ">
      <div className="flex gap-2 items-center">
        <img className="w-9 h-9" src="https://img.icons8.com/liquid-glass/48/paint-palette.png" alt="paint-palette"/>
      <h1 className="text-2xl">Картины</h1>
      </div>
      <div className="pictures grid grid-cols-1 lg:grid-cols-3 gap-y-16 mx-auto mt-10 md">
         {AllPictures}
      </div>
    </div>
  );
}
