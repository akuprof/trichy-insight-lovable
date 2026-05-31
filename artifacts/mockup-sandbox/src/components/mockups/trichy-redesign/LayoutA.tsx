import React from "react";
import { Search, Menu, Facebook, Twitter, Instagram, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LayoutA() {
  const tickerItems = [
    "திருச்சியில் புதிய பேருந்து நிலையம் திறப்பு விழா: முதல்வர் மு.க.ஸ்டாலின் பங்கேற்பு",
    "ஸ்ரீரங்கம் கோவில் வைகுண்ட ஏகாதசி விழா தொடக்கம்",
    "காவிரி ஆற்றில் தண்ணீர் திறப்பு அதிகரிப்பு: விவசாயிகள் மகிழ்ச்சி",
    "திருச்சி மாநகராட்சியில் புதிய சாலை திட்டங்கள் அறிவிப்பு",
  ];

  const categories = [
    "செய்திகள்",
    "குடிமை",
    "அரசியல்",
    "வைரல்",
    "வணிகம்",
    "விளம்பரம்",
  ];

  const newsCards = [
    {
      id: 1,
      title: "திருச்சியில் கனமழை: பள்ளி, கல்லூரிகளுக்கு இன்று விடுமுறை அறிவிப்பு",
      category: "செய்திகள்",
      date: "மார்ச் 15, 2024",
      image: "/__mockup/images/grid1.png"
    },
    {
      id: 2,
      title: "மாநகராட்சி பட்ஜெட் தாக்கல்: புதிய திட்டங்களுக்கு நிதி ஒதுக்கீடு",
      category: "அரசியல்",
      date: "மார்ச் 14, 2024",
      image: "/__mockup/images/grid2.png"
    },
    {
      id: 3,
      title: "சத்திரம் பேருந்து நிலைய பகுதியில் கடும் போக்குவரத்து நெரிசல்",
      category: "குடிமை",
      date: "மார்ச் 14, 2024",
      image: "/__mockup/images/grid3.png"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Breaking News Ticker */}
      <div className="bg-[#DC2626] text-white py-2 px-4 flex items-center overflow-hidden">
        <span className="font-bold whitespace-nowrap mr-4 uppercase text-sm tracking-wider flex-shrink-0">
          Breaking News
        </span>
        <div className="overflow-hidden relative w-full flex items-center">
          <div className="animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {tickerItems.map((item, i) => (
              <span key={i} className="mx-4 text-sm font-medium">
                • {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#DC2626] rounded-sm flex items-center justify-center">
                <span className="text-white font-black text-xl leading-none">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl leading-none tracking-tight text-[#0F172A]">TRICHY</span>
                <span className="text-[#DC2626] font-bold text-sm leading-none tracking-widest uppercase">Insight</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {categories.map((cat, i) => (
                <a key={i} href="#" className="font-bold text-slate-700 hover:text-[#DC2626] transition-colors text-lg">
                  {cat}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="text-slate-600 hover:text-[#DC2626] transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <Button className="hidden md:flex bg-[#0F172A] hover:bg-slate-800 text-white font-bold px-6">
                உள்நுழைவு
              </Button>
              <button className="md:hidden text-slate-900">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-8 py-8 space-y-12">
        {/* Hero Section */}
        <section className="relative w-full h-[60vh] min-h-[500px] rounded-xl overflow-hidden group">
          <img 
            src="/__mockup/images/hero.png" 
            alt="Hero Feature" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full md:w-3/4 lg:w-2/3">
            <span className="inline-block bg-[#DC2626] text-white px-3 py-1 text-sm font-bold uppercase tracking-wider mb-4 rounded-sm">
              முக்கிய செய்திகள்
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 drop-shadow-lg">
              மலைக்கோட்டை மாநகரில் புதிய தொழில்பேட்டை: 10,000 பேருக்கு வேலைவாய்ப்பு உறுதி
            </h1>
            <div className="flex items-center gap-4 text-slate-300 text-sm font-medium">
              <span>மார்ச் 15, 2024</span>
              <span>•</span>
              <span>2 நிமிட வாசிப்பு</span>
            </div>
          </div>
        </section>

        {/* Latest News Grid */}
        <section>
          <div className="flex items-center justify-between mb-8 border-b-2 border-slate-100 pb-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] flex items-center gap-3">
              <span className="w-2 h-8 bg-[#DC2626] rounded-sm"></span>
              சமீபத்திய செய்திகள்
            </h2>
            <a href="#" className="text-[#DC2626] font-bold hover:underline flex items-center gap-1 text-sm">
              மேலும் படிக்க <span className="text-lg">»</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsCards.map((card) => (
              <article key={card.id} className="group cursor-pointer flex flex-col h-full bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#DC2626] text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-md">
                    {card.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-[#DC2626] transition-colors mb-3 line-clamp-3">
                      {card.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 text-sm text-slate-500 font-medium">
                    <span>{card.date}</span>
                    <span className="flex items-center gap-1 text-[#DC2626] opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0 duration-300">
                      படிக்க <span className="text-lg leading-none mt-[-2px]">»</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-slate-300 py-16 mt-12 border-t-4 border-[#DC2626]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Col */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#DC2626] rounded-sm flex items-center justify-center">
                  <span className="text-white font-black text-xl leading-none">T</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-2xl leading-none tracking-tight text-white">TRICHY</span>
                  <span className="text-[#DC2626] font-bold text-sm leading-none tracking-widest uppercase">Insight</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                திருச்சியின் முதன்மை டிஜிட்டல் செய்தி தளம். நம்பகமான, விரைவான உள்ளூர் செய்திகளை உடனுக்குடன் வழங்குவதில் பெருமை கொள்கிறோம்.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all text-slate-400">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all text-slate-400">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all text-slate-400">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all text-slate-400">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#DC2626] rounded-full"></span>
                பிரிவுகள்
              </h4>
              <ul className="space-y-3">
                {categories.map((cat, i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                      <span className="text-[#DC2626] opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#DC2626] rounded-full"></span>
                தொடர்புக்கு
              </h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>123, மெயின் ரோடு,<br/>தில்லை நகர், திருச்சி - 620018</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#DC2626] shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#DC2626] shrink-0" />
                  <span>contact@trichyinsight.com</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#DC2626] rounded-full"></span>
                செய்திமடல்
              </h4>
              <p className="text-sm mb-4 text-slate-400">
                முக்கிய செய்திகளை உங்கள் இன்பாக்ஸில் பெற சந்தாதாரராகுங்கள்.
              </p>
              <form className="space-y-3">
                <input 
                  type="email" 
                  placeholder="உங்கள் மின்னஞ்சல்" 
                  className="w-full bg-slate-800 border-none rounded-md px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:ring-2 focus:ring-[#DC2626] focus:outline-none"
                />
                <Button className="w-full bg-[#DC2626] hover:bg-red-700 text-white font-bold py-3 rounded-md transition-colors">
                  சந்தாதாரராகு
                </Button>
              </form>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© 2024 Trichy Insight. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* CSS Animation for Ticker */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}
