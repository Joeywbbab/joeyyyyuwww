import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sun, Moon, Filter, Search, ChevronRight, ChevronDown as ChevronDownIcon, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/**
 * Joey Personal Site – Craft-inspired layout using shadcn/ui + Tailwind
 * - Top navbar (logo left, nav center, actions right)
 * - Home: Hero + recent Projects & Blog (last 30 days)
 * - Blog: category dropdown in navbar; search + category pills
 * - Projects: dropdown → Products / Videos (separate subpages)
 * - Archive: single latest entry (title/date/content)
 * - Posts support optional image attachments (imageUrl) with safe fallback
 */

// ====== CONFIG ======
const ENABLE_ARCHIVE = true; // show Archive in navbar + Hero

const PROFILE = {
  name: "Joey",
  bio: "AI architect | build what I care about, think what I observe",
  avatarUrl: "/avatar.jpg", // place a converted JPG/PNG in public/avatar.jpg
};

type Category = { id: string; label: string };

const CATEGORIES: Category[] = [
  { id: "ai", label: "AI" },
  { id: "product", label: "Product" },
  { id: "growth", label: "Growth" },
  { id: "design", label: "Design" },
  { id: "social-psychology", label: "Social Psychology" },
  { id: "politics-philosophy", label: "Politics • Philosophy" },
  { id: "notes", label: "Notes (book/lesson/podcast)" },
  { id: "catcher", label: "Catcher" },
];

// ====== DATA TYPES ======

// ====== CONTACTS (Home footer section) ======
const CONTACTS = [
  {
    id: 'email',
    title: 'EMAIL',
    subtitle: 'joeybab5207@gmail.com',
    href: 'mailto:joeybab5207@gmail.com',
    tone: 'white',
    icon: '📧',
  },
  {
    id: 'x',
    title: '@JOEY',
    subtitle: 'Stay up to date on releases',
    href: 'https://x.com/JoeyWan83658250',
    tone: 'dark',
    icon: '𝕏',
  },
  {
    id: 'reddit',
    title: 'REDDIT',
    subtitle: 'Discuss, share, and explore',
    href: '#', // TODO: 后续可能改成小红书
    tone: 'red',
    icon: '👽',
  },
  {
    id: 'slack',
    title: 'SLACK',
    subtitle: 'Get the inside track on new features',
    href: '#', // TODO: 后续可能改成小红书
    tone: 'gray',
    icon: '💬',
  },
] as const;


type Post = {
  id: string;
  title: string;
  type: "note" | "blog";
  date: string; // ISO
  tags: string[];
  excerpt: string;
  url: string;
  category: string; // one of CATEGORIES ids
  imageUrl?: string;
};

type ProductProject = {
  id: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
  updatedAt: string; // ISO for freshness on Home
};

type ArchiveItem = {
  id: string;
  title?: string;
  date: string; // ISO
  summary?: string;
  content: string;
};

// ====== MOCK CONTENT (replace later) ======
const POSTS: Post[] = [
  {
    id: "p1",
    title: "When AI Becomes the Note",
    type: "blog",
    date: new Date().toISOString(),
    tags: ["AI", "Notes", "Design"],
    excerpt: "If AI lives inside notes, every box and line can think.",
    url: "/posts/ai-becomes-note",
    category: "ai",
    imageUrl: "/images/ai-note-cover.jpg",
  },
  {
    id: "p2",
    title: "GEO vs SEO: What Actually Matters",
    type: "blog",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["GEO", "SEO", "Marketing"],
    excerpt: "Prompts → Citations → Content velocity > links.",
    url: "/blog/geo-vs-seo",
    category: "growth",
  },
  {
    id: "p3",
    title: "Zettelkasten x GTD: Shipping Thoughts, Not Guilt",
    type: "blog",
    date: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["Productivity", "iOS", "SwiftUI"],
    excerpt: "Turn fleeting sparks into shipped artifacts.",
    url: "/blog/zettle-gtd",
    category: "product",
    imageUrl: "/images/zettle.jpg",
  },
  {
    id: "p4",
    title: "Reddit Social Listening: Minimal Viable Signals",
    type: "note",
    date: new Date(Date.now() - 39 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["Reddit", "Research"],
    excerpt: "What’s the least we can measure to decide where to show up?",
    url: "/notes/reddit-signals",
    category: "growth",
  },
];

const PROJECTS = {
  products: [
    {
      id: "prod1",
      title: "Zynka (Slip-Box Notes)",
      description: "iOS app blending Zettelkasten with GTD.",
      cta: { label: "Learn more", href: "/projects/zynka" },
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "prod2",
      title: "GEO Console",
      description: "Opportunity detection for generative search.",
      cta: { label: "Case study", href: "/projects/geo" },
      updatedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ] as ProductProject[],
  videos: [
    {
      id: "vid1",
      title: "Sleep Stories (AI-Generated)",
      description: "Calm visuals + voice experiments.",
      cta: { label: "Watch", href: "https://youtube.com/" },
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "vid2",
      title: "History x Philosophy Mini-Docs",
      description: "Turning turning points into snackable arcs.",
      cta: { label: "Playlist", href: "https://youtube.com/" },
      updatedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ] as ProductProject[],
};

const ARCHIVE_PRESET: ArchiveItem[] = [
  {
    id: "a1",
    title: "Idea sketch — friction is a feature",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    summary: "Notes on making deliberate speed bumps to improve thinking.",
    content:
      "Putting a small pause before publishing forces me to rewrite. Tools can add healthy friction without killing flow.",
  },
  {
    id: "a2",
    title: "Shot list — mini-doc pacing",
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    summary: "ABAB rhythm, wide→close progression, natural cut points.",
    content:
      "Open wide, cut to detail, return to context. Keep 6–8s beats unless content carries longer.",
  },
];

// ====== HELPERS ======
function withinLastDays(dateISO: string, days = 30) {
  const d = new Date(dateISO).getTime();
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return d >= cutoff;
}

function useDarkMode() {
  const [dark, setDark] = useState(false);
  React.useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);
  return { dark, setDark };
}

// Small decorative cloud svg for Craft-like hero
const Cloud = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 60" fill="currentColor" aria-hidden className="text-white/70" {...props}>
    <path d="M20 45c0-10 9-18 20-18 4-9 16-15 28-12 5-8 15-13 25-13 16 0 29 11 31 25 13 1 24 11 24 23H20z" />
  </svg>
);

// Simplified project card styling for cleaner look (used on Home & Projects)
const ProjectCard: React.FC<{ title: string; description: string; cta: { label: string; href: string } }>
= ({ title, description, cta }) => (
  <div className="rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-all">
    <div className="flex flex-col gap-2">
      <div className="text-base font-semibold tracking-tight">{title}</div>
      <p className="text-sm text-muted-foreground leading-6">{description}</p>
      <div className="mt-3">
        <Button asChild size="sm" className="rounded-full">
          <a href={cta.href}>{cta.label}</a>
        </Button>
      </div>
    </div>
  </div>
);

export default function PersonalSite() {
  const { dark, setDark } = useDarkMode();

  // Close global search when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (showGlobalSearch && !target.closest('.global-search-container')) {
        setShowGlobalSearch(false);
      }
    };

    if (showGlobalSearch) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showGlobalSearch]);

  // Close global search on escape key
  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && showGlobalSearch) {
        setShowGlobalSearch(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showGlobalSearch]);

  // SEO and meta tags
  React.useEffect(() => {
    // Update document title
    document.title = `${PROFILE.name} - AI Architect & Developer`;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', PROFILE.bio);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = PROFILE.bio;
      document.head.appendChild(meta);
    }

    // Add Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      const ogTitleMeta = document.createElement('meta');
      ogTitleMeta.setAttribute('property', 'og:title');
      ogTitleMeta.content = `${PROFILE.name} - AI Architect & Developer`;
      document.head.appendChild(ogTitleMeta);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      const ogDescMeta = document.createElement('meta');
      ogDescMeta.setAttribute('property', 'og:description');
      ogDescMeta.content = PROFILE.bio;
      document.head.appendChild(ogDescMeta);
    }

    const ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      const ogTypeMeta = document.createElement('meta');
      ogTypeMeta.setAttribute('property', 'og:type');
      ogTypeMeta.content = 'website';
      document.head.appendChild(ogTypeMeta);
    }

    // Add Twitter Card tags
    const twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      const twitterCardMeta = document.createElement('meta');
      twitterCardMeta.name = 'twitter:card';
      twitterCardMeta.content = 'summary_large_image';
      document.head.appendChild(twitterCardMeta);
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      const twitterTitleMeta = document.createElement('meta');
      twitterTitleMeta.name = 'twitter:title';
      twitterTitleMeta.content = `${PROFILE.name} - AI Architect & Developer`;
      document.head.appendChild(twitterTitleMeta);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      const twitterDescMeta = document.createElement('meta');
      twitterDescMeta.name = 'twitter:description';
      twitterDescMeta.content = PROFILE.bio;
      document.head.appendChild(twitterDescMeta);
    }

    // Add canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      const canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      canonicalLink.href = window.location.origin;
      document.head.appendChild(canonicalLink);
    }

    // Add RSS feed link
    const rssLink = document.querySelector('link[type="application/rss+xml"]');
    if (!rssLink) {
      const rss = document.createElement('link');
      rss.type = 'application/rss+xml';
      rss.rel = 'alternate';
      rss.title = `${PROFILE.name} RSS Feed`;
      rss.href = '/rss.xml';
      document.head.appendChild(rss);
    }

    // Add structured data (JSON-LD)
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": PROFILE.name,
      "description": PROFILE.bio,
      "url": window.location.origin,
      "sameAs": [
        "https://x.com/JoeyWan83658250",
        "mailto:joeybab5207@gmail.com"
      ],
      "jobTitle": "AI Architect",
      "knowsAbout": ["Artificial Intelligence", "Software Development", "Product Design"]
    };

    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(structuredData);
    } else {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, []);

  // page state
  type Page = "home" | "blog" | "projects-products" | "projects-videos" | "archive";
  const [page, setPage] = useState<Page>("home");
  const [blogMenuOpen, setBlogMenuOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const [category, setCategory] = useState<string | null>(null);

  // filters
  const [query, setQuery] = useState("");
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);

  // avatar fallback
  const [avatarErr, setAvatarErr] = useState(false);

  // Image lazy loading hook
  const useLazyImage = (src: string) => {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    React.useEffect(() => {
      const img = new Image();
      img.onload = () => setLoaded(true);
      img.onerror = () => setError(true);
      img.src = src;
    }, [src]);

    return { loaded, error };
  };

  // archive state
  const [archiveItems] = useState<ArchiveItem[]>(ARCHIVE_PRESET);
  // Always show the most recent archive entry
  const selectedArchive = useMemo(
    () => [...archiveItems].sort((a, b) => +new Date(b.date) - +new Date(a.date))[0] || null,
    [archiveItems]
  );

  // recent data
  const recentPosts = useMemo(
    () =>
      POSTS.filter((p) => withinLastDays(p.date, 30) && p.type === "blog").sort(
        (a, b) => +new Date(b.date) - +new Date(a.date)
      ),
    []
  );

  const recentProjects = useMemo(() => {
    const all: ProductProject[] = [...PROJECTS.products, ...PROJECTS.videos];
    return all
      .filter((p) => withinLastDays(p.updatedAt, 30))
      .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
  }, []);

  // blog list with search & category only
  const blogList = useMemo(() => {
    return POSTS.filter((p) => {
      const inCategory = category ? p.category === category : true;
      const matchesQuery = !query
        ? true
        : p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.excerpt.toLowerCase().includes(query.toLowerCase());
      return inCategory && matchesQuery;
    }).sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [category, query]);

  // global search results
  const globalSearchResults = useMemo(() => {
    if (!globalSearchQuery.trim()) return [];
    
    const query = globalSearchQuery.toLowerCase();
    const results: Array<{
      id: string;
      title: string;
      type: 'post' | 'project' | 'archive';
      url: string;
      excerpt: string;
      date?: string;
    }> = [];

    // Search posts
    POSTS.forEach(post => {
      if (post.title.toLowerCase().includes(query) || 
          post.excerpt.toLowerCase().includes(query) ||
          post.tags.some(tag => tag.toLowerCase().includes(query))) {
        results.push({
          id: post.id,
          title: post.title,
          type: 'post',
          url: post.url,
          excerpt: post.excerpt,
          date: post.date
        });
      }
    });

    // Search projects
    [...PROJECTS.products, ...PROJECTS.videos].forEach(project => {
      if (project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query)) {
        results.push({
          id: project.id,
          title: project.title,
          type: 'project',
          url: project.cta.href,
          excerpt: project.description
        });
      }
    });

    // Search archive
    archiveItems.forEach(item => {
      if (item.title?.toLowerCase().includes(query) ||
          item.content.toLowerCase().includes(query)) {
        results.push({
          id: item.id,
          title: item.title || item.content.slice(0, 50) + '...',
          type: 'archive',
          url: '#',
          excerpt: item.content.slice(0, 100) + '...',
          date: item.date
        });
      }
    });

    return results.slice(0, 8); // Limit results
  }, [globalSearchQuery, archiveItems]);

  // ====== UI blocks ======
  const ContactCard: React.FC<{title:string; subtitle:string; href:string; tone:'red'|'gray'|'dark'|'white'; icon:string}> = ({title, subtitle, href, tone, icon}) => {
    const toneMap: Record<string, string> = {
      red: 'bg-orange-500 text-white border-transparent',
      gray: 'bg-muted text-foreground',
      dark: 'bg-slate-900 text-white border-slate-800',
      white: 'bg-card text-foreground',
    };
    const innerTone: Record<string,string> = {
      red: 'bg-white/20',
      gray: 'bg-foreground/10',
      dark: 'bg-white/10',
      white: 'bg-foreground/10',
    };
    return (
      <a href={href} className={`rounded-3xl p-6 border shadow-sm hover:shadow-md transition-all ${toneMap[tone]}`}>
        <div className={`size-14 rounded-2xl grid place-items-center text-xl ${innerTone[tone]}`}>{icon}</div>
        <div className="mt-4 text-sm font-semibold tracking-wide">{title}</div>
        <div className="text-sm opacity-80 leading-6 max-w-sm">{subtitle}</div>
      </a>
    );
  };

  const NavBar = () => (
    <header className="sticky top-0 z-20 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-3 items-center">
          {/* left: logo/name */}
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-full overflow-hidden ring-1 ring-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {!avatarErr ? (
                <img src={PROFILE.avatarUrl} alt="avatar" className="size-full object-cover" onError={() => setAvatarErr(true)} />
              ) : (
                <div className="size-full grid place-items-center bg-gradient-to-br from-slate-200 to-slate-50 text-slate-700 text-xs">{PROFILE.name[0]}</div>
              )}
            </div>
            <span className="font-semibold">{PROFILE.name}</span>
          </div>

          {/* center: nav */}
          <nav className="justify-self-center">
            <ul className="flex items-center gap-4 text-sm">
              <li>
                <Button variant={page === "home" ? "default" : "ghost"} className="rounded-full px-4" onClick={() => setPage("home")}>
                  Home
                </Button>
              </li>
              <li>
                <DropdownMenu open={blogMenuOpen} onOpenChange={setBlogMenuOpen}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant={page === "blog" ? "default" : "ghost"}
                      className="rounded-full px-4 flex items-center gap-1"
                      onClick={() => setPage("blog")}
                      onMouseEnter={() => setBlogMenuOpen(true)}
                      onMouseLeave={() => setBlogMenuOpen(false)}
                    >
                      Blog <ChevronDownIcon className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" className="w-64" onMouseEnter={() => setBlogMenuOpen(true)} onMouseLeave={() => setBlogMenuOpen(false)}>
                    <DropdownMenuLabel>Categories</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {CATEGORIES.map((c) => (
                      <DropdownMenuItem key={c.id} onClick={() => { setCategory(c.id); setPage("blog"); }}>
                        {c.label}
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setCategory(null)}>All</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
              <li>
                <DropdownMenu open={projectsMenuOpen} onOpenChange={setProjectsMenuOpen}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant={page.startsWith("projects") ? "default" : "ghost"}
                      className="rounded-full px-4 flex items-center gap-1"
                      onClick={() => setPage("projects-products")}
                      onMouseEnter={() => setProjectsMenuOpen(true)}
                      onMouseLeave={() => setProjectsMenuOpen(false)}
                    >
                      Projects <ChevronDownIcon className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" className="w-56" onMouseEnter={() => setProjectsMenuOpen(true)} onMouseLeave={() => setProjectsMenuOpen(false)}>
                    <DropdownMenuItem onClick={() => setPage("projects-products")}>Products</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setPage("projects-videos")}>Videos</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
              {ENABLE_ARCHIVE && (
                <li>
                  <Button variant={page === "archive" ? "default" : "ghost"} className="rounded-full px-4" onClick={() => setPage("archive")}>
                    Archive
                  </Button>
                </li>
              )}
            </ul>
          </nav>

          {/* right: actions */}
          <div className="justify-self-end flex items-center gap-2">
            {/* Global Search */}
            <div className="relative global-search-container">
              <Button 
                variant="ghost" 
                size="icon" 
                aria-label="search" 
                onClick={() => setShowGlobalSearch(!showGlobalSearch)}
              >
                <Search className="size-5" />
              </Button>
              
              {showGlobalSearch && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-background border rounded-lg shadow-lg z-50">
                  <div className="p-3 border-b">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input 
                        className="pl-8 pr-8" 
                        placeholder="搜索所有内容..." 
                        value={globalSearchQuery}
                        onChange={(e) => setGlobalSearchQuery(e.target.value)}
                        autoFocus
                      />
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="absolute right-0 top-0 h-full w-8"
                        onClick={() => setShowGlobalSearch(false)}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="max-h-80 overflow-y-auto">
                    {globalSearchResults.length > 0 ? (
                      <div className="p-2">
                        {globalSearchResults.map((result) => (
                          <a
                            key={result.id}
                            href={result.url}
                            className="block p-2 hover:bg-muted rounded-md transition-colors"
                            onClick={() => setShowGlobalSearch(false)}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-sm truncate">{result.title}</div>
                                <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{result.excerpt}</div>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {result.type === 'post' ? '博客' : result.type === 'project' ? '项目' : '归档'}
                                  </Badge>
                                  {result.date && (
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(result.date).toLocaleDateString()}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    ) : globalSearchQuery.trim() ? (
                      <div className="p-4 text-sm text-muted-foreground text-center">
                        没有找到相关结果
                      </div>
                    ) : (
                      <div className="p-4 text-sm text-muted-foreground text-center">
                        输入关键词开始搜索
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <Button variant="ghost" size="icon" aria-label="toggle theme" onClick={() => setDark((d) => !d)}>
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </Button>
            <Button asChild variant="outline" className="gap-1 rounded-full">
              <a href="/rss.xml">
                RSS <ChevronRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
      <Separator />
    </header>
  );

  const Hero = () => (
    <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-b from-sky-200 via-sky-100 to-white dark:from-sky-900 dark:via-sky-950 dark:to-background">
      <div className="absolute inset-x-0 -top-10 flex justify-around pointer-events-none">
        <Cloud className="w-40 h-12" />
        <Cloud className="w-64 h-14" />
        <Cloud className="w-28 h-10" />
      </div>
      <div className="relative px-6 sm:px-10 py-14 sm:py-20">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-full overflow-hidden ring-2 ring-white/60 shadow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {!avatarErr ? (
                <img src={PROFILE.avatarUrl} alt="avatar" className="size-full object-cover" onError={() => setAvatarErr(true)} />
              ) : (
                <div className="size-full grid place-items-center bg-gradient-to-br from-slate-200 to-slate-50 text-slate-700 text-lg font-semibold">{PROFILE.name[0]}</div>
              )}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{PROFILE.name}</h1>
              <p className="text-sm sm:text-base text-muted-foreground max-w-prose">{PROFILE.bio}</p>
            </div>
          </div>
        </div>

        {ENABLE_ARCHIVE && (
          <Button size="sm" variant="secondary" className="rounded-full absolute bottom-4 right-4" onClick={() => setPage("archive")}>
            What I'm thinking lately →
          </Button>
        )}
      </div>
    </section>
  );

  // ====== PAGES ======
  const HomePage = () => (
    <div className="space-y-6">
      <Hero />

      {/* Recent Projects (≤30d) */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">Recent Projects (30 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {recentProjects.length === 0 && <div className="text-sm text-muted-foreground">No recent projects.</div>}
            {recentProjects.map((p) => (
              <ProjectCard key={p.id} title={p.title} description={p.description} cta={p.cta} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Blog (≤30d) */}
      <Card id="recent-blog" className="border-border">
        <CardHeader>
          <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">Recent Blog (30 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentPosts.length === 0 && <div className="text-sm text-muted-foreground">No recent posts. Touch grass, then ship. 🌱</div>}
            {recentPosts.map((p) => {
              const LazyImageComponent = () => {
                const { loaded, error } = useLazyImage(p.imageUrl || '');
                
                if (!p.imageUrl || error) {
                  return <div className="h-36 w-full bg-gradient-to-br from-muted to-background" />;
                }
                
                return (
                  <div className="h-36 w-full relative">
                    {!loaded && (
                      <div className="absolute inset-0 bg-gradient-to-br from-muted to-background animate-pulse" />
                    )}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={p.imageUrl} 
                      alt="cover" 
                      className={`h-36 w-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                    />
                  </div>
                );
              };

              return (
                <a key={p.id} href={p.url} className="rounded-2xl border overflow-hidden hover:bg-muted/40 transition-colors">
                  <LazyImageComponent />
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{p.type}</Badge>
                      <span className="text-xs text-muted-foreground">{new Date(p.date).toLocaleDateString()}</span>
                    </div>
                    <div className="mt-1 font-medium">{p.title}</div>
                    <p className="text-sm text-muted-foreground mt-1">{p.excerpt}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Stay in the loop – contact cards */}
      <section className="mt-4">
        <h3 className="text-sm uppercase tracking-wide text-muted-foreground mb-3">Stay in the loop</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {CONTACTS.map((c) => (
            <ContactCard key={c.id} title={c.title} subtitle={c.subtitle} href={c.href} tone={c.tone} icon={c.icon} />
          ))}
        </div>
      </section>
    </div>
  );

  const BlogPage = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3">
          <span>Blog</span>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Filter className="size-4" />
            Filter
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {/* Search only */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative grow">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input className="pl-8" placeholder="Search titles & excerpts" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const active = category === c.id;
              return (
                <Button key={c.id} variant={active ? "default" : "outline"} size="sm" className="rounded-full" onClick={() => setCategory(active ? null : c.id)}>
                  {c.label}
                </Button>
              );
            })}
          </div>

          <Separator />

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {blogList.map((p) => (
              <Card key={p.id} className="hover:bg-muted/40 transition-colors overflow-hidden">
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt="cover" className="h-40 w-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                ) : (
                  <div className="h-40 w-full bg-gradient-to-br from-muted to-background" />
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <a href={p.url} className="font-semibold hover:underline underline-offset-4">
                      {p.title}
                    </a>
                    <span className="text-xs text-muted-foreground">{new Date(p.date).toLocaleDateString()}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{p.excerpt}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <Badge variant="secondary">{p.type}</Badge>
                    {p.tags.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
            {blogList.length === 0 && <div className="text-sm text-muted-foreground">No matches. Try fewer filters.</div>}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const ProjectsProductsPage = () => (
    <div className="space-y-8">
      <section>
        <h3 className="text-sm uppercase tracking-wide text-muted-foreground mb-3">Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.products.map((p) => (
            <ProjectCard key={p.id} title={p.title} description={p.description} cta={p.cta} />
          ))}
        </div>
      </section>
    </div>
  );

  const ProjectsVideosPage = () => (
    <div className="space-y-8">
      <section>
        <h3 className="text-sm uppercase tracking-wide text-muted-foreground mb-3">Videos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.videos.map((v) => (
            <ProjectCard key={v.id} title={v.title} description={v.description} cta={v.cta} />
          ))}
        </div>
      </section>
    </div>
  );

  const ArchivePage = () => (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Archive</CardTitle>
      </CardHeader>
      <CardContent>
        {selectedArchive ? (
          <div className="rounded-xl border p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-lg font-semibold">
                  {selectedArchive.title?.trim() || selectedArchive.content.trim().slice(0, 40) || "Untitled"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {new Date(selectedArchive.date).toLocaleString()}
                </div>
              </div>
              <Button size="sm" variant="outline" onClick={() => alert("Edit flow TBD")}>Edit</Button>
            </div>
            <Separator className="my-3" />
            <div className="text-sm whitespace-pre-wrap leading-6">{selectedArchive.content}</div>
          </div>
        ) : (
          <div className="rounded-xl border p-6 text-sm text-muted-foreground">No archive entries yet.</div>
        )}
      </CardContent>
    </Card>
  );

  // lightweight "tests" for dev sanity (runs once in dev)
  React.useEffect(() => {
    // Test 1: categories should be unique
    const ids = new Set(CATEGORIES.map((c) => c.id));
    if (ids.size !== CATEGORIES.length) console.warn("[TEST] Duplicate category ids detected");
    // Test 2: recent lists only include <= 30d
    const badRecent = recentPosts.some((p) => !withinLastDays(p.date, 30));
    if (badRecent) console.warn("[TEST] recentPosts contains >30d item");
    // Test 3: avatar fallback path
    if (!PROFILE.avatarUrl.startsWith("/"))
      console.warn("[TEST] avatarUrl should be a public/ relative path for Next.js static serve");
  }, []);

  // Wrap the returned JSX in a single parent
  return (
    <>
      <div className="min-h-dvh bg-background text-foreground antialiased">
        <NavBar />

        <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
          {page === "home" && <HomePage />}
          {page === "blog" && <BlogPage />}
          {page === "projects-products" && <ProjectsProductsPage />}
          {page === "projects-videos" && <ProjectsVideosPage />}
          {page === "archive" && ENABLE_ARCHIVE && <ArchivePage />}
        </main>

        <footer className="mt-12 text-center text-xs text-muted-foreground py-8">
          © {new Date().getFullYear()} {PROFILE.name}. Built with shadcn/ui. Be kind, ship often.
        </footer>
      </div>
    </>
  );
}
