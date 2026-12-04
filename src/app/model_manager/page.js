"use client";

import { Sparkles, Cpu, Gauge } from "lucide-react";

// components imports
import NavBar from "../../components/NavBar";
import ModelHub from "../../components/ModelHub";

const PROVIDER_CONFIG = {
  "Google Gemini": {
    icon: Sparkles,
    badgeClass: "border-violet-500/30 bg-violet-600/20 text-violet-400",
  },
  OpenAI: {
    icon: Cpu,
    badgeClass: "border-cyan-500/30 bg-cyan-600/20 text-cyan-400",
  },
  Groq: {
    icon: Gauge,
    badgeClass: "border-amber-500/30 bg-amber-600/20 text-amber-400",
  },
};

const ALL_CAPABILITIES = [
  "Vision",
  "Transcription",
  "Embedding",
  "Text Analysis",
];

const INITIAL_MODELS = [
  {
    id: "1",
    provider: "Google Gemini",
    modelName: "gemini-1.5-flash",
    capabilities: ["Vision", "Transcription", "Embedding"],
    enabled: true,
  },
  {
    id: "2",
    provider: "OpenAI",
    modelName: "gpt-4o-mini",
    capabilities: ["Vision", "Text Analysis"],
    enabled: true,
  },
  {
    id: "3",
    provider: "Groq",
    modelName: "whisper-large-v3",
    capabilities: ["Transcription"],
    enabled: false,
  },
];

export default function ModelHubPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-neutral-100">
      {/* Navigation Bar */}
      <NavBar />

      {/* Main Content */}
      <ModelHub
        PROVIDER_CONFIG={PROVIDER_CONFIG}
        ALL_CAPABILITIES={ALL_CAPABILITIES}
        INITIAL_MODELS={INITIAL_MODELS}
      />
    </div>
  );
}
