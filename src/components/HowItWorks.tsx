import { Lightbulb, CheckSquare, Wrench, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    title: 'Inspiration',
    description: 'Discover your entrepreneurial passion and identify problems worth solving.',
  },
  {
    icon: CheckSquare,
    title: 'Validation',
    description: 'Test your ideas with real users and validate market demand.',
  },
  {
    icon: Wrench,
    title: 'Build',
    description: 'Create your MVP with guidance from industry experts and mentors.',
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Take your startup to market and scale with confidence.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            How The Idea Company <span className="text-gray-500">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A proven 4-step process to transform your idea into a successful venture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-800 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/5 hover:border-gray-700 transition-all duration-500"
            >
              <div className="absolute top-4 right-4 text-6xl font-bold text-gray-800/50">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="relative mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="text-black" size={32} />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>

              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-white to-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 p-4 border border-gray-800 rounded-full bg-gray-900/50">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 border-2 border-gray-900"></div>
              ))}
            </div>
            <span className="text-gray-400">Join 2,000+ entrepreneurs in the program</span>
          </div>
        </div>
      </div>
    </section>
  );
}
