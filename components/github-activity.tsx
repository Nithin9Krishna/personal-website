"use client";

import { motion } from "framer-motion";

export function GitHubActivity({ username }: { username: string }) {
  const cells = Array.from({ length: 84 }, (_, i) => ((i * 7) % 5) + 1);

  return (
    <div className="section-shell rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-muted">GitHub Activity</p>
          <h3 className="mt-2 text-2xl font-semibold">Contribution-style signal map</h3>
        </div>
        <a className="text-sm text-cyan-300" href={`https://github.com/${username}`} target="_blank">View GitHub</a>
      </div>
      <div className="grid grid-cols-12 gap-2 md:grid-cols-14">
        {cells.map((value, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: index * 0.01 }}
            className="aspect-square rounded-md"
            style={{
              background: value === 1 ? "rgba(148,163,184,0.12)" : value === 2 ? "rgba(34,211,238,0.25)" : value === 3 ? "rgba(96,165,250,0.35)" : value === 4 ? "rgba(124,58,237,0.5)" : "rgba(168,85,247,0.7)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
