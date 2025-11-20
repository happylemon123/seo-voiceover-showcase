import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Features | Vocalize AI Voice Generator",
    description: "Explore the powerful features of Vocalize AI: 50+ languages, voice cloning, API access, and emotional control.",
};

export default function FeaturesPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-50">
                <div className="container h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight">Vocalize AI</Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
                        <Link href="/features" className="text-[var(--foreground)] transition-colors">Features</Link>
                        <Link href="/blog" className="hover:text-[var(--foreground)] transition-colors">Blog</Link>
                        <Link href="/seo-strategy" className="hover:text-[var(--foreground)] transition-colors">SEO Strategy</Link>
                    </nav>
                    <div className="flex gap-4">
                        <Link href="/signup" className="btn btn-primary text-sm px-4 py-2">Get Started</Link>
                    </div>
                </div>
            </header>

            <main>
                <section className="py-24 text-center container">
                    <h1 className="mb-6">Powerful Features for Professional Audio</h1>
                    <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto">
                        Everything you need to create studio-quality voiceovers without the studio.
                    </p>
                </section>

                <section className="py-12 container">
                    <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center text-[var(--primary)] mb-6 text-2xl">🎙️</div>
                            <h2 className="mb-4">Voice Cloning</h2>
                            <p className="text-[var(--text-muted)] text-lg leading-relaxed mb-6">
                                Create a digital twin of your own voice with just 30 seconds of audio. Perfect for podcasters and content creators who want to scale their output without spending hours behind the mic.
                            </p>
                            <ul className="space-y-3 text-[var(--text-muted)]">
                                <li className="flex items-center gap-2">✓ Instant cloning</li>
                                <li className="flex items-center gap-2">✓ High fidelity replication</li>
                                <li className="flex items-center gap-2">✓ Secure and private</li>
                            </ul>
                        </div>
                        <div className="aspect-video bg-[var(--surface)] rounded-2xl border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)]">
                            [Interactive Voice Cloning Demo Placeholder]
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                        <div className="order-2 md:order-1 aspect-video bg-[var(--surface)] rounded-2xl border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)]">
                            [Language Map Visualization Placeholder]
                        </div>
                        <div className="order-1 md:order-2">
                            <div className="w-12 h-12 bg-[var(--secondary)]/10 rounded-lg flex items-center justify-center text-[var(--secondary)] mb-6 text-2xl">🌍</div>
                            <h2 className="mb-4">Global Reach</h2>
                            <p className="text-[var(--text-muted)] text-lg leading-relaxed mb-6">
                                Break down language barriers with support for over 50 languages and accents. Automatically translate your content while maintaining the original voice characteristics.
                            </p>
                            <ul className="space-y-3 text-[var(--text-muted)]">
                                <li className="flex items-center gap-2">✓ 50+ Languages supported</li>
                                <li className="flex items-center gap-2">✓ Regional accents</li>
                                <li className="flex items-center gap-2">✓ Auto-translation</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
