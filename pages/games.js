import Head from "next/head";
import Link from "next/link";

const GAMES = [
  {
    title: "REVEAL",
    desc: "A puzzle game about perspective and discovery.",
    status: "Coming Soon",
    color: "from-cyan-600 to-blue-600",
  },
  {
    title: "FIBBY",
    desc: "A minimalist puzzle experience.",
    status: "In Development",
    color: "from-pink-600 to-rose-600",
  },
];

export default function Games() {
  return (
    <>
      <Head>
        <title>Games — NYLE</title>
      </Head>
      <div className="min-h-screen bg-gray-950 text-white">
        <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tight text-purple-400">NYLE</Link>
          <nav className="flex gap-6 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/games" className="text-white">Games</Link>
            <Link href="/team" className="hover:text-white transition-colors">Team</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-black mb-12">Our Games</h1>

          <div className="grid gap-8">
            {GAMES.map((game) => (
              <div key={game.title} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
                <div className={`h-48 bg-gradient-to-r ${game.color}`}></div>
                <div className="p-8">
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="text-2xl font-bold">{game.title}</h2>
                    <span className="text-xs font-semibold bg-gray-800 text-gray-300 px-3 py-1 rounded-full">{game.status}</span>
                  </div>
                  <p className="text-gray-400 mb-4">{game.desc}</p>
                  <button className="bg-purple-500 hover:bg-purple-400 text-white font-bold px-6 py-2 rounded-full transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-gray-600">
            <p>More games coming soon...</p>
          </div>
        </main>
      </div>
    </>
  );
}
