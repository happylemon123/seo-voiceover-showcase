import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight">Vocalize AI</div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
            <Link href="/sports-media" className="text-[var(--primary)] font-semibold transition-colors">Sports Media Hub</Link>
            <Link href="#features" className="hover:text-[var(--foreground)] transition-colors">Voice Lab</Link>
            <Link href="/features" className="hover:text-[var(--foreground)] transition-colors">Dubbing Studio</Link>
            <Link href="/blog" className="hover:text-[var(--foreground)] transition-colors">Resources</Link>
            <Link href="/seo-strategy" className="hover:text-[var(--foreground)] transition-colors">SEO Strategy</Link>
          </nav>
          <div className="flex gap-4">
            <Link href="/login" className="btn btn-outline text-sm px-4 py-2">Log In</Link>
            <Link href="/signup" className="btn btn-primary text-sm px-4 py-2">Sign Up</Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-24 md:py-32 text-center container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-block px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-muted)] mb-4">
              🎉 New: Turbo v2.5 Model is now live
            </div>
            <h1 className="tracking-tight text-5xl md:text-7xl font-bold">
              The Most Realistic <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">AI Audio for Sports Media</span>
            </h1>
            <p className="text-xl text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
              Generate top-quality spoken audio in any voice, style, and language.
              Built for broadcast networks, sports marketing, and automated fan podcasts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link href="/sports-media" className="btn btn-primary text-lg px-8 py-4">
                Explore the Sports Hub
              </Link>
              <Link href="/signup" className="btn btn-outline text-lg px-8 py-4">
                Start Building Free
              </Link>
            </div>
            <div className="mt-12 text-sm text-[var(--text-muted)]">
              Used by 1,000,000+ creators and developers worldwide
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-[var(--surface)]">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="mb-4">Generative Voice AI</h2>
              <p className="text-[var(--text-muted)] text-lg">
                Explore our suite of tools designed for creators, publishers, and developers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors group">
                <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center text-[var(--primary)] mb-6 text-2xl group-hover:scale-110 transition-transform">
                  🗣️
                </div>
                <h3 className="text-xl font-semibold mb-3">Text to Speech</h3>
                <p className="text-[var(--text-muted)]">
                  Convert text into lifelike speech with our advanced AI models. Perfect for video creation, audiobooks, and content accessibility.
                </p>
              </div>

              <div className="p-8 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--secondary)] transition-colors group">
                <div className="w-12 h-12 bg-[var(--secondary)]/10 rounded-lg flex items-center justify-center text-[var(--secondary)] mb-6 text-2xl group-hover:scale-110 transition-transform">
                  🧬
                </div>
                <h3 className="text-xl font-semibold mb-3">Voice Cloning</h3>
                <p className="text-[var(--text-muted)]">
                  Clone your own voice or create entirely new custom voices. Maintain consistency across all your content with a digital twin.
                </p>
              </div>

              <div className="p-8 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors group">
                <div className="w-12 h-12 bg-[var(--accent)]/10 rounded-lg flex items-center justify-center text-[var(--accent)] mb-6 text-2xl group-hover:scale-110 transition-transform">
                  🎬
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Dubbing</h3>
                <p className="text-[var(--text-muted)]">
                  Automatically translate and dub your videos into 29+ languages while preserving the original speaker's voice and emotion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 container text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[var(--surface)] to-[var(--background)] border border-[var(--border)] rounded-2xl p-12 md:p-20">
            <h2 className="mb-6">Build with the best AI Audio models</h2>
            <p className="text-xl text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
              Join the community of developers building the future of audio with our low-latency API.
            </p>
            <Link href="/signup" className="btn btn-primary text-lg px-8 py-4">
              Read the API Docs
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-12 bg-[var(--surface)]">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
            <div className="font-bold text-lg mb-4">Vocalize AI</div>
            <p className="text-[var(--text-muted)]">
              Research and deployment of generative audio AI.
            </p>
          </div>
          <div>
            <div className="font-bold mb-4">Product</div>
            <ul className="space-y-2 text-[var(--text-muted)]">
              <li><Link href="/sports-media" className="text-[var(--primary)] font-medium">Sports Media AI</Link></li>
              <li><Link href="#" className="hover:text-[var(--foreground)]">Voice Lab</Link></li>
              <li><Link href="#" className="hover:text-[var(--foreground)]">Dubbing Studio</Link></li>
              <li><Link href="#" className="hover:text-[var(--foreground)]">API</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-bold mb-4">Resources</div>
            <ul className="space-y-2 text-[var(--text-muted)]">
              <li><Link href="/blog" className="hover:text-[var(--foreground)]">Blog</Link></li>
              <li><Link href="#" className="hover:text-[var(--foreground)]">Community</Link></li>
              <li><Link href="#" className="hover:text-[var(--foreground)]">Help Center</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-bold mb-4">Company</div>
            <ul className="space-y-2 text-[var(--text-muted)]">
              <li><Link href="#" className="hover:text-[var(--foreground)]">About</Link></li>
              <li><Link href="#" className="hover:text-[var(--foreground)]">Careers</Link></li>
              <li><Link href="/seo-strategy" className="hover:text-[var(--foreground)]">SEO Strategy</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mt-12 pt-8 border-t border-[var(--border)] text-center text-[var(--text-muted)]">
          © 2024 Vocalize AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
