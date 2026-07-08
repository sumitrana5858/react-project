import { useState, useEffect } from "react";

/* ─── tiny keyframe injector ─── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

  .font-syne { font-family: 'Syne', sans-serif; }
  .font-dm   { font-family: 'DM Sans', sans-serif; }

  @keyframes fadeUp {
    from { opacity:0; transform:translateY(28px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes bounceY {
    0%,100% { transform:translateX(-50%) translateY(0); }
    50%      { transform:translateX(-50%) translateY(7px); }
  }
  @keyframes floatA {
    0%,100% { transform:translateY(0) rotate(-1deg); }
    50%      { transform:translateY(-8px) rotate(1deg); }
  }
  @keyframes floatB {
    0%,100% { transform:translateY(0) rotate(1deg); }
    50%      { transform:translateY(-12px) rotate(-1deg); }
  }
  @keyframes pulse-glow {
    0%,100% { box-shadow:0 0 0 0 rgba(74,108,247,0.4); }
    50%      { box-shadow:0 0 0 10px rgba(74,108,247,0); }
  }

  .anim-fadeup-0  { animation: fadeUp .65s ease both; }
  .anim-fadeup-1  { animation: fadeUp .65s .1s ease both; }
  .anim-fadeup-2  { animation: fadeUp .65s .2s ease both; }
  .anim-fadeup-3  { animation: fadeUp .65s .3s ease both; }
  .anim-fadeup-4  { animation: fadeUp .65s .4s ease both; }
  .anim-float-a   { animation: floatA 5s ease-in-out infinite; }
  .anim-float-b   { animation: floatB 6s 1s ease-in-out infinite; }
  .anim-bounce    { animation: bounceY 2s ease-in-out infinite; }
  .btn-pulse      { animation: pulse-glow 2.5s ease-in-out infinite; }

  .grid-bg {
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 38px 38px;
  }

  .card-hover { transition: transform .3s ease, box-shadow .3s ease; }
  .card-hover:hover { transform: translateY(-7px) scale(1.02); box-shadow: 0 32px 64px rgba(0,0,0,.7); }

  .input-focus:focus { outline:none; box-shadow:0 0 0 3px rgba(74,108,247,.45); }
`;

/* ─── MockupConstruction ─── */
function MockupConstruction() {
  return (
    <div className="card-hover rounded-2xl overflow-hidden shadow-2xl w-80 bg-neutral-800 anim-float-b">
      {/* nav */}
      <div className="flex items-center justify-between px-4 py-3 bg-neutral-900">
        <div className="flex items-center gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="block h-0.5 w-5 bg-white rounded" />
            <span className="block h-0.5 w-3.5 bg-white rounded" />
            <span className="block h-0.5 w-4.5 bg-white rounded" />
          </div>
          <span className="font-syne text-white text-xs font-bold tracking-widest">LOGO TEXT HERE</span>
        </div>
        <ul className="flex gap-3 text-white/50 text-[0.55rem] font-syne">
          <li className="text-white border-b border-white pb-px">Home</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </div>

      {/* body */}
      <div className="relative h-44 flex items-end p-4"
           style={{ background: "linear-gradient(135deg,#2c3e50 0%,#4a5568 50%,#2d3748 100%)" }}>
        {/* building silhouette */}
        <div className="absolute bottom-0 right-6 w-20 h-36 opacity-70"
             style={{ background:"linear-gradient(180deg,#1a202c,#2d3748)",
                      clipPath:"polygon(10% 100%,10% 20%,30% 0%,50% 20%,70% 10%,90% 30%,90% 100%)" }} />
        <div className="relative z-10">
          <h3 className="font-syne text-white text-xl font-extrabold leading-tight mb-1">Building Your Vision</h3>
          <p className="text-white/60 text-[0.55rem] mb-2.5 max-w-[180px] leading-relaxed">
            We're not just building structures, we're building dreams.
          </p>
          <span className="bg-white text-neutral-900 text-[0.58rem] font-bold font-syne px-3 py-1.5 rounded">
            Book a Consultation
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── MockupBloom ─── */
function MockupBloom() {
  return (
    <div className="card-hover rounded-2xl overflow-hidden shadow-2xl w-64 anim-float-a"
         style={{ background:"linear-gradient(135deg,#1a3a20,#2d5a2d,#1a4a2a)" }}>
      {/* grass lines */}
      <div className="absolute inset-0 opacity-30"
           style={{ backgroundImage:"repeating-linear-gradient(175deg,rgba(30,80,30,.4) 0,rgba(30,80,30,.4) 1px,transparent 1px,transparent 12px)" }} />

      {/* logo */}
      <div className="relative z-10 flex flex-col items-center pt-4">
        <div className="w-8 h-8 border-2 border-white/60 rounded-full grid place-items-center text-white text-sm mb-1">✦</div>
        <span className="font-syne text-white text-[0.5rem] font-bold tracking-widest">LOGO TEXT HERE</span>
        <span className="text-white/40 text-[0.4rem] tracking-wider">SLOGAN HERE</span>
      </div>

      {/* content */}
      <div className="relative z-10 p-4 mt-8">
        <p className="text-white/55 text-[0.52rem] mb-1 tracking-wider">Stay Tuned</p>
        <h3 className="font-syne text-white text-2xl font-bold leading-tight mb-3">
          Beauty is About<br />to Bloom
        </h3>
        <button className="border border-white/30 bg-white/10 text-white text-[0.58rem] px-3.5 py-1.5 rounded hover:bg-white/20 transition-colors">
          Subscribe
        </button>
      </div>

      {/* footer */}
      <div className="relative z-10 flex justify-between items-center px-4 py-3 mt-2">
        <span className="text-white/30 text-[0.42rem]">© 2024 All Rights Reserved.</span>
        <div className="flex gap-1.5">
          {[0,1,2].map(i => (
            <div key={i} className="w-4 h-4 rounded-full bg-white/20" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── AboutSnippet ─── */
function AboutSnippet() {
  return (
    <div className="card-hover absolute top-28 -right-4 w-44 bg-neutral-100 rounded-xl p-3.5 shadow-2xl z-20 hidden lg:block">
      <p className="text-neutral-500 text-[0.58rem] leading-relaxed">
        A full-service construction company exceeding your expectations. We offer a wide range of services to bring your project from concept to completion. Our team of professionals…
      </p>
    </div>
  );
}

/* ─── ColorSwatches ─── */
function ColorSwatches() {
  const swatches = ["#b0b0b0", "#3a7d44", "#111111"];
  return (
    <div className="absolute top-0 -left-2 flex flex-col gap-2 z-20">
      {swatches.map((c, i) => (
        <div key={i} className="w-12 h-12 rounded-full border-2 border-white/15 shadow-lg cursor-pointer hover:scale-110 transition-transform"
             style={{ background: c }} />
      ))}
    </div>
  );
}

/* ─── FontPills ─── */
function FontPills() {
  const styles = [
    { cls: "font-sans font-bold", label: "Aa" },
    { cls: "italic font-serif",   label: "Aa" },
    { cls: "font-syne font-black",label: "Aa" },
  ];
  return (
    <div className="absolute -bottom-2 right-0 flex gap-2.5 anim-fadeup-4">
      {styles.map(({ cls, label }, i) => (
        <div key={i}
             className={`w-12 h-12 rounded-full bg-white text-neutral-900 grid place-items-center text-base shadow-xl cursor-pointer hover:scale-110 transition-transform ${cls}`}>
          {label}
        </div>
      ))}
    </div>
  );
}

/* ─── Main Component ─── */
export default function WebsiteBuilder() {
  const [businessName, setBusinessName] = useState("");
  const [logoFile, setLogoFile] = useState(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleStart = () => {
    if (businessName.trim()) {
      alert(`🚀 Building website for: ${businessName}`);
    }
  };

  return (
    <div className="font-dm min-h-screen bg-[#0f0f0f] text-white overflow-x-hidden relative">

      {/* radial glow */}
      <div className="pointer-events-none absolute inset-0"
           style={{ background:"radial-gradient(ellipse 55% 55% at 18% 60%, rgba(74,108,247,0.13) 0%, transparent 70%)" }} />

      {/* wave bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-36"
           style={{ background:"radial-gradient(ellipse 80% 100% at 50% 100%, #1e1e2e 60%, transparent 100%)" }} />

      <div className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-8 md:px-16 lg:px-24 py-20">

        {/* ── LEFT ── */}
        <div className="flex flex-col">
    <h1 className="font-syne text-5xl md:text-6xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white whitespace-nowrap">
  Website Builder
</h1>

       <p className="text-gray-300 text-lg md:text-xl font-normal leading-relaxed tracking-wide">
  Create a beautiful website in seconds
</p>
          {/* input row */}
          <div className="flex gap-3 mb-5 anim-fadeup-2">
            <input
              type="text"
              value={businessName}
              onChange={e => setBusinessName(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleStart()}
              placeholder="Enter Your Business Name"
              className="input-focus flex-1 px-5 py-4 bg-white rounded-xl text-neutral-900 text-base placeholder-neutral-400 transition-all"
            />
            <button
              onClick={handleStart}
              className="btn-pulse px-7 py-4 bg-[#4a6cf7] hover:bg-[#3a5ce7] text-white font-bold font-syne text-base rounded-xl transition-colors whitespace-nowrap"
            >
              Start Now
            </button>
          </div>
          <label className="anim-fadeup-3 inline-flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-white hover:text-[#4a6cf7] transition-colors w-fit">
            <input type="file" accept="image/*" className="hidden"
                   onChange={e => setLogoFile(e.target.files?.[0] || null)} />
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            {logoFile ? logoFile.name : "Upload Your Logo"}
          </label>
        </div>
        
        <div className="relative flex justify-center lg:justify-end">
          {/* grid bg */}
          <div className="grid-bg relative rounded-2xl"
               style={{ width: 460, height: 540, paddingLeft: 56 }}>

            <ColorSwatches />

            {/* Construction card */}
            <div className="absolute top-4 right-0 anim-fadeup-1">
              <MockupConstruction />
            </div>

            {/* About snippet */}
            <AboutSnippet />

            {/* Bloom card */}
            <div className="absolute bottom-4 left-14 anim-fadeup-2">
              <MockupBloom />
            </div>

            <FontPills />
          </div>
        </div>

      </div>

      {/* scroll hint */}
      <div className="anim-bounce absolute bottom-6 left-1/2 w-10 h-10 rounded-full border-2 border-white/25 grid place-items-center cursor-pointer hover:border-white/50 transition-colors">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </div>
  );
}
