import Link from "next/link";
import { Metadata } from "next";

type Props = {
    params: { slug: string }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    // In a real app, fetch data based on slug
    const title = params.slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

    return {
        title: `${title} | Vocalize AI Blog`,
        description: `Read more about ${title} on the Vocalize AI blog.`,
    };
}

import SchemaMarkup from "@/components/SchemaMarkup";

export default function BlogPost({ params }: Props) {
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": params.slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
        "datePublished": "2024-10-12",
        "author": {
            "@type": "Person",
            "name": "Sarah Chen"
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <SchemaMarkup data={schemaData} />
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
                <article className="max-w-3xl mx-auto">
                    <Link href="/blog" className="text-[var(--text-muted)] hover:text-[var(--foreground)] mb-8 inline-block">
                        ← Back to Blog
                    </Link>

                    <header className="mb-12">
                        <div className="text-[var(--primary)] font-medium mb-4">Industry Trends</div>
                        <h1 className="mb-6 leading-tight">
                            Top 5 AI Voice Trends to Watch in 2025
                        </h1>
                        <div className="flex items-center gap-4 text-[var(--text-muted)]">
                            <div className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--border)]"></div>
                            <div>
                                <div className="font-medium text-[var(--foreground)]">Sarah Chen</div>
                                <div className="text-sm">Oct 12, 2024 • 5 min read</div>
                            </div>
                        </div>
                    </header>

                    <div className="prose prose-invert prose-lg max-w-none text-[var(--text-muted)]">
                        <p className="lead text-xl text-[var(--foreground)] mb-8">
                            The landscape of AI voice technology is shifting rapidly. As we approach 2025, we're seeing a move from simple text-to-speech to fully emotive, context-aware voice generation.
                        </p>

                        <h2 className="text-[var(--foreground)] mt-12 mb-6">1. Emotional Intelligence</h2>
                        <p className="mb-6">
                            The next generation of AI voices won't just read text; they will understand the sentiment behind it. Whether it's a whisper of excitement or a somber tone for serious news, AI is learning to feel.
                        </p>

                        <h2 className="text-[var(--foreground)] mt-12 mb-6">2. Real-Time Translation & Dubbing</h2>
                        <p className="mb-6">
                            Content creators can now instantly dub their videos into 50+ languages while preserving their original voice clone. This opens up global markets like never before.
                        </p>

                        <h2 className="text-[var(--foreground)] mt-12 mb-6">3. Hyper-Personalization</h2>
                        <p className="mb-6">
                            Brands will start using dynamic voice generation to create personalized audio messages for individual customers at scale.
                        </p>

                        <div className="my-12 p-8 bg-[var(--surface)] rounded-xl border border-[var(--border)]">
                            <h3 className="text-[var(--foreground)] mt-0 mb-4">Ready to try these trends?</h3>
                            <p className="mb-6">Start creating professional AI voiceovers today with Vocalize AI.</p>
                            <Link href="/signup" className="btn btn-primary no-underline">Get Started Free</Link>
                        </div>
                    </div>
                </article>
            </main>
        </div>
    );
}
