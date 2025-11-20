import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Voice AI Blog | Tips, Trends & Tutorials",
    description: "Stay updated with the latest trends in AI voice generation, text-to-speech technology, and audio marketing strategies.",
};

const BLOG_POSTS = [
    {
        slug: "ai-dubbing-global-audience",
        title: "How AI Dubbing Helps Creators Reach a Global Audience",
        excerpt: "Break language barriers instantly. Learn how automated dubbing preserves your original voice while speaking 29+ languages.",
        date: "Nov 18, 2024",
        category: "Localization"
    },
    {
        slug: "voice-cloning-for-audiobooks",
        title: "Scaling Audiobook Production with Voice Cloning",
        excerpt: "Publishers are cutting production times by 90% using high-fidelity voice clones. Here's how to maintain quality at scale.",
        date: "Nov 15, 2024",
        category: "Publishing"
    },
    {
        slug: "ethical-ai-voice-usage",
        title: "Our Commitment to Ethical AI Voice Generation",
        excerpt: "Safety first. How we're implementing safeguards to prevent misuse of voice cloning technology.",
        date: "Nov 10, 2024",
        category: "Safety"
    }
];

export default function BlogIndex() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-50">
                <div className="container h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight">Vocalize AI</Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
                        <Link href="/#features" className="hover:text-[var(--foreground)] transition-colors">Features</Link>
                        <Link href="/blog" className="text-[var(--foreground)] transition-colors">Blog</Link>
                        <Link href="/seo-strategy" className="hover:text-[var(--foreground)] transition-colors">SEO Strategy</Link>
                    </nav>
                    <div className="flex gap-4">
                        <Link href="/signup" className="btn btn-primary text-sm px-4 py-2">Get Started</Link>
                    </div>
                </div>
            </header>

            <main className="py-24 container">
                <div className="max-w-2xl mx-auto text-center mb-16">
                    <h1 className="mb-4">Vocalize AI Blog</h1>
                    <p className="text-xl text-[var(--text-muted)]">
                        Insights and tutorials for the voice-first era.
                    </p>
                </div>

                <div className="grid gap-8 max-w-3xl mx-auto">
                    {BLOG_POSTS.map((post) => (
                        <article key={post.slug} className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors">
                            <div className="flex items-center gap-4 text-sm text-[var(--text-muted)] mb-4">
                                <span className="text-[var(--primary)] font-medium">{post.category}</span>
                                <span>•</span>
                                <time>{post.date}</time>
                            </div>
                            <h2 className="text-2xl mb-3">
                                <Link href={`/blog/${post.slug}`} className="hover:text-[var(--primary)] transition-colors">
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="text-[var(--text-muted)] mb-6 leading-relaxed">
                                {post.excerpt}
                            </p>
                            <Link href={`/blog/${post.slug}`} className="text-[var(--primary)] font-medium hover:underline">
                                Read Article →
                            </Link>
                        </article>
                    ))}
                </div>
            </main>
        </div>
    );
}
