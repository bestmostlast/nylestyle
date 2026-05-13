import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>NYLE — Game Dev Studio</title>
        <meta name="description" content="NYLE: Mobile games, beautiful experiences" />
      </Head>
      <div className="min-h-screen bg-gray-950 text-white">
        <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
          <span className="text-2xl font-black tracking-tight text-purple-400">NYLE</span>
          <nav className="flex gap-6 text-sm font-medium text-gray-400">
            <Link href="/" className="text-white">Home</Link>
            <Link href="/games" className="hover:text-white transition-colors">Games</Link>
            <Link href="/team" className="hover:text-white transition-colors">Team</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-5xl font-black tracking-tight mb-4">
            Game Dev<br />
            <span className="text-purple-400">Studio</span>
          </h1>
          <p className="text-gray-400 text-lg mb-12 max-w-xl">
            Crafting beautiful, playable experiences. Mobile games built with care.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Link href="/games" className="group bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-purple-500 transition-all">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">Games</h2>
              <p className="text-gray-500">Explore REVEAL, FIBBY, and more.</p>
            </Link>
            <Link href="/team" className="group bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-purple-500 transition-all">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">Team</h2>
              <p className="text-gray-500">Meet the creators behind the magic.</p>
            </Link>
          </div>

          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-2xl p-8 border border-purple-800/50">
            <h2 className="text-2xl font-bold mb-3">Latest Release</h2>
            <p className="text-gray-300 mb-4">REVEAL — A puzzle game about perspective and discovery.</p>
            <Link href="/games" className="inline-block bg-purple-500 hover:bg-purple-400 text-white font-bold px-6 py-3 rounded-full transition-colors">
              Play Now →
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
