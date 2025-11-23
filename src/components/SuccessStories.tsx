import { Quote, TrendingUp, DollarSign, Users } from 'lucide-react';

const stories = [
  {
    year: '2023',
    founder: 'Alex Thompson',
    company: 'TechFlow',
    achievement: 'Raised $2M seed round',
    quote: 'The Idea Company gave me the framework and confidence to turn my concept into a fundable startup.',
    metrics: { funding: '$2M', users: '10K+', growth: '300%' },
  },
  {
    year: '2023',
    founder: 'Maya Patel',
    company: 'EcoCart',
    achievement: 'Acquired by major retailer',
    quote: 'From idea to acquisition in 18 months. The mentorship and network here are unmatched.',
    metrics: { funding: 'Acquired', users: '50K+', growth: '500%' },
  },
  {
    year: '2024',
    founder: 'Jordan Lee',
    company: 'HealthSync',
    achievement: 'Reached 100K users',
    quote: 'The validation process saved me months of building the wrong thing. Now we are scaling fast.',
    metrics: { funding: '$1.5M', users: '100K+', growth: '400%' },
  },
  {
    year: '2024',
    founder: 'Sophie Martin',
    company: 'CreatorHub',
    achievement: 'Profitable in 6 months',
    quote: 'I learned how to build a sustainable business, not just chase funding. Best decision ever.',
    metrics: { funding: 'Bootstrapped', users: '25K+', growth: '250%' },
  },
];

export default function SuccessStories() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Success <span className="text-gray-500">Stories</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real entrepreneurs, real results, real impact
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gray-800 via-gray-700 to-gray-800 hidden lg:block"></div>

          <div className="space-y-12">
            {stories.map((story, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className="lg:w-1/2 flex justify-center items-center">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-white/5 rounded-full blur-2xl"></div>
                    <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-gray-800 to-black border-4 border-gray-700 flex items-center justify-center">
                      <span className="text-4xl lg:text-5xl font-bold text-gray-400">{story.year}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <div className="group p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl hover:border-gray-700 hover:shadow-2xl hover:shadow-white/5 transition-all duration-500">
                    <div className="flex items-start gap-4 mb-4">
                      <Quote className="text-gray-600 flex-shrink-0" size={24} />
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{story.founder}</h3>
                        <div className="text-gray-400 mb-2">{story.company}</div>
                        <div className="inline-block px-4 py-1 bg-gradient-to-r from-white/10 to-transparent rounded-full text-sm font-semibold text-white mb-4">
                          {story.achievement}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 italic mb-6 leading-relaxed">
                      "{story.quote}"
                    </p>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                          <DollarSign size={14} />
                          <span>Funding</span>
                        </div>
                        <div className="font-bold text-white">{story.metrics.funding}</div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                          <Users size={14} />
                          <span>Users</span>
                        </div>
                        <div className="font-bold text-white">{story.metrics.users}</div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                          <TrendingUp size={14} />
                          <span>Growth</span>
                        </div>
                        <div className="font-bold text-white">{story.metrics.growth}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Join hundreds of entrepreneurs who have transformed their ideas into thriving businesses
          </p>
          <button className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300">
            Start Your Journey Today
          </button>
        </div>
      </div>
    </section>
  );
}
