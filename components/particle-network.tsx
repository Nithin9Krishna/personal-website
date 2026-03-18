"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: "8%", y: "18%" }, { x: "20%", y: "42%" }, { x: "34%", y: "20%" },
  { x: "48%", y: "54%" }, { x: "62%", y: "26%" }, { x: "76%", y: "46%" },
  { x: "88%", y: "18%" }, { x: "70%", y: "72%" }, { x: "28%", y: "74%" }
];

const lines = [
  [0,1],[1,2],[2,4],[4,6],[1,3],[3,5],[5,7],[3,8],[8,7],[2,3],[4,5]
];

export function ParticleNetwork() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
        {lines.map(([a,b], i) => (
          <motion.line
            key={i}
            x1={parseFloat(nodes[a].x)} y1={parseFloat(nodes[a].y)}
            x2={parseFloat(nodes[b].x)} y2={parseFloat(nodes[b].y)}
            stroke="url(#grad)" strokeWidth="0.18"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: i * 0.08 }}
          />
        ))}
        <defs>
          <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]"
          style={{ left: node.x, top: node.y }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.55, 1, 0.55] }}
          transition={{ repeat: Infinity, duration: 2.4 + i * 0.2 }}
        />
      ))}
    </div>
  );
}
