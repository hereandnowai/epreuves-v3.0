import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="w-full px-6 lg:px-12 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20V3.0%20-%20logo%20alone.png" 
              alt="HN Logo" 
              className="h-8 lg:h-10 w-auto"
            />
            <span className="text-lg lg:text-xl font-bold tracking-tight text-slate-900">Epreuves</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-[#D80621] transition-colors">Exams</a>
            <a href="#" className="hover:text-[#D80621] transition-colors">Resources</a>
            <a href="#" className="hover:text-[#D80621] transition-colors">Support</a>
            <button 
              onClick={() => navigate('/login')}
              className="bg-[#D80621] text-white px-6 py-2.5 rounded-full hover:bg-red-700 transition-all shadow-sm active:scale-95 font-bold"
            >
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 py-6 px-6 flex flex-col gap-6 shadow-xl animate-in slide-in-from-top duration-300">
            <a href="#" className="text-lg font-medium text-slate-600 hover:text-[#D80621]">Exams</a>
            <a href="#" className="text-lg font-medium text-slate-600 hover:text-[#D80621]">Resources</a>
            <a href="#" className="text-lg font-medium text-slate-600 hover:text-[#D80621]">Support</a>
            <button 
              onClick={() => navigate('/login')}
              className="bg-[#D80621] text-white px-6 py-4 rounded-xl font-bold text-center"
            >
              Sign In
            </button>
          </div>
        )}
      </nav>

      <main className="w-full">
        {/* Hero Section */}
        <section className="py-12 lg:py-32 px-6 lg:px-12">
          <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="inline-block px-4 py-1.5 rounded-full bg-[#D80621]/10 text-[#D80621] text-xs lg:text-sm font-bold mb-6 lg:mb-8 uppercase tracking-wide">
                Ace Your Language Exam
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6 lg:mb-8">
                Master your French <br />
                <span className="text-[#D80621]">with AI Precision.</span>
              </h1>
              <p className="text-base lg:text-xl text-slate-600 mb-8 lg:mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Experience the next generation of language assessment. Epreuves combines expert pedagogy with advanced AI to provide instant, accurate, and actionable feedback.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-[#D80621] text-white px-8 lg:px-10 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-500/20 active:scale-95"
                >
                  Start Assessment
                </button>
                <button className="bg-white text-slate-900 border border-slate-200 px-8 lg:px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all active:scale-95">
                  View Sample Exam
                </button>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
              <div className="bg-white p-4 lg:p-8 rounded-[2rem] lg:rounded-[3rem] shadow-2xl border border-slate-100 w-full max-w-2xl transform hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20Logo%20%26%20name%20V3.0%20-%202021%20-%20version%20RR.png" 
                  alt="HN Full Logo" 
                  className="w-full rounded-xl lg:rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 lg:py-24 border-t border-slate-100 px-6 lg:px-12">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4 lg:mb-6">Comprehensive Evaluation</h2>
            <p className="text-slate-500 max-w-3xl mx-auto text-base lg:text-xl">Our platform covers all four pillars of the DELF B1 exam using state-of-the-art technology.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12">
            {[
              { title: 'Oral Comprehension', desc: 'High-fidelity audio assessments with instant MCQ grading.', icon: '🎧' },
              { title: 'Written Production', desc: 'AI-driven essay analysis with technical highlighting.', icon: '✍️' },
              { title: 'Oral Production', desc: 'Interactive voice bot for real-time speaking practice.', icon: '🗣️' },
              { title: 'Written Comprehension', desc: 'Advanced text analysis and comprehension tracking.', icon: '📖' }
            ].map((feature, i) => (
              <div key={i} className="p-8 lg:p-12 rounded-[2rem] lg:rounded-[2.5rem] bg-white border border-slate-100 hover:border-[#D80621]/30 hover:shadow-2xl transition-all group">
                <div className="text-4xl lg:text-5xl mb-6 lg:mb-8 group-hover:scale-110 transition-transform inline-block">{feature.icon}</div>
                <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3 lg:mb-4">{feature.title}</h3>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#D80621] text-white pt-16 lg:pt-24 pb-12 mt-12 lg:mt-20">
        <div className="w-full px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 lg:gap-16 mb-16 lg:mb-20">
            <div className="max-w-md">
              <div className="flex items-center gap-3 mb-6 lg:mb-8">
                <img 
                  src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20V3.0%20-%20logo%20alone.png" 
                  alt="HN Logo" 
                  className="h-8 lg:h-10 w-auto brightness-0 invert"
                />
                <span className="text-2xl lg:text-3xl font-bold tracking-tight">Epreuves</span>
              </div>
              <p className="text-white/80 text-base lg:text-lg leading-relaxed">
                Empowering language learners through innovative technology and expert instruction.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-24">
              <div>
                <h4 className="font-bold mb-6 lg:mb-8 text-xs lg:text-sm uppercase tracking-widest text-white/60">Platform</h4>
                <ul className="space-y-3 lg:space-y-4 text-base lg:text-lg text-white/80">
                  <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Exams</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Results</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 lg:mb-8 text-xs lg:text-sm uppercase tracking-widest text-white/60">Company</h4>
                <ul className="space-y-3 lg:space-y-4 text-base lg:text-lg text-white/80">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-8 lg:pt-10 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6 lg:gap-8 text-xs lg:text-base text-white/60 font-medium text-center md:text-left">
            <p>© 2025 HERE AND NOW - The Language Institute. All rights reserved.</p>
            <p className="italic">Language Learning is a Journey</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
