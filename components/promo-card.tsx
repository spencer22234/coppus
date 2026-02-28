import Image from "next/image"

export function PromoCard() {
  return (
    <div className="relative w-full max-w-md mx-auto overflow-hidden rounded-2xl bg-gradient-to-b from-[#1a1f2e] to-[#0f1219] border border-cyan-500/20">
      {/* Background pattern - subtle casino chips */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 w-12 h-12 rounded-full border-2 border-cyan-400/30" />
        <div className="absolute top-20 right-8 w-8 h-8 rounded-full border-2 border-cyan-400/20" />
        <div className="absolute bottom-32 left-8 w-10 h-10 rounded-full border-2 border-cyan-400/25" />
        <div className="absolute bottom-48 right-4 w-6 h-6 rounded-full border-2 border-cyan-400/20" />
      </div>

      {/* Floating coins */}
      <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-yellow-900 font-bold text-lg shadow-lg">
        $
      </div>
      <div className="absolute top-16 right-6 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-yellow-900 font-bold text-sm shadow-lg opacity-80">
        $
      </div>
      <div className="absolute bottom-40 left-4 w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-yellow-900 font-bold shadow-lg opacity-90">
        $
      </div>
      <div className="absolute bottom-52 right-8 w-7 h-7 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-yellow-900 font-bold text-xs shadow-lg opacity-70">
        $
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 pt-12 pb-0 text-center">
        {/* Roulo logo and name */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Image
            src="/images/roulo-logo.png"
            alt="Roulo"
            width={32}
            height={32}
            className="w-8 h-8 object-contain"
            unoptimized
          />
          <span className="text-cyan-400 font-bold text-xl tracking-wide">ROULO.GG</span>
        </div>

        {/* Main percentage */}
        <div
          className="text-8xl font-black text-white leading-none mb-2"
          style={{ textShadow: "4px 4px 0 rgba(0,0,0,0.3)" }}
        >
          100%
        </div>

        {/* Deposit match text */}
        <div className="text-2xl font-bold text-gray-400 tracking-wider mb-1">DEPOSIT MATCH</div>
        <div className="text-3xl font-bold text-white tracking-wide mb-6">UP TO $1000</div>

        {/* Card suits */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {["♠", "♣", "♦", "♥", "♠", "♣", "♦", "♥"].map((suit, i) => (
            <span key={i} className={`text-2xl ${suit === "♥" || suit === "♦" ? "text-cyan-400" : "text-cyan-400"}`}>
              {suit}
            </span>
          ))}
        </div>

        {/* Use code section */}
        <div className="relative">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-cyan-400/50" />
            <span className="text-cyan-400 font-semibold text-sm tracking-widest italic">USE CODE</span>
            <div className="h-px w-12 bg-cyan-400/50" />
          </div>

          {/* Code banner */}
          <div className="relative -mx-8 py-5 bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-400 transform -skew-y-2">
            <div className="transform skew-y-2">
              <span className="text-4xl font-black text-[#0f1219] tracking-wider">ONZKI</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
