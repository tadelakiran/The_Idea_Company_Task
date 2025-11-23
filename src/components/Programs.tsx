import { ArrowRight, Zap, Building2, Flame } from 'lucide-react';

const programs = [
  {
    icon: Zap,
    title: 'Idea Mastery',
    duration: '4 Weeks',
    description: 'Master the fundamentals of ideation, problem-solving, and entrepreneurial thinking.',
    features: ['Idea generation frameworks', 'Market research techniques', 'Customer discovery', 'Pitch fundamentals'],
  },
  {
    icon: Building2,
    title: 'Startup Foundation',
    duration: '12 Weeks',
    description: 'Build your startup from the ground up with expert guidance and hands-on support.',
    features: ['MVP development', 'Business model design', 'Team building', 'Funding strategies'],
    featured: true,
  },
  {
    icon: Flame,
    title: 'Innovation Bootcamp',
    duration: '8 Weeks',
    description: 'Intensive program for rapid prototyping and launching innovative products.',
    features: ['Rapid prototyping', 'Growth hacking', 'Investor pitching', 'Go-to-market strategy'],
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gray-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Our <span className="text-gray-500">Programs</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Tailored learning paths for every stage of your entrepreneurial journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`group relative p-8 bg-gradient-to-br from-gray-900 to-black border rounded-3xl hover:scale-105 transition-all duration-500 ${
                program.featured
                  ? 'border-white lg:-translate-y-4 shadow-2xl shadow-white/10'
                  : 'border-gray-800 hover:border-gray-700'
              }`}
            >
              {program.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-sm font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  program.featured ? 'bg-white' : 'bg-gray-800'
                } group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon className={program.featured ? 'text-black' : 'text-white'} size={28} />
                </div>
              </div>

              <div className="mb-2 text-sm text-gray-500 font-semibold tracking-wide">
                {program.duration}
              </div>

              <h3 className="text-3xl font-bold mb-4">{program.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{program.description}</p>

              <ul className="space-y-3 mb-8">
                {program.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                program.featured
                  ? 'bg-white text-black hover:bg-gray-200'
                  : 'border-2 border-gray-700 text-white hover:bg-gray-900 hover:border-gray-600'
              }`}>
                Enroll Now
                <ArrowRight size={18} />
              </button>

              <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
                program.featured ? 'shadow-[0_0_50px_rgba(255,255,255,0.2)]' : 'shadow-[0_0_30px_rgba(255,255,255,0.1)]'
              }`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
