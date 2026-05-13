import Head from "next/head";
import Link from "next/link";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <>
      <Head>
        <title>Contact — NYLE</title>
      </Head>
      <div className="min-h-screen bg-gray-950 text-white">
        <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tight text-purple-400">NYLE</Link>
          <nav className="flex gap-6 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/games" className="hover:text-white transition-colors">Games</Link>
            <Link href="/team" className="hover:text-white transition-colors">Team</Link>
            <Link href="/contact" className="text-white">Contact</Link>
          </nav>
        </header>

        <main className="max-w-2xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-black mb-8">Get in Touch</h1>

          <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-800 space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-600 border border-gray-700 focus:border-purple-500 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-600 border border-gray-700 focus:border-purple-500 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="5"
                className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-600 border border-gray-700 focus:border-purple-500 focus:outline-none resize-none"
                placeholder="Your message..."
              ></textarea>
            </div>
            <button type="submit" className="w-full bg-purple-500 hover:bg-purple-400 text-white font-bold py-3 rounded-full transition-colors">
              Send Message
            </button>
          </form>

          {submitted && (
            <div className="mt-6 bg-green-900/20 border border-green-800 rounded-2xl p-4 text-green-300 text-center">
              ✓ Message sent! We'll get back to you soon.
            </div>
          )}

          <div className="mt-12 text-center text-gray-600">
            <p>Or email us at <span className="text-gray-400">hello@nylestyle.com</span></p>
          </div>
        </main>
      </div>
    </>
  );
}
