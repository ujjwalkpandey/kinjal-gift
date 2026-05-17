// pages/index.jsx
export default function Home() {
  return (
    <div className="w-full max-w-xl mx-auto my-auto flex flex-col justify-center space-y-8">
      <div className="text-center space-y-2">
        <span className="text-amber-500 font-mono tracking-widest text-xs uppercase block bg-amber-500/5 border border-amber-500/10 px-3 py-1 rounded-full w-max mx-auto">
          Month 03 • Close at Heart
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-neutral-100 pt-2">
          Happy 3 Months, My Kinjal, Mu Khushi, MY world!
        </h1>
      </div>

      <div className="bg-neutral-900/40 border border-neutral-800 p-5 rounded-2xl text-center shadow-lg">
        <p className="text-xs text-neutral-500 uppercase tracking-widest font-mono">Our LDR Equation</p>
        <p className="text-2xl font-bold text-amber-400 mt-1">90 Days Bound At The Soul</p>
        <p className="text-xs text-neutral-400 mt-2 italic">
          "Distance means so little when someone means so much."
        </p>
      </div>

      <article className="bg-neutral-900/20 border border-neutral-800/60 p-6 sm:p-8 rounded-2xl shadow-xl space-y-4">
        <p className="text-neutral-300 font-serif text-lg">Hey doc,</p>
        <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
          Happy anniversary! I know this is our very first month celebrating while we're temporarily living in different places, but I wanted to build you a little corner of the internet that belongs completely to us. 
        </p>
        <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
           I miss our spontaneous cold coffee and cold chocolate, hot chocolate and Amul Masti runs and just sitting next to you.
        </p>
        <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
          I built a few secret tabs into this site to keep you smiling while I'm not physically there. Use the bar up top to click through your surprises. 🤍
        </p>
        <div className="text-right pt-4">
          <p className="font-serif italic text-amber-400 text-base sm:text-lg">— Your Techie Boyfiee</p>
        </div>
      </article>
    </div>
  );
}