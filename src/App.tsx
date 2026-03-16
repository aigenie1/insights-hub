import { motion } from 'motion/react';
import { Newspaper, TrendingUp, Clock, User, Share2, Bookmark, ChevronRight, Search, Bell, Menu } from 'lucide-react';
import AdUnit from './components/AdUnit';

const ARTICLES = [
  {
    id: 1,
    title: "The Future of Sustainable Architecture in Urban Environments",
    excerpt: "How modern cities are adapting to climate change through innovative building designs and green spaces.",
    author: "Elena Vance",
    date: "Mar 15, 2026",
    category: "Architecture",
    readTime: "6 min read",
    image: "https://picsum.photos/seed/arch/800/450"
  },
  {
    id: 2,
    title: "Understanding the Impact of Quantum Computing on Cybersecurity",
    excerpt: "As quantum processors become more powerful, our traditional encryption methods face unprecedented challenges.",
    author: "Marcus Thorne",
    date: "Mar 14, 2026",
    category: "Technology",
    readTime: "8 min read",
    image: "https://picsum.photos/seed/tech/800/450"
  },
  {
    id: 3,
    title: "The Renaissance of Analog Photography in a Digital Age",
    excerpt: "Why Gen Z is turning back to film cameras and the unique aesthetic that digital filters can't quite replicate.",
    author: "Sarah Jenkins",
    date: "Mar 12, 2026",
    category: "Culture",
    readTime: "5 min read",
    image: "https://picsum.photos/seed/photo/800/450"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                <Newspaper size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">InsightHub</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#" className="hover:text-indigo-600 transition-colors">Technology</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Culture</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Architecture</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Science</a>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <Search size={20} />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <Bell size={20} />
              </button>
              <button className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <Menu size={20} />
              </button>
              <div className="hidden md:block w-8 h-8 rounded-full bg-slate-200 border border-slate-300"></div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Header Ad */}
        <AdUnit slot="1234567890" className="mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="text-indigo-600" size={24} />
                Featured Stories
              </h2>
              <button className="text-sm font-semibold text-indigo-600 flex items-center gap-1 hover:underline">
                View all <ChevronRight size={16} />
              </button>
            </div>

            <div className="space-y-12">
              {ARTICLES.map((article, index) => (
                <motion.article 
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="overflow-hidden rounded-2xl aspect-video bg-slate-200">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                          {article.category}
                        </span>
                        <span className="text-slate-400 text-xs flex items-center gap-1">
                          <Clock size={12} /> {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-600 transition-colors leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-slate-600 mb-4 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center">
                            <User size={14} className="text-slate-500" />
                          </div>
                          <span className="text-sm font-medium text-slate-700">{article.author}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                            <Bookmark size={18} />
                          </button>
                          <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                            <Share2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* In-feed Ad */}
            <AdUnit slot="0987654321" className="mt-12" />
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold mb-4">Newsletter</h3>
              <p className="text-sm text-slate-600 mb-6">
                Get the latest insights delivered straight to your inbox every Monday.
              </p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
                <button className="w-full bg-indigo-600 text-white font-bold py-2.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Sidebar Ad */}
            <AdUnit slot="1122334455" format="rectangle" />

            <div>
              <h3 className="text-lg font-bold mb-6">Popular Categories</h3>
              <div className="flex flex-wrap gap-2">
                {['Technology', 'Science', 'Design', 'Business', 'Culture', 'Health', 'Travel'].map(cat => (
                  <button key={cat} className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium hover:border-indigo-500 hover:text-indigo-600 transition-all">
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <Newspaper size={20} />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">InsightHub</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-indigo-600">About</a>
              <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600">Contact</a>
            </div>
            <p className="text-sm text-slate-400">
              &copy; 2026 InsightHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
