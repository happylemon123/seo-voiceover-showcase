import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "SEO Strategy Documentation | Vocalize AI",
    description: "A breakdown of the technical SEO and content marketing strategies used in this project.",
};

export default function SEOStrategy() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-50">
                <div className="container h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight">Vocalize AI</Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
                        <Link href="/#features" className="hover:text-[var(--foreground)] transition-colors">Features</Link>
                        <Link href="/blog" className="hover:text-[var(--foreground)] transition-colors">Blog</Link>
                        <Link href="/seo-strategy" className="text-[var(--foreground)] transition-colors">SEO Strategy</Link>
                    </nav>
                    <div className="flex gap-4">
                        <Link href="/signup" className="btn btn-primary text-sm px-4 py-2">Get Started</Link>
                    </div>
                </div>
            </header>

            <main className="py-24 container">
                <div className="max-w-4xl mx-auto">
                    <h1 className="mb-8">SEO Strategy & Implementation</h1>
                    <p className="text-xl text-[var(--text-muted)] mb-12">
                        This project demonstrates a comprehensive approach to SEO for a SaaS product, combining technical excellence with content marketing.
                    </p>

                    <div className="space-y-12">
                        <section>
                            <h2 className="mb-4 text-[var(--primary)]">1. Technical SEO Architecture</h2>
                            <div className="bg-[var(--surface)] p-6 rounded-xl border border-[var(--border)]">
                                <ul className="space-y-4">
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Next.js App Router:</span>
                                        <span className="text-[var(--text-muted)]">Utilizing Server Components for optimal initial page load and crawlability.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Semantic HTML:</span>
                                        <span className="text-[var(--text-muted)]">Proper use of &lt;main&gt;, &lt;article&gt;, and heading hierarchy (H1-H3) to help search engines understand content structure.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Schema Markup:</span>
                                        <span className="text-[var(--text-muted)]">JSON-LD injection for 'SoftwareApplication' (Home) and 'BlogPosting' (Articles) to trigger rich snippets.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Meta Tags:</span>
                                        <span className="text-[var(--text-muted)]">Dynamic generation of Title, Description, and Open Graph tags for social sharing optimization.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 text-[var(--secondary)]">2. Content Strategy</h2>
                            <div className="bg-[var(--surface)] p-6 rounded-xl border border-[var(--border)]">
                                <p className="mb-4 text-[var(--text-muted)]">
                                    Targeting high-intent keywords related to "AI Voice Generator" and "Text to Speech".
                                </p>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2">Transactional Keywords</h3>
                                        <ul className="list-disc list-inside text-[var(--text-muted)]">
                                            <li>AI voice generator free</li>
                                            <li>Text to speech API</li>
                                            <li>Voice cloning software</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2">Informational Keywords</h3>
                                        <ul className="list-disc list-inside text-[var(--text-muted)]">
                                            <li>How to use TTS for youtube</li>
                                            <li>Best AI voice 2025</li>
                                            <li>Voice cloning ethics</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 text-[var(--accent)]">3. Sports Media Niche Strategy (Pivot)</h2>
                            <div className="bg-[var(--surface)] p-6 rounded-xl border border-[var(--border)]">
                                <p className="mb-4 text-[var(--text-muted)]">
                                    To stand out in a crowded AI space, this project explicitly targets the fast-growing sports media automation niche via LLM Prompt Engineering.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[140px]">Target Keywords:</span>
                                        <span className="text-[var(--text-muted)]">"Automated Sports Podcast", "AI Play-by-Play Translator", "Sports Marketing AI Automation"</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[140px]">Architecture:</span>
                                        <span className="text-[var(--text-muted)]">A dedicated pillar page (<code>/sports-media</code>) acts as the hub for sports-specific search intent, demonstrating specialized LLM workflows.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 text-[var(--primary)]">4. Performance & Core Web Vitals</h2>
                            <div className="bg-[var(--surface)] p-6 rounded-xl border border-[var(--border)]">
                                <ul className="space-y-4">
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Zero CLS:</span>
                                        <span className="text-[var(--text-muted)]">Explicit sizing for images and containers to prevent layout shifts.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Fast LCP:</span>
                                        <span className="text-[var(--text-muted)]">Optimized hero assets and font loading (next/font) for instant visual rendering.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Mobile First:</span>
                                        <span className="text-[var(--text-muted)]">Responsive design ensuring pass on Google's Mobile-Friendly Test.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 text-[var(--secondary)]">5. International SEO (Localization)</h2>
                            <div className="bg-[var(--surface)] p-6 rounded-xl border border-[var(--border)]">
                                <p className="mb-4 text-[var(--text-muted)]">
                                    Given the global nature of AI Dubbing, we implement strategies to rank in multiple languages.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Hreflang Tags:</span>
                                        <span className="text-[var(--text-muted)]">Signaling to Google which language version of a page to serve to users in different regions (e.g., <code>en-us</code>, <code>es-es</code>).</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="font-bold min-w-[120px]">Subdirectories:</span>
                                        <span className="text-[var(--text-muted)]">Using a <code>/es/</code> or <code>/fr/</code> URL structure for localized content, which is preferred over subdomains for authority consolidation.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
