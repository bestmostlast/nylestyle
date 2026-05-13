import Head from "next/head";
import Link from "next/link";

const TEAM = [
  { name: "bestmostlast", role: "Design & Product", bio: "Creative director" },
  { name: "Co-founder", role: "Engineering", bio: "Full-stack developer" },
];

export default function Team() {
  return (
    <>
      <Head>
        <title>Team — NYLE</title>
      </Head>
      <div className="min-h-screen bg-gray-950 text-white">
        <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tight text-purple-400">NYLE</Link>
          <nav className="flex gap-6 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/games" className="hover:text-white transition-colors">Games</Link>
            <Link href="/team" className="text-white">Team</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-black mb-12">Team</h1>

          <div className="grid md:grid-cols-2 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full mb-4"></div>
                <h2 className="text-xl font-bold mb-1">{member.name}</h2>
                <p className="text-purple-400 font-semibold text-sm mb-2">{member.role}</p>
                <p className="text-gray-400">{member.bio}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <h2 className="text-xl font-bold mb-2">Interested in joining?</h2>
            <p className="text-gray-400 mb-4">We're always looking for talented people.</p>
            <Link href="/contact" className="inline-block bg-purple-500 hover:bg-purple-400 text-white font-bold px-6 py-2 rounded-full transition-colors">
              Get in Touch
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
