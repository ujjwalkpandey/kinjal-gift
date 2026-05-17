// pages/timeline.jsx
export default function Timeline() {
  const memoryGallery = [
    { title: "Date One, My Valentine ⚡", subtitle: "Third meet, to Third Month", src: "/images/photo1.jpg" },
    { title: "Three Chariots, and my Cold Coffee", subtitle: "Dissolving into...forever", src: "/images/photo2.jpg" },
    { title: "OHH GOD! IS THIS REAL!?", subtitle: "YES ! A THOUSAND TIMES YES!", src: "/images/photo3.jpg" },
    { title: "Mujhe naa tumhare saath mela jaana hai", subtitle: "...and a fab album cover!", src: "/images/photo4.jpg" },
    { title: "1st one, beginning and prayers for more", subtitle: "You looked like a swan!!", src: "/images/photo5.jpg" },
    { title: "UFFF!!The Unexpected One", subtitle: "Obsessed with my lady in red!", src: "/images/photo6.jpg" },
    { title: "WIFE Material HAYEEE!!", subtitle: "simple. calm. fun date.", src: "/images/photo7.jpg" },
    { title: "THE BEST BIRTHDAY OMG", subtitle: "you are my favorite gift Khushi", src: "/images/photo8.jpg" },
    { title: "The museum just got its best art", subtitle: "I LOVE YOUU MY BABY MY KINJAL", src: "/images/photo9.jpg" },
  ];

  return (
    <div className="w-full space-y-8">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">Our Shared Canvas</h2>
        <p className="text-xs sm:text-sm text-neutral-400 mt-1">A look back at 9 of my....FABULOUS... moments with you.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {memoryGallery.map((img, i) => (
          <div key={i} className="bg-neutral-900 border border-neutral-800/80 p-3 pb-5 rounded-xl shadow-md group transform hover:-translate-y-1 transition-all duration-300">
            <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-800 overflow-hidden aspect-[4/3] relative">
              <img 
                src={img.src} 
                alt={img.title}
                className="w-full h-full object-cover rounded-sm group-hover:scale-105 transition-transform duration-500 ease-out"
                onError={(e) => {
                  e.target.src = `https://picsum.photos/400/300?random=${i}`;
                }}
              />
            </div>
            <div className="mt-3.5 px-1 text-center">
              <h3 className="font-medium text-neutral-200 text-sm sm:text-base">{img.title}</h3>
              <p className="text-xs text-neutral-500 font-mono mt-0.5">{img.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}