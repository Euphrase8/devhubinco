import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, ArrowRight, Share2, Twitter, Linkedin } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CodeBlock from '@/components/ui/CodeBlock';

const posts: Record<string, {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: { name: string; role: string; initials: string; bio: string };
  date: string;
  readTime: string;
  tags: string[];
  content: { type: 'heading' | 'paragraph' | 'code' | 'list' | 'callout'; text?: string; items?: string[]; language?: string; variant?: string }[];
}> = {
  'building-scalable-go-apis': {
    slug: 'building-scalable-go-apis',
    title: 'Building Scalable REST APIs with Go and PostgreSQL',
    excerpt: 'A deep dive into how we architect high-performance backend systems using Go (Golang) that handle 10,000+ concurrent requests with 99.9% uptime.',
    category: 'Engineering',
    author: { name: 'Joachim Euphrase', role: 'Lead Engineer', initials: 'JE', bio: 'Full-stack engineer with 6+ years building production systems. Specializes in Go, React, and cloud infrastructure.' },
    date: 'April 8, 2026',
    readTime: '8 min read',
    tags: ['Go', 'PostgreSQL', 'REST API', 'Performance'],
    content: [
      { type: 'paragraph', text: 'At DevHub Inc., we build backend systems that need to handle thousands of concurrent requests from day one. Go (Golang) has become our primary language for API development because of its exceptional concurrency model, low memory footprint, and execution speed.' },
      { type: 'heading', text: 'Why Go for API Development?' },
      { type: 'paragraph', text: 'Go\'s goroutines make it trivial to handle concurrent requests without the overhead of traditional threading models. A single Go server can handle tens of thousands of simultaneous connections with minimal memory usage — critical for cost-efficient scaling on VPS infrastructure.' },
      { type: 'list', items: ['Goroutines: Lightweight concurrency primitives (2KB stack vs 1MB for OS threads)', 'Strong typing: Catch errors at compile time, not in production', 'Built-in HTTP server: No framework required for basic APIs', 'Fast compilation: Sub-second builds for rapid iteration'] },
      { type: 'heading', text: 'Project Structure We Use' },
      { type: 'code', language: 'bash', text: `api/
├── cmd/
│   └── server/
│       └── main.go
├── internal/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── services/
│   └── dto/
├── pkg/
│   └── database/
└── docker-compose.yml` },
      { type: 'heading', text: 'Database Connection Pool Configuration' },
      { type: 'paragraph', text: 'Proper database connection pooling is critical. We configure PostgreSQL connections carefully based on expected load:' },
      { type: 'code', language: 'go', text: `func NewDB(dsn string) (*sql.DB, error) {
    db, err := sql.Open("postgres", dsn)
    if err != nil {
        return nil, err
    }
    
    // Tune connection pool for production
    db.SetMaxOpenConns(25)
    db.SetMaxIdleConns(25)
    db.SetConnMaxLifetime(5 * time.Minute)
    
    if err := db.Ping(); err != nil {
        return nil, err
    }
    return db, nil
}` },
      { type: 'callout', variant: 'tip', text: 'Always benchmark your connection pool settings under realistic load. A pool too small causes connection queuing; too large exhausts PostgreSQL\'s max_connections limit.' },
      { type: 'heading', text: 'Middleware Stack' },
      { type: 'paragraph', text: 'We wrap all routes with a consistent middleware chain handling authentication, logging, CORS, rate limiting, and panic recovery.' },
      { type: 'code', language: 'go', text: `func SetupRouter(h *handlers.Handler) http.Handler {
    mux := http.NewServeMux()
    
    // Register routes
    mux.HandleFunc("GET /health", h.HealthCheck)
    mux.HandleFunc("POST /api/v1/auth/login", h.Login)
    mux.HandleFunc("GET /api/v1/users", middleware.Auth(h.GetUsers))
    
    // Apply global middleware
    return middleware.Chain(mux,
        middleware.Logger,
        middleware.CORS,
        middleware.RateLimit(100),
        middleware.Recovery,
    )
}` },
      { type: 'heading', text: 'Results in Production' },
      { type: 'paragraph', text: 'A recent client API we built in Go handles 8,000 req/s on a single $24/month VPS — a 10x improvement over the prior Node.js implementation at 1/3 the cost.' },
    ],
  },
  'docker-vps-hosting-guide': {
    slug: 'docker-vps-hosting-guide',
    title: 'Production-Ready VPS Hosting with Docker & Nginx',
    excerpt: 'Step-by-step guide to our battle-tested VPS setup process — from bare metal to containerized production in under 2 hours.',
    category: 'Infrastructure',
    author: { name: 'Joachim Euphrase', role: 'Lead Engineer', initials: 'JE', bio: 'Full-stack engineer with 6+ years building production systems.' },
    date: 'March 28, 2026',
    readTime: '12 min read',
    tags: ['Docker', 'Nginx', 'VPS', 'Linux'],
    content: [
      { type: 'paragraph', text: 'Every production system we deploy at DevHub Inc. follows a standardized, containerized approach. This guide walks through our complete VPS setup from a fresh Ubuntu 24.04 instance to a fully monitored production environment.' },
      { type: 'heading', text: 'Initial Server Hardening' },
      { type: 'code', language: 'bash', text: `# Update and install essentials
apt update && apt upgrade -y
apt install -y ufw fail2ban curl git

# Configure UFW firewall
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable

# Install Docker
curl -fsSL https://get.docker.com | sh
usermod -aG docker $USER` },
      { type: 'heading', text: 'Docker Compose Structure' },
      { type: 'code', language: 'yaml', text: `services:
  app:
    image: your-app:latest
    restart: unless-stopped
    environment:
      - DATABASE_URL=\${DATABASE_URL}
    networks:
      - internal
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
      - ./certs:/etc/letsencrypt
    networks:
      - internal
      
networks:
  internal:
    driver: bridge` },
    ],
  },
};

// Fallback for slugs without full content
const fallbackPost = (slug: string) => ({
  slug,
  title: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
  excerpt: 'Detailed engineering article from the DevHub Inc. team.',
  category: 'Engineering',
  author: { name: 'DevHub Team', role: 'Engineering', initials: 'DH', bio: 'The DevHub Inc. engineering team.' },
  date: 'April 2026',
  readTime: '5 min read',
  tags: ['Engineering'],
  content: [{ type: 'paragraph' as const, text: 'Full article content coming soon. Subscribe to our newsletter to get notified when this article is published.' }],
});

const relatedPosts = [
  { slug: 'building-scalable-go-apis', title: 'Building Scalable REST APIs with Go and PostgreSQL', category: 'Engineering', readTime: '8 min read' },
  { slug: 'docker-vps-hosting-guide', title: 'Production-Ready VPS Hosting with Docker & Nginx', category: 'Infrastructure', readTime: '12 min read' },
  { slug: 'next-js-seo-optimization', title: 'Advanced SEO Strategies for Next.js Applications', category: 'Web', readTime: '7 min read' },
];

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <Navigate to="/blog" replace />;

  const post = posts[slug] || fallbackPost(slug);

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-background to-background" />
          <div className="absolute inset-0 bg-dots opacity-15" />
          <div className="container-wide relative max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" /> Back to Blog
              </Link>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 text-xs font-bold bg-devhub-maroon/15 text-devhub-maroon-glow border border-devhub-maroon/30 rounded-full">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" /> {post.readTime}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" /> {post.date}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                {post.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>
              <div className="flex items-center justify-between py-6 border-y border-border/30">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center text-white font-bold">
                    {post.author.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{post.author.name}</p>
                    <p className="text-xs text-muted-foreground">{post.author.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground mr-1">Share:</span>
                  <a href="#" className="p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <Twitter className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </a>
                  <a href="#" className="p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <Linkedin className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </a>
                  <a href="#" className="p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <Share2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="pb-24">
          <div className="container-wide max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Article */}
              <motion.article
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-3 prose-custom"
              >
                <div className="space-y-6">
                  {post.content.map((block, i) => {
                    if (block.type === 'heading') return (
                      <h2 key={i} className="text-2xl font-bold text-foreground mt-10 mb-4 first:mt-0">{block.text}</h2>
                    );
                    if (block.type === 'paragraph') return (
                      <p key={i} className="text-muted-foreground leading-relaxed text-[15px]">{block.text}</p>
                    );
                    if (block.type === 'code') return (
                      <CodeBlock key={i} code={block.text || ''} language={block.language} showLineNumbers />
                    );
                    if (block.type === 'list') return (
                      <ul key={i} className="space-y-2.5 my-4">
                        {block.items?.map((item, j) => (
                          <li key={j} className="flex items-start gap-3 text-[15px] text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-devhub-maroon-glow mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                    if (block.type === 'callout') return (
                      <div key={i} className={`p-5 rounded-xl border ${block.variant === 'tip' ? 'bg-devhub-maroon/10 border-devhub-maroon/30' : 'bg-muted/20 border-border/30'}`}>
                        <p className="text-sm text-foreground leading-relaxed"><strong className="text-devhub-maroon-glow">💡 Tip: </strong>{block.text}</p>
                      </div>
                    );
                    return null;
                  })}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-border/30">
                  <span className="text-sm text-muted-foreground flex items-center gap-1 mr-2">
                    <Tag className="w-3.5 h-3.5" /> Tags:
                  </span>
                  {post.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs bg-muted/30 border border-border/30 rounded-full text-muted-foreground hover:text-foreground hover:border-devhub-maroon/30 transition-colors cursor-pointer">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Author Bio */}
                <div className="mt-10 p-6 rounded-2xl bg-muted/20 border border-border/30">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center text-white text-lg font-bold flex-shrink-0">
                      {post.author.initials}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{post.author.name}</p>
                      <p className="text-xs text-devhub-maroon-glow mb-2">{post.author.role} at DevHub Inc.</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{post.author.bio}</p>
                    </div>
                  </div>
                </div>
              </motion.article>

              {/* Sidebar: Related */}
              <aside className="lg:col-span-1">
                <div className="sticky top-28 space-y-6">
                  <div className="card-elevated p-5">
                    <h3 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wide">Related Articles</h3>
                    <div className="space-y-4">
                      {relatedPosts.filter(r => r.slug !== slug).slice(0, 3).map(r => (
                        <Link key={r.slug} to={`/blog/${r.slug}`} className="block group">
                          <p className="text-sm font-semibold text-foreground group-hover:text-devhub-maroon-glow transition-colors leading-snug mb-1">{r.title}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-muted-foreground bg-muted/30 px-2 py-0.5 rounded">{r.category}</span>
                            <span className="text-[10px] text-muted-foreground">{r.readTime}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <Link to="/contact" className="block btn-primary p-4 rounded-xl text-center text-sm font-semibold text-white">
                    Start a Project
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
