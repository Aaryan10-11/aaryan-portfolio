import React from "react";
import {
  siPython, siFastapi, siCelery, siRedis, siMysql, siLangchain, siLanggraph,
  siHuggingface, siOllama, siGit, siGithub, siDocker, siLeetcode, siPostgresql, siNextdotjs
} from "simple-icons";
import {
  Bot, BrainCircuit, FileSearch, Network, MessageSquareCode, Cpu, Webhook, Zap,
  Database, Boxes, Cloud, Code2, Bug, Layers, Workflow, MonitorCog, Shapes, Table2
} from "lucide-react";

// Real logos for tools and brands; line icons for concepts that have no logo.
const BRAND = {
  "Python": siPython, "FastAPI": siFastapi, "Celery": siCelery, "Redis": siRedis,
  "MySQL": siMysql, "LangChain": siLangchain, "LangGraph": siLanggraph,
  "Hugging Face": siHuggingface, "Ollama": siOllama, "Git": siGit,
  "GitHub": siGithub, "Docker": siDocker, "PostgreSQL": siPostgresql, "Next.js": siNextdotjs
};

const LINE = {
  "Agentic AI": Bot, "LLMs": BrainCircuit, "RAG": FileSearch,
  "Multi-agent systems": Network, "Prompt engineering": MessageSquareCode,
  "Local LLMs": Cpu, "REST APIs": Webhook, "Async Python": Zap,
  "SQL": Table2, "Vector databases": Boxes, "AWS": Cloud, "VS Code": Code2,
  "Testing and debugging": Bug, "Data structures": Layers, "Algorithms": Workflow,
  "Operating systems": MonitorCog, "DBMS": Database, "OOP": Shapes
};

// Logos that are near-black would vanish on the dark page; draw those in cream.
const visible = hex => {
  const n = parseInt(hex, 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70 ? "#f2efe6" : `#${hex}`;
};

export function SkillIcon({ name }) {
  const brand = BRAND[name];
  if (brand) {
    return (
      <svg className="chip-icon" viewBox="0 0 24 24" aria-hidden="true" style={{ "--c": visible(brand.hex) }}>
        <path d={brand.path} fill="currentColor" />
      </svg>
    );
  }
  const Icon = LINE[name];
  return Icon ? <Icon className="chip-icon chip-icon-line" aria-hidden="true" strokeWidth={1.8} /> : null;
}

// LeetCode has no lucide icon, so use its logo in the current text colour.
export function LeetCodeIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={siLeetcode.path} fill="currentColor" />
    </svg>
  );
}
