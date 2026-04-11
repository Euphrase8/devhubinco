import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight, Tag, TrendingUp, BookOpen, Users } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';
import SectionWrapper, { SectionHeader } from '@/components/ui/SectionWrapper';

const categories = ['All', 'Engineering', 'Mobile', 'Web', 'Infrastructure', 'Case Studies', 'Company'];

const blogPosts = [
  {
    slug: 'building-scalable-go-apis',
    title: 'Building Scalable REST APIs with Go and PostgreSQL',
    excerpt: 'A deep dive into how we architect high-performance backend systems using Go (Golang) that handle 10,000+ concurrent requests with 99.9% uptime.',
    category: 'Engineering',
    author: { name: 'Joachim Euphrase', role: 'Lead Engineer', initials: 'JE' },
    date: 'April 8, 2026',
    readTime: '8 min read',
    featured: true,
    tags: ['Go', 'PostgreSQL', 'REST API', 'Performance'],
  },
  {
    slug: 'react-native-deployment-africa',
    title: 'Deploying React Native Apps Across African Markets',
    excerpt: 'Key considerations for mobile app deployment in East Africa — from low-bandwidth optimization to localized payment gateway integration.',
    category: 'Mobile',
    author: { name: 'Kevin Mranda', role: 'Mobile Engineer', initials: 'KM' },
    date: 'April 3, 2026',
    readTime: '6 min read',
    featured: false,
    tags: ['React Native', 'Africa', 'Mobile', 'Optimization'],
  },
  {
    slug: 'docker-vps-hosting-guide',
    title: 'Production-Ready VPS Hosting with Docker & Nginx',
    excerpt: 'Step-by-step guide to our battle-tested VPS setup process — how we go from bare metal to a containerized, monitored production environment in under 2 hours.',
    category: 'Infrastructure',
    author: { name: 'Joachim Euphrase', role: 'Lead Engineer', initials: 'JE' },
    date: 'March 28, 2026',
    readTime: '12 min read',
    featured: false,
    tags: ['Docker', 'Nginx', 'VPS', 'Linux'],
  },
  {
    slug: 'next-js-seo-optimization',
    title: 'Advanced SEO Strategies for Next.js Applications',
    excerpt: 'How we consistently rank client websites in the top 3 results using structured data, Core Web Vitals optimization, and server-side rendering strategies.',
    category: 'Web',
    author: { name: 'Kevin Mranda', role: 'Full-Stack Engineer', initials: 'KM' },
    date: 'March 20, 2026',
    readTime: '7 min read',
    featured: false,
    tags: ['Next.js', 'SEO', 'Performance', 'React'],
  },
  {
    slug: 'ecommerce-platform-case-study',
    title: 'Case Study: Building a Multi-Vendor E-commerce Platform',
    excerpt: 'How we built a full-featured multi-vendor marketplace for a Tanzanian retailer — from architecture decisions to post-launch growth from 0 to 5,000 daily transactions.',
    category: 'Case Studies',
    author: { name: 'Joachim Euphrase', role: 'Lead Engineer', initials: 'JE' },
    date: 'March 12, 2026',
    readTime: '15 min read',
    featured: true,
    tags: ['E-commerce', 'Laravel', 'React', 'Case Study'],
  },
  {
    slug: 'devhub-2026-stack',
    title: 'DevHub Inc. 2026 Technology Stack — What We Use and Why',
    excerpt: 'An inside look at the frameworks, tools, and services powering every project we build — from frontend to CI/CD pipelines.',
    category: 'Company',
    author: { name: 'Kevin Mranda', role: 'CTO', initials: 'KM' },
    date: 'March 1, 2026',
    readTime: '5 min read',
    featured: false,
    tags: ['Tech Stack', 'Engineering', 'Company'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = blogPosts.filter(p => p.featured);
  const regular = filtered.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-background to-background" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
                The DevHub Blog
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground leading-tight">
                Engineering Insights &{' '}
                <span className="text-gradient-maroon">Industry Deep Dives</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Practical guides, case studies, and technical deep dives from the engineers
                building production-ready systems across Africa and beyond.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-8 mt-12"
            >
              {[
                { icon: BookOpen, label: 'Articles', value: '24+' },
                { icon: Users, label: 'Monthly Readers', value: '2,000+' },
                { icon: TrendingUp, label: 'Topics Covered', value: '7' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-devhub-maroon/10 border border-devhub-maroon/20">
                    <stat.icon className="w-4 h-4 text-devhub-maroon-glow" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="pb-12">
          <div className="container-wide">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-devhub-maroon-glow" />
              Featured Articles
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featured.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`} className="block group">
                    <div className="h-full card-elevated p-8 border border-devhub-maroon/20 hover:border-devhub-maroon/50 hover:-translate-y-1 transition-all duration-300">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 text-xs font-bold bg-devhub-maroon/15 text-devhub-maroon-glow border border-devhub-maroon/30 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-muted-foreground">FEATURED</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-devhub-maroon-glow transition-colors leading-tight">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center text-white text-xs font-bold">
                            {post.author.initials}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{post.author.name}</p>
                            <p className="text-xs text-muted-foreground">{post.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-devhub-maroon-glow font-semibold group-hover:gap-3 transition-all">
                          Read <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="py-8 sticky top-20 z-20 bg-background/80 backdrop-blur-xl border-y border-border/30">
          <div className="container-wide">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/30 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-devhub-maroon/50 transition-colors"
                />
              </div>
              {/* Categories */}
              <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeCategory === cat
                        ? 'bg-devhub-maroon text-white'
                        : 'bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* All Posts */}
        <section className="py-16">
          <div className="container-wide">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No articles found</h3>
                <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map(post => (
                  <motion.div key={post.slug} variants={itemVariants}>
                    <Link to={`/blog/${post.slug}`} className="block group h-full">
                      <div className="h-full card-elevated p-6 hover:border-devhub-maroon/30 hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center gap-2 mb-4">
                          <span className="px-2.5 py-0.5 text-[10px] font-bold bg-muted/40 text-muted-foreground border border-border/30 rounded-full uppercase tracking-wide">
                            {post.category}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-devhub-maroon-glow transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {post.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 bg-devhub-navy border border-border/30 rounded text-muted-foreground">
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-border/30 mt-auto">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center text-white text-[10px] font-bold">
                              {post.author.initials}
                            </div>
                            <span className="text-xs text-muted-foreground">{post.author.name}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <SectionWrapper navy pattern="grid">
          <div className="text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
                Stay Updated
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Get Engineering Insights <span className="text-gradient-maroon">Delivered</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Join 2,000+ developers and founders who receive our engineering newsletter weekly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-xl bg-muted/30 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-devhub-maroon/50"
                />
                <button className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold text-white whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}
