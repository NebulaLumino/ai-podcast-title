"use client";
import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [guest, setGuest] = useState("");
  const [tone, setTone] = useState("Engaging & Curiosity-Driven");
  const [episodeNum, setEpisodeNum] = useState("");
  const [duration, setDuration] = useState("30-45 min");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, guest, tone, episodeNum, duration }),
    });
    const data = await res.json();
    setOutput(data.result || data.error || "No output.");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
          🎙️ AI Podcast Title & Hook Generator
        </h1>
        <p className="text-gray-400 mb-8">Generate irresistible episode titles and opening hooks that hook listeners in the first 30 seconds.</p>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Episode Topic / Theme</label>
              <input value={topic} onChange={e => setTopic(e.target.value)} required placeholder="e.g. The Future of AI in Healthcare" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Guest / Co-host (optional)</label>
              <input value={guest} onChange={e => setGuest(e.target.value)} placeholder="e.g. Dr. Jane Smith" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tone</label>
              <select value={tone} onChange={e => setTone(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>Engaging &amp; Curiosity-Driven</option>
                <option>Provocative &amp; Bold</option>
                <option>Storytelling &amp; Narrative</option>
                <option>Expert &amp; Authoritative</option>
                <option>Humorous &amp; Relatable</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Episode Number (optional)</label>
              <input value={episodeNum} onChange={e => setEpisodeNum(e.target.value)} placeholder="e.g. #142" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-1">Episode Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>15-20 min</option>
                <option>30-45 min</option>
                <option>60-90 min</option>
                <option>90+ min</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 bg-gradient-to-r from-purple-500 to-purple-700 hover:opacity-90 disabled:opacity-50 shadow-lg shadow-purple-500/20">
            {loading ? "Generating Hooks & Titles…" : "✨ Generate Title & Hook"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3 text-gray-200">🎧 Generated Output</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}
