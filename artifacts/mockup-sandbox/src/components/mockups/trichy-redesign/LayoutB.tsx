import React from "react";
import { Search, Menu, User, ChevronRight, Clock, MapPin, TrendingUp } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";

export function LayoutB() {
  const currentDate = new Date().toLocaleDateString("ta-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Top Bar */}
      <div className="bg-red-600 text-white py-1.5 px-4 text-xs font-medium flex flex-col sm:flex-row justify-between items-center z-50 relative">
        <div className="flex items-center space-x-3 mb-2 sm:mb-0">
          <span className="bg-white text-red-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider animate-pulse">
            Breaking
          </span>
          <span className="truncate max-w-[300px] sm:max-w-md">
            திருச்சியில் புதிய பேருந்து நிலையம் திறப்பு விழா: முதல்வர் மு.க.ஸ்டாலின் பங்கேற்பு
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span>{currentDate}</span>
          <div className="hidden sm:flex space-x-3 border-l border-red-500 pl-4">
            <a href="#" className="hover:text-red-200 transition-colors">Facebook</a>
            <a href="#" className="hover:text-red-200 transition-colors">Twitter</a>
            <a href="#" className="hover:text-red-200 transition-colors">YouTube</a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-slate-200 sticky top-0 bg-white z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center text-white font-black text-2xl tracking-tighter">
              T
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-slate-900 tracking-tight leading-none">TRICHY INSIGHT</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-tight">Digital News Platform</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="hidden md:flex items-center gap-6 font-bold text-sm">
            <a href="#" className="text-red-600 border-b-2 border-red-600 pb-1">முகப்பு</a>
            <a href="#" className="hover:text-red-600 transition-colors">செய்திகள்</a>
            <a href="#" className="hover:text-red-600 transition-colors">குடிமை</a>
            <a href="#" className="hover:text-red-600 transition-colors">அரசியல்</a>
            <a href="#" className="hover:text-red-600 transition-colors">விளையாட்டு</a>
            <a href="#" className="hover:text-red-600 transition-colors">பொழுதுபோக்கு</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex relative">
              <Input 
                type="search" 
                placeholder="Search news..." 
                className="w-48 h-9 pl-9 bg-slate-50 border-slate-200 text-sm focus-visible:ring-red-600"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
            <Button variant="ghost" size="icon" className="sm:hidden">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="outline" className="hidden sm:flex h-9 border-slate-200 hover:bg-slate-50 gap-2 font-medium">
              <User className="h-4 w-4" />
              <span>Login</span>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Featured Story (Left 60%) */}
            <div className="lg:col-span-7 xl:col-span-8 group cursor-pointer relative overflow-hidden rounded-xl">
              <div className="aspect-[16/9] w-full bg-slate-100 relative">
                <img 
                  src="/__mockup/images/news-1.jpg" 
                  alt="Featured news" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1596404558509-f9c3ffeb4f15?w=800&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-white">
                <Badge className="bg-red-600 hover:bg-red-700 mb-3 border-none rounded-sm px-2.5 py-0.5 text-xs font-bold uppercase">
                  முக்கிய செய்தி
                </Badge>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-3">
                  திருச்சி மாநகராட்சியில் புதிய சாலைப் பணிகள்: 50 கோடி ஒதுக்கீடு செய்து அரசு உத்தரவு
                </h1>
                <p className="text-slate-200 line-clamp-2 text-sm md:text-base hidden sm:block max-w-3xl mb-4">
                  பொதுமக்களின் நீண்ட கால கோரிக்கையை ஏற்று திருச்சியின் முக்கிய பகுதிகளில் பழுதடைந்த சாலைகளை சீரமைக்க தமிழக அரசு சிறப்பு நிதி ஒதுக்கீடு செய்துள்ளது.
                </p>
                <div className="flex items-center gap-4 text-xs font-medium text-slate-300">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 2 hours ago</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> திருச்சி மாநகரம்</span>
                </div>
              </div>
            </div>

            {/* Smaller Stories Stack (Right 40%) */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4">
              <h2 className="text-lg font-bold border-b-2 border-slate-100 pb-2 flex items-center justify-between">
                <span>டிரெண்டிங் செய்திகள்</span>
                <TrendingUp className="w-5 h-5 text-red-600" />
              </h2>
              
              <div className="flex flex-col gap-4 h-full">
                {[
                  {
                    id: 2,
                    tag: "அரசியல்",
                    title: "திருச்சி எம்பி தேர்தல் களம்: முன்னணி தலைவர்கள் முகாமிட்டு தீவிர பிரச்சாரம்",
                    time: "4 hours ago",
                    img: "news-2.jpg"
                  },
                  {
                    id: 3,
                    tag: "விளையாட்டு",
                    title: "மாநில அளவிலான கபடி போட்டியில் திருச்சி அணி சாம்பியன் பட்டம் வென்றது",
                    time: "6 hours ago",
                    img: "news-3.jpg"
                  },
                  {
                    id: 4,
                    tag: "பண்பாடு",
                    title: "ஸ்ரீரங்கம் கோயிலில் வைகுண்ட ஏகாதசி விழா தொடக்கம்: ஆயிரக்கணக்கான பக்தர்கள் சாமி தரிசனம்",
                    time: "10 hours ago",
                    img: "news-4.jpg"
                  }
                ].map((story) => (
                  <div key={story.id} className="group flex gap-4 cursor-pointer">
                    <div className="w-1/3 aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                      <img 
                        src={`/__mockup/images/${story.img}`}
                        alt={story.title} 
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.src = `https://images.unsplash.com/photo-1596404558509-f9c3ffeb4f15?w=400&q=80`;
                        }}
                      />
                    </div>
                    <div className="w-2/3 flex flex-col justify-center">
                      <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-1">
                        {story.tag}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold leading-snug group-hover:text-red-600 transition-colors line-clamp-3 mb-2">
                        {story.title}
                      </h3>
                      <span className="text-xs text-slate-500 flex items-center gap-1 mt-auto">
                        <Clock className="w-3 h-3" /> {story.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </section>

        {/* Latest News Grid Section */}
        <section className="bg-slate-50 py-12 border-y border-slate-100">
          <div className="container mx-auto px-4">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">சமீப்கிய செய்திகள்</h2>
                <p className="text-slate-500 text-sm">திருச்சியின் அனைத்து செய்திகளும் உடனுக்குடன்</p>
              </div>
              
              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-red-600 hover:bg-red-700 cursor-pointer px-3 py-1 text-sm font-medium">All</Badge>
                <Badge variant="outline" className="bg-white hover:bg-slate-100 cursor-pointer px-3 py-1 text-sm font-medium text-slate-700">செய்திகள்</Badge>
                <Badge variant="outline" className="bg-white hover:bg-slate-100 cursor-pointer px-3 py-1 text-sm font-medium text-slate-700">குடிமை</Badge>
                <Badge variant="outline" className="bg-white hover:bg-slate-100 cursor-pointer px-3 py-1 text-sm font-medium text-slate-700">அரசியல்</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 1,
                  tag: "கல்வி",
                  title: "அரசு பள்ளிகளில் மாணவர் சேர்க்கை அதிகரிப்பு: கல்வித்துறை அதிகாரிகள் மகிழ்ச்சி",
                  excerpt: "நடப்பு கல்வியாண்டில் திருச்சி மாவட்டத்தில் உள்ள அரசுப் பள்ளிகளில் மாணவர் சேர்க்கை 20% அதிகரித்துள்ளது.",
                  time: "1 hour ago",
                  img: "news-5.jpg"
                },
                {
                  id: 2,
                  tag: "குடிமை",
                  title: "காவேரி பாலத்தில் பராமரிப்பு பணிகள்: போக்குவரத்து மாற்றம்",
                  excerpt: "ஸ்ரீரங்கம் மற்றும் திருச்சி மாநகரத்தை இணைக்கும் காவேரி பாலத்தில் பராமரிப்பு பணிகள் நடைபெறுவதால் வாகனங்கள் மாற்றுப் பாதையில் செல்ல அறிவுறுத்தல்.",
                  time: "3 hours ago",
                  img: "news-1.jpg"
                },
                {
                  id: 3,
                  tag: "வானிலை",
                  title: "திருச்சியில் அடுத்த 2 நாட்களுக்கு லேசான மழைக்கு வாய்ப்பு: வானிலை ஆய்வு மையம்",
                  excerpt: "வெப்பச்சலனம் காரணமாக திருச்சிராப்பள்ளி மற்றும் அதனை சுற்றியுள்ள பகுதிகளில் மிதமான மழை பெய்யக்கூடும்.",
                  time: "5 hours ago",
                  img: "news-2.jpg"
                },
                {
                  id: 4,
                  tag: "வணிகம்",
                  title: "காந்தி மார்க்கெட்டில் காய்கறி விலைகள் சரிவு: பொதுமக்கள் நிம்மதி",
                  excerpt: "கடந்த சில வாரங்களாக உச்சத்தில் இருந்த தக்காளி மற்றும் சின்ன வெங்காயத்தின் விலை கணிசமாக குறைந்துள்ளது.",
                  time: "7 hours ago",
                  img: "news-4.jpg"
                }
              ].map((item) => (
                <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-md transition-all">
                  <div className="aspect-[3/2] overflow-hidden bg-slate-100 relative">
                    <img 
                      src={`/__mockup/images/${item.img}`} 
                      alt={item.title} 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = `https://images.unsplash.com/photo-1596404558509-f9c3ffeb4f15?w=600&q=80`;
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-2 py-1 rounded">
                      {item.tag}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col h-[200px]">
                    <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-500 mt-auto pt-4 border-t border-slate-100">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {item.time}</span>
                      <span className="font-medium text-red-600 group-hover:underline flex items-center">Read <ChevronRight className="w-3 h-3 ml-0.5" /></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 text-center">
              <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100 px-8">
                View All News
              </Button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-black text-xl tracking-tighter">
                  T
                </div>
                <span className="text-lg font-black text-slate-900 tracking-tight leading-none">TRICHY INSIGHT</span>
              </div>
              <p className="text-slate-600 text-sm mb-6 max-w-sm leading-relaxed">
                Trichy Insight is the premier digital news platform for Tiruchirappalli district, delivering accurate, unbiased, and hyper-local Tamil news round the clock.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors">FB</div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors">TW</div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors">IG</div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors">YT</div>
              </div>
            </div>
            
            {/* Links Columns */}
            <div>
              <h4 className="font-bold text-slate-900 mb-4 uppercase text-sm tracking-wider">பிரிவுகள்</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><a href="#" className="hover:text-red-600 transition-colors">செய்திகள்</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">குடிமை</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">அரசியல்</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">விளையாட்டு</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">சினிமா</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4 uppercase text-sm tracking-wider">நிறுவனம்</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><a href="#" className="hover:text-red-600 transition-colors">எங்களை பற்றி</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">தொடர்புக்கு</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">விளம்பரம் செய்ய</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">பணியிடங்கள்</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4 uppercase text-sm tracking-wider">சட்டரீதியான</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><a href="#" className="hover:text-red-600 transition-colors">பயன்பாட்டு விதிமுறைகள்</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">தனியுரிமை கொள்கை</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">குக்கீ கொள்கை</a></li>
              </ul>
            </div>
            
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Trichy Insight. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
              <span>Made in Trichy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
