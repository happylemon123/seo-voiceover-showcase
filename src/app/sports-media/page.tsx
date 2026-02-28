import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sports Media AI Hub | Automated Podcasting & Broadcasting",
    description: "Leverage LLM Prompting and Voice AI to fully automate sports media workflows, including personalized fan podcasts, multilingual play-by-play, and cinematic hype videos.",
    keywords: "Automated Sports Podcast, AI Play-by-Play Translator, Sports Marketing AI, LLM Prompting, Voice AI Dubbing"
};

export default function SportsMediaHub() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-50">
                <div className="container h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight">Vocalize AI</Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
                        <Link href="/sports-media" className="text-[var(--primary)] font-semibold transition-colors">Sports Media Hub</Link>
                        <Link href="/#features" className="hover:text-[var(--foreground)] transition-colors">Features</Link>
                        <Link href="/blog" className="hover:text-[var(--foreground)] transition-colors">Blog</Link>
                        <Link href="/seo-strategy" className="hover:text-[var(--foreground)] transition-colors">SEO Strategy</Link>
                    </nav>
                    <div className="flex gap-4">
                        <Link href="/signup" className="btn btn-primary text-sm px-4 py-2">Get Started</Link>
                    </div>
                </div>
            </header>

            <main className="py-24 container flex-grow">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-block px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium border border-[var(--primary)]/20 mb-4">
                            LLM + Voice AI Integration
                        </div>
                        <h1 className="mb-6 text-4xl md:text-6xl tracking-tight">The Future of Sports Media</h1>
                        <p className="text-xl text-[var(--text-muted)] max-w-3xl mx-auto">
                            Broadcast networks, team marketing departments, and social media managers use our models to fully automate high-emotion sports coverage via targeted LLM Prompt Engineering.
                        </p>
                    </div>

                    <div className="space-y-16">
                        {/* Workflow 1 */}
                        <section className="grid md:grid-cols-2 gap-12 items-center bg-[var(--surface)] p-8 md:p-12 rounded-2xl border border-[var(--border)]">
                            <div>
                                <div className="text-[var(--accent)] mb-4 text-4xl">🎙️</div>
                                <h2 className="mb-4 text-2xl font-bold">The "Morning Commute" Fan Podcast</h2>
                                <p className="text-[var(--text-muted)] mb-6">
                                    Fans want hyper-localized content. By feeding night-before box scores and injury reports into a structured LLM prompt, we auto-generate a 60-second, highly biased script tailored exclusively for specific fanbases (e.g., Boston Bruins fans). The AI voiceover then delivers it with an energetic sports-radio persona.
                                </p>
                                <div className="bg-[var(--background)] p-4 rounded border border-[var(--border)] font-mono text-sm text-[var(--text-muted)]">
                                    <span className="text-[var(--primary)]">System Prompt:</span> "Act as an energetic morning sports radio host. Read the provided NHL box score. Write a 60-second recap heavily biased toward the Boston Bruins, emphasizing defensive play."
                                </div>
                            </div>
                            <div className="bg-[var(--background)] rounded-xl border border-[var(--border)] h-64 flex items-center justify-center">
                                <div className="text-center p-6">
                                    <div className="w-16 h-16 bg-[var(--primary)]/20 rounded-full mx-auto mb-4 flex items-center justify-center text-[var(--primary)] text-2xl">▶️</div>
                                    <div className="font-semibold">Bruins Morning Recap Audio</div>
                                    <div className="text-sm text-[var(--text-muted)] mt-2">0:00 / 1:04</div>
                                </div>
                            </div>
                        </section>

                        {/* Workflow 2 */}
                        <section className="grid md:grid-cols-2 gap-12 items-center bg-[var(--surface)] p-8 md:p-12 rounded-2xl border border-[var(--border)]">
                            <div className="order-2 md:order-1 bg-[var(--background)] rounded-xl border border-[var(--border)] h-64 flex items-center justify-center">
                                <div className="text-center p-6">
                                    <div className="w-16 h-16 bg-[var(--secondary)]/20 rounded-full mx-auto mb-4 flex items-center justify-center text-[var(--secondary)] text-2xl">🌍</div>
                                    <div className="font-semibold">Live Multilingual Dubbing</div>
                                    <div className="text-sm text-[var(--text-muted)] mt-2">Translating: EN → ES (Mexican Dialect)</div>
                                </div>
                            </div>
                            <div className="order-1 md:order-2">
                                <div className="text-[var(--secondary)] mb-4 text-4xl">🎧</div>
                                <h2 className="mb-4 text-2xl font-bold">Emotional Play-by-Play Translation</h2>
                                <p className="text-[var(--text-muted)] mb-6">
                                    Standard literal translation fails in sports. We prompt the LLM to translate iconic English sports commentary into Spanish or French while explicitly instructing it to convert local idioms and maintain the original hype/emotion. Voice cloning then duplicates the announcer's tone for global distribution.
                                </p>
                                <div className="bg-[var(--background)] p-4 rounded border border-[var(--border)] font-mono text-sm text-[var(--text-muted)]">
                                    <span className="text-[var(--secondary)]">System Prompt:</span> "Translate the following play-by-play. Convert the North American hockey slang 'top shelf' into the appropriate Latin American sports idiom. Maintain a hype level of 10/10."
                                </div>
                            </div>
                        </section>

                        {/* Workflow 3 */}
                        <section className="grid md:grid-cols-2 gap-12 items-center bg-[var(--surface)] p-8 md:p-12 rounded-2xl border border-[var(--border)]">
                            <div>
                                <div className="text-orange-500 mb-4 text-4xl">🎬</div>
                                <h2 className="mb-4 text-2xl font-bold">Cinematic Hype Video Scriptwright</h2>
                                <p className="text-[var(--text-muted)] mb-6">
                                    Social media teams need constant content. We feed the LLM a simple 5-bullet storyline (e.g., "Underdog team, star player injured, making the finals") and prompt it to write a dramatic 30-second script tailored for TikTok pacing. Generated with a deep, "movie trailer" narrator voice.
                                </p>
                                <div className="bg-[var(--background)] p-4 rounded border border-[var(--border)] font-mono text-sm text-[var(--text-muted)]">
                                    <span className="text-orange-500">System Prompt:</span> "Write a 30-second dramatic script optimized for TikTok. Use short, punchy sentences. Narrative arc: Underdog overcomes adversity. Tone: Cinematic, intense, inspiring."
                                </div>
                            </div>
                            <div className="bg-[var(--background)] rounded-xl border border-[var(--border)] h-64 flex items-center justify-center">
                                <div className="text-center p-6">
                                    <div className="w-16 h-16 bg-orange-500/20 rounded-full mx-auto mb-4 flex items-center justify-center text-orange-500 text-2xl">📱</div>
                                    <div className="font-semibold">Generate Social Media Asset</div>
                                    <div className="text-sm text-[var(--accent)] mt-2 cursor-pointer hover:underline">Download MP3</div>
                                </div>
                            </div>
                        </section>

                    </div>
                </div>
            </main>

            <footer className="border-t border-[var(--border)] py-12 bg-[var(--surface)] mt-auto">
                <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
                    <div className="col-span-2 md:col-span-1">
                        <div className="font-bold text-lg mb-4">Vocalize AI</div>
                        <p className="text-[var(--text-muted)]">
                            Research and deployment of generative audio AI for Sports Media.
                        </p>
                    </div>
                    <div>
                        <div className="font-bold mb-4">Product</div>
                        <ul className="space-y-2 text-[var(--text-muted)]">
                            <li><Link href="/sports-media" className="text-[var(--primary)] font-medium">Sports Media AI</Link></li>
                            <li><Link href="#" className="hover:text-[var(--foreground)]">Voice Lab</Link></li>
                            <li><Link href="#" className="hover:text-[var(--foreground)]">Dubbing Studio</Link></li>
                        </ul>
                    </div>
                    <div>
                        <div className="font-bold mb-4">Company</div>
                        <ul className="space-y-2 text-[var(--text-muted)]">
                            <li><Link href="/seo-strategy" className="hover:text-[var(--foreground)]">SEO Strategy</Link></li>
                            <li><Link href="/blog" className="hover:text-[var(--foreground)]">Blog</Link></li>
                            <li><Link href="#" className="hover:text-[var(--foreground)]">Careers</Link></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}
