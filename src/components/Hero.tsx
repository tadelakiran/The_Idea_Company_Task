import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-4 py-2 border border-gray-700 rounded-full text-sm text-gray-400 animate-fade-in">
          School of Entrepreneurs
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
          Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Ideas</span> Become
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Entrepreneurs</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Transform your vision into reality. Learn, build, and launch with the world's most innovative entrepreneurship program.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 flex items-center gap-2">
            Start Your Journey
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          <button className="px-8 py-4 border-2 border-gray-600 text-white font-semibold rounded-lg hover:bg-gray-900 hover:border-gray-500 transition-all duration-300 flex items-center gap-2">
            <Play size={20} />
            Watch Video
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-6 border border-gray-800 rounded-xl bg-gray-900/30 backdrop-blur-sm hover:border-gray-700 transition-all duration-300">
            <div className="text-4xl font-bold mb-2">500+</div>
            <div className="text-gray-400">Startups Launched</div>
          </div>
          <div className="p-6 border border-gray-800 rounded-xl bg-gray-900/30 backdrop-blur-sm hover:border-gray-700 transition-all duration-300">
            <div className="text-4xl font-bold mb-2">$50M+</div>
            <div className="text-gray-400">Funding Raised</div>
          </div>
          <div className="p-6 border border-gray-800 rounded-xl bg-gray-900/30 backdrop-blur-sm hover:border-gray-700 transition-all duration-300">
            <div className="text-4xl font-bold mb-2">95%</div>
            <div className="text-gray-400">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
