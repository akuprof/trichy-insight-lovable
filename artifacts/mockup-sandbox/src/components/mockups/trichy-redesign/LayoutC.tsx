import React, { useState } from "react";
import { Search, Menu, PlayCircle, Clock, ChevronRight, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Button } from "../../ui/button";

export function LayoutC() {
  const [activeTab, setActiveTab] = useState("அரசியல்");

  const categories = [
    "அரசியல்",
    "குற்றங்கள்",
    "சினிமா",
    "விளையாட்டு",
    "வணிகம்",
    "ஆன்மீகம்"
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-[#0F172A] text-white border-b-4 border-[#DC2626] sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="md:hidden text-white hover:text-white hover:bg-white/10">
                <Menu className="w-6 h-6" />
              </Button>
              <a href="#" className="flex flex-col">
                <span className="text-3xl font-bold tracking-tight text-white leading-none">திருச்சி <span className="text-[#DC2626]">இன்சைட்</span></span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 mt-1">Trichy Insight</span>
              </a>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              {["முகப்பு", "செய்திகள்", "வீடியோக்கள்", "சிறப்பு கட்டுரைகள்"].map((item) => (
                <a key={item} href="#" className="text-sm font-medium hover:text-[#DC2626] transition-colors relative after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-[#DC2626] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="text-white hover:text-white hover:bg-white/10">
                <Search className="w-5 h-5" />
              </Button>
              <Button className="hidden md:inline-flex bg-[#DC2626] hover:bg-red-700 text-white font-bold rounded-none">
                சந்தாதாரராக
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="pb-20">
        {/* Full-width Hero */}
        <section className="relative h-[60vh] min-h-[500px] w-full bg-slate-900 overflow-hidden">
          <div className="absolute inset-0">
            <img src="/__mockup/images/hero-bg.jpg" alt="Hero background" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626]/80 to-transparent mix-blend-overlay" />
          </div>
          <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-16">
            <div className="max-w-4xl">
              <span className="inline-block bg-[#DC2626] text-white text-xs font-bold px-3 py-1 mb-4 rounded-sm uppercase tracking-wider">Breaking News</span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
                திருச்சி ஸ்மார்ட் சிட்டி திட்ட பணிகள்: மாநகராட்சி ஆணையர் அதிரடி ஆய்வு
              </h1>
              <p className="text-lg text-slate-200 mb-6 max-w-2xl hidden md:block">
                திருச்சி மாநகராட்சியில் நடைபெற்று வரும் ஸ்மார்ட் சிட்டி திட்ட பணிகளை ஆணையர் இன்று நேரில் சென்று பார்வையிட்டு, பணிகளை விரைந்து முடிக்க உத்தரவிட்டார்.
              </p>
              <div className="flex items-center gap-4 text-sm text-slate-300">
                <span className="font-semibold text-white">Trichy Insight Desk</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 2 மணி நேரங்களுக்கு முன்</span>
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric Layout */}
        <div className="container mx-auto px-4 mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Wide Main Content (70%) */}
            <div className="lg:col-span-8 space-y-12">
              
              <section>
                <div className="flex items-center justify-between mb-6 border-b-2 border-slate-200 pb-2">
                  <h2 className="text-2xl font-bold text-[#0F172A] flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#DC2626] inline-block"></span>
                    தலைப்புச் செய்திகள் <span className="text-sm font-normal text-slate-500 uppercase tracking-widest ml-2">Top Stories</span>
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[1, 2].map((i) => (
                    <article key={i} className="group cursor-pointer">
                      <div className="aspect-[4/3] overflow-hidden mb-4 rounded-sm relative">
                        <img src={`/__mockup/images/news_${i}.jpg`} alt="News thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-0 left-0 w-full h-1 bg-[#DC2626] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                      </div>
                      <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#DC2626] transition-colors leading-snug mb-2">
                        {i === 1 ? "ஸ்ரீரங்கம் கோயிலில் வைகுண்ட ஏகாதசி விழா ஏற்பாடுகள் தீவிரம்" : "திருச்சி விமான நிலையத்தில் ரூ.2 கோடி தங்கம் பறிமுதல்"}
                      </h3>
                      <p className="text-slate-600 text-sm line-clamp-2 mb-3">
                        {i === 1 ? "ஸ்ரீரங்கம் ரங்கநாதர் கோயிலில் வரும் வைகுண்ட ஏகாதசி திருவிழாவிற்கான பந்தல்கால் நடும் நிகழ்ச்சி இன்று நடைபெற்றது." : "திருச்சி சர்வதேச விமான நிலையத்தில் துபாயில் இருந்து வந்த பயணியிடம் ரூ.2 கோடி மதிப்பிலான கடத்தல் தங்கம் பறிமுதல் செய்யப்பட்டது."}
                      </p>
                      <div className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" /> {i * 3} மணி நேரங்களுக்கு முன்
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Category Tabs */}
              <section>
                <div className="flex items-center justify-between mb-6 border-b-2 border-[#0F172A]">
                  <h2 className="text-2xl font-bold text-[#0F172A] flex items-center gap-2 pb-2">
                    <span className="w-2 h-6 bg-[#DC2626] inline-block"></span>
                    வகை செய்திகள் <span className="text-sm font-normal text-slate-500 uppercase tracking-widest ml-2">Category News</span>
                  </h2>
                </div>
                
                {/* Horizontal Tab Strip */}
                <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 border-b border-slate-200 pb-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveTab(cat)}
                      className={`whitespace-nowrap px-4 py-2 text-sm font-bold uppercase transition-colors rounded-t-sm ${
                        activeTab === cat 
                          ? "bg-[#0F172A] text-white" 
                          : "text-slate-600 hover:text-[#DC2626] hover:bg-slate-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Masonry Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Large Card */}
                  <article className="sm:col-span-2 group cursor-pointer relative overflow-hidden rounded-sm">
                    <div className="aspect-[21/9] w-full">
                      <img src="/__mockup/images/category_1.jpg" alt="Category featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                      <span className="bg-[#DC2626] text-xs font-bold px-2 py-1 mb-3 inline-block uppercase">{activeTab}</span>
                      <h3 className="text-2xl font-bold leading-tight mb-2 group-hover:underline decoration-2 underline-offset-4">சத்திரம் பேருந்து நிலையத்தில் புதிய போக்குவரத்து விதிமுறைகள் அமல்</h3>
                      <div className="text-sm text-slate-300 flex items-center gap-2">
                        <span>Reporter Name</span> • <Clock className="w-3 h-3 inline" /> 1 நாளுக்கு முன்
                      </div>
                    </div>
                  </article>

                  {/* Smaller Cards */}
                  {[2, 3, 4, 5].map((i) => (
                    <article key={i} className="group cursor-pointer flex flex-col justify-between border border-slate-200 bg-white p-4 rounded-sm hover:shadow-lg transition-shadow">
                      <div>
                        <div className="aspect-video overflow-hidden mb-4 rounded-sm">
                          <img src={`/__mockup/images/category_${i}.jpg`} alt="Category thumb" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#DC2626] transition-colors leading-tight mb-2">
                          திருச்சி காவேரி பாலத்தில் போக்குவரத்து நெரிசல்: வாகன ஓட்டிகள் அவதி
                        </h3>
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                        <span>Staff Reporter</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {i} hours ago</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* YouTube Live Section */}
              <section className="bg-[#0F172A] rounded-xl overflow-hidden shadow-2xl mt-12 text-white">
                <div className="p-1 bg-[#DC2626]"></div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                      <span className="relative flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-[#DC2626]"></span>
                      </span>
                      திருச்சி நேரலை <span className="text-sm font-normal text-slate-400 uppercase tracking-widest ml-2">Trichy Live</span>
                    </h2>
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 rounded-full font-bold">
                      <Youtube className="w-4 h-4 mr-2 text-[#DC2626]" /> Subscribe
                    </Button>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-2 relative aspect-video bg-slate-800 rounded-lg overflow-hidden group cursor-pointer border border-white/10 shadow-inner">
                      <img src="/__mockup/images/category_6.jpg" alt="Video placeholder" className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-[#DC2626] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-red-900/50">
                          <PlayCircle className="w-8 h-8 text-white fill-current ml-1" />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-sm border border-white/10 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#DC2626]"></span>
                        <span className="text-xs font-bold tracking-wider uppercase">Live Now</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold leading-tight">
                        திருச்சி மாநகராட்சி மாமன்ற கூட்டம் - நேரடி ஒளிபரப்பு
                      </h3>
                      <p className="text-slate-400 text-sm">
                        திருச்சி மாநகராட்சியின் மாதாந்திர மாமன்ற கூட்டம் மேயர் அன்பழகன் தலைமையில் நடைபெறுகிறது. கவுன்சிலர்கள் பல்வேறு கோரிக்கைகளை முன்வைக்கின்றனர்.
                      </p>
                      <Button className="w-full bg-white text-[#0F172A] hover:bg-slate-200 font-bold rounded-sm mt-4 group">
                        Watch Live on YouTube <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              </section>

            </div>

            {/* Narrow Sidebar (30%) */}
            <div className="lg:col-span-4 space-y-10">
              
              <div className="bg-white p-6 border border-slate-200 rounded-sm shadow-sm sticky top-28">
                <div className="flex items-center justify-between mb-6 border-b-2 border-[#0F172A] pb-2">
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    பிரபல செய்திகள் <span className="block text-xs font-normal text-[#DC2626] uppercase tracking-widest mt-1">Popular</span>
                  </h3>
                </div>
                
                <div className="space-y-6">
                  {[1, 2, 3, 4].map((i) => (
                    <article key={i} className="flex gap-4 group cursor-pointer border-b border-slate-100 last:border-0 pb-6 last:pb-0">
                      <div className="flex-shrink-0 relative">
                        <span className="absolute -left-3 -top-3 text-4xl font-black text-slate-100 group-hover:text-[#DC2626]/10 transition-colors z-0 select-none">
                          0{i}
                        </span>
                        <div className="w-24 h-24 overflow-hidden rounded-sm relative z-10">
                          <img src={`/__mockup/images/news_${i}.jpg`} alt="Popular news" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#DC2626] transition-colors leading-tight mb-2 text-sm">
                          {i === 1 ? "திருச்சி-சென்னை தேசிய நெடுஞ்சாலையில் விபத்து" : 
                           i === 2 ? "காவிரி ஆற்றில் தண்ணீர் திறப்பு அதிகரிப்பு" :
                           i === 3 ? "புதிய பேருந்து நிலைய கட்டுமான பணிகள் தீவிரம்" :
                           "என்.ஐ.டி திருச்சியில் புதிய கண்டுபிடிப்பு"}
                        </h4>
                        <div className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" /> {i * 2} மணி நேரங்களுக்கு முன்
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <div className="bg-slate-100 p-6 rounded-sm text-center">
                    <h4 className="font-bold text-[#0F172A] mb-2 uppercase tracking-wide text-sm">Subscribe to Newsletter</h4>
                    <p className="text-sm text-slate-600 mb-4">Get the latest Trichy news delivered to your inbox daily.</p>
                    <div className="flex flex-col gap-2">
                      <input type="email" placeholder="Your email address" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#DC2626]" />
                      <Button className="w-full bg-[#0F172A] hover:bg-[#DC2626] text-white rounded-sm font-bold uppercase tracking-wider text-xs py-2">
                        Subscribe
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-white border-t-4 border-[#DC2626] pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <a href="#" className="flex flex-col mb-6 inline-block">
                <span className="text-4xl font-bold tracking-tight text-white leading-none">திருச்சி <span className="text-[#DC2626]">இன்சைட்</span></span>
                <span className="text-xs uppercase tracking-widest text-slate-400 mt-1">Trichy Insight</span>
              </a>
              <p className="text-slate-400 text-sm max-w-md leading-relaxed mb-6">
                திருச்சி மாவட்டத்தின் நம்பகமான உள்ளூர் செய்திகள், நிகழ்வுகள் மற்றும் தகவல்களுக்கான முன்னணி டிஜிட்டல் தளம். எங்களின் நோக்கம் உண்மையான செய்திகளை உடனுக்குடன் வழங்குவதே.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#DC2626] hover:-translate-y-1 transition-all"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#DC2626] hover:-translate-y-1 transition-all"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#DC2626] hover:-translate-y-1 transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#DC2626] hover:-translate-y-1 transition-all"><Youtube className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-wide">
                <span className="w-2 h-2 bg-[#DC2626]"></span> பிரிவுகள்
              </h4>
              <ul className="space-y-3">
                {["அரசியல்", "குற்றங்கள்", "சினிமா", "விளையாட்டு", "வணிகம்"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm group">
                      <ChevronRight className="w-3 h-3 text-[#DC2626] group-hover:translate-x-1 transition-transform" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-wide">
                <span className="w-2 h-2 bg-[#DC2626]"></span> நிறுவனம
              </h4>
              <ul className="space-y-3">
                {["எங்களை பற்றி", "தொடர்புக்கு", "விளம்பரம் செய்ய", "தனியுரிமை கொள்கை", "பயன்பாட்டு விதிமுறைகள்"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm group">
                      <ChevronRight className="w-3 h-3 text-[#DC2626] group-hover:translate-x-1 transition-transform" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Trichy Insight. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm">
              Designed for <span className="text-white font-medium">Tiruchirappalli</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
