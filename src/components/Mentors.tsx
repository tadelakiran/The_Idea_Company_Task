import { Linkedin, Twitter } from 'lucide-react';

const mentors = [
  {
    name: 'Sarah Chen',
    role: 'Serial Entrepreneur',
    expertise: 'SaaS & AI',
    companies: '3 exits',
  },
  {
    name: 'Marcus Williams',
    role: 'Venture Capitalist',
    expertise: 'Early-stage funding',
    companies: '$200M invested',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Growth Strategist',
    expertise: 'Growth & Marketing',
    companies: '50+ startups',
  },
  {
    name: 'David Park',
    role: 'Tech Founder',
    expertise: 'Product & Engineering',
    companies: '2 IPOs',
  },
  {
    name: 'Priya Sharma',
    role: 'Design Leader',
    expertise: 'UX & Product Design',
    companies: 'Ex-Google, Apple',
  },
  {
    name: 'James Mitchell',
    role: 'Operations Expert',
    expertise: 'Scaling & Operations',
    companies: '10+ unicorns',
  },
];

export default function Mentors() {
  return (
    <section id="mentors" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            World-Class <span className="text-gray-500">Mentors</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Learn from entrepreneurs and investors who've been there, done that
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors.map((mentor, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl hover:border-gray-700 transition-all duration-500">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-4xl font-bold text-gray-400 group-hover:scale-110 transition-transform duration-500">
                      {mentor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                  </div>

                  <h3 className="text-2xl font-bold mb-1">{mentor.name}</h3>
                  <div className="text-gray-400 mb-1">{mentor.role}</div>
                  <div className="text-sm text-gray-500 mb-3">{mentor.expertise}</div>

                  <div className="inline-block px-4 py-1 bg-gray-800 rounded-full text-sm text-gray-300 mb-6">
                    {mentor.companies}
                  </div>

                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gray-800 hover:border-gray-600 transition-all duration-300">
                      <Linkedin size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gray-800 hover:border-gray-600 transition-all duration-300">
                      <Twitter size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Want to become a mentor?</p>
          <button className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300">
            Apply to Mentor
          </button>
        </div>
      </div>
    </section>
  );
}
