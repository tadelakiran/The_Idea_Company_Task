import { TrendingUp, Users, Sparkles, Clock } from 'lucide-react';

const ideas = [
  {
    title: 'AI-Powered Study Assistant',
    description: 'Personalized learning platform that adapts to individual student needs',
    status: 'In Development',
    team: 4,
    progress: 75,
  },
  {
    title: 'Sustainable Fashion Marketplace',
    description: 'Connect eco-conscious consumers with sustainable fashion brands',
    status: 'Launched',
    team: 6,
    progress: 100,
  },
  {
    title: 'Local Food Delivery Network',
    description: 'Hyperlocal delivery service supporting neighborhood restaurants',
    status: 'Validation',
    team: 3,
    progress: 40,
  },
  {
    title: 'Remote Team Collaboration Tool',
    description: 'Next-gen virtual workspace for distributed teams',
    status: 'In Development',
    team: 5,
    progress: 60,
  },
  {
    title: 'Mental Health Support App',
    description: 'Anonymous peer support and professional guidance platform',
    status: 'Launched',
    team: 7,
    progress: 100,
  },
  {
    title: 'Smart Home Energy Manager',
    description: 'IoT solution for optimizing household energy consumption',
    status: 'Validation',
    team: 4,
    progress: 30,
  },
];

const statusColors: Record<string, string> = {
  'Launched': 'bg-green-900/50 text-green-400 border-green-800',
  'In Development': 'bg-blue-900/50 text-blue-400 border-blue-800',
  'Validation': 'bg-yellow-900/50 text-yellow-400 border-yellow-800',
};

export default function IdeasLab() {
  return (
    <section id="ideas-lab" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 border border-gray-800 rounded-full bg-gray-900/50">
            <Sparkles size={16} className="text-gray-400" />
            <span className="text-gray-400 text-sm">Live Innovation Hub</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            The <span className="text-gray-500">Ideas Lab</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real projects being built by our community of entrepreneurs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea, index) => (
            <div
              key={index}
              className="group relative p-6 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl hover:rotate-1 hover:scale-105 hover:border-gray-700 hover:shadow-2xl hover:shadow-white/5 transition-all duration-500 cursor-pointer"
            >
              <div className="absolute top-4 right-4">
                <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[idea.status]}`}>
                  {idea.status}
                </div>
              </div>

              <div className="mb-4 pt-8">
                <h3 className="text-xl font-bold mb-2 group-hover:text-gray-300 transition-colors">
                  {idea.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {idea.description}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Users size={16} />
                    <span>{idea.team} members</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <TrendingUp size={16} />
                    <span>{idea.progress}%</span>
                  </div>
                </div>

                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-white to-gray-500 rounded-full transition-all duration-1000"
                    style={{ width: `${idea.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-4 border-2 border-gray-700 text-white font-semibold rounded-xl hover:bg-gray-900 hover:border-gray-600 transition-all duration-300 inline-flex items-center gap-2">
            <Clock size={20} />
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
