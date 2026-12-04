import { ChevronDown, Eye, EyeOff, Lock } from "lucide-react";
import React, { useState } from "react";

export default function ModelHub({
  PROVIDER_CONFIG,
  ALL_CAPABILITIES,
  INITIAL_MODELS,
}) {
  const [models, setModels] = useState(INITIAL_MODELS);
  const [provider, setProvider] = useState("Google Gemini");
  const [modelName, setModelName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [selectedCapabilities, setSelectedCapabilities] = useState(["Vision"]);

  const toggleModel = (id) => {
    setModels((prev) =>
      prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)),
    );
  };

  const toggleCapability = (cap) => {
    setSelectedCapabilities((prev) =>
      prev.includes(cap) ? prev.filter((item) => item !== cap) : [...prev, cap],
    );
  };

  const handleAddModel = (e) => {
    e.preventDefault();
    if (!modelName.trim()) return;

    const newModel = {
      id: String(Date.now()),
      provider,
      modelName: modelName.trim(),
      capabilities:
        selectedCapabilities.length > 0 ? selectedCapabilities : ["Vision"],
      enabled: true,
    };

    setModels((prev) => [...prev, newModel]);
    setModelName("");
    setApiKey("");
    setSelectedCapabilities(["Vision"]);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Heading */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          AI Model Hub
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Configure which AI models power your analysis
        </p>
      </div>

      {/* Active Models */}
      <section className="mb-8">
        <h2 className="mb-3.5 text-sm font-semibold text-white">
          Active Models
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {models.map((model) => {
            const config =
              PROVIDER_CONFIG[model.provider] ||
              PROVIDER_CONFIG["Google Gemini"];
            const Icon = config.icon;

            return (
              <div
                key={model.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121218] p-4"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${config.badgeClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-white">
                        {model.provider}
                      </h3>
                      <p className="truncate font-mono text-xs text-cyan-400">
                        {model.modelName}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {model.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-neutral-300"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={model.enabled}
                    aria-label={`Toggle ${model.provider}`}
                    onClick={() => toggleModel(model.id)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      model.enabled
                        ? "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.45)]"
                        : "bg-neutral-700"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        model.enabled ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/10"
                  >
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add New Model */}
      <section>
        <h2 className="mb-3.5 text-sm font-semibold text-white">
          Add New Model
        </h2>

        <form
          onSubmit={handleAddModel}
          className="space-y-4 rounded-xl border border-white/10 bg-[#121218] p-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Select Provider */}
            <div>
              <label
                htmlFor="provider"
                className="mb-1.5 block text-xs font-medium text-neutral-300"
              >
                Select Provider
              </label>
              <div className="relative">
                <select
                  id="provider"
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-white/10 bg-[#181922] px-3.5 py-2.5 pr-9 text-sm text-white focus:border-violet-500 focus:outline-none"
                >
                  <option value="Google Gemini">Google Gemini</option>
                  <option value="OpenAI">OpenAI</option>
                  <option value="Groq">Groq</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              </div>
            </div>

            {/* Model Name */}
            <div>
              <label
                htmlFor="modelName"
                className="mb-1.5 block text-xs font-medium text-neutral-300"
              >
                Model Name
              </label>
              <input
                id="modelName"
                type="text"
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                placeholder="e.g. gemini-2.0-flash"
                className="w-full rounded-lg border border-white/10 bg-[#181922] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          {/* API Key */}
          <div>
            <label
              htmlFor="apiKey"
              className="mb-1.5 block text-xs font-medium text-neutral-300"
            >
              API Key
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-[#181922] px-3.5 py-2.5 focus-within:border-violet-500">
              <input
                id="apiKey"
                type={showApiKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your provider API key"
                className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowApiKey((prev) => !prev)}
                aria-label="Toggle API key visibility"
                className="ml-2 shrink-0 text-neutral-400 hover:text-neutral-200"
              >
                {showApiKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <span className="mb-2 block text-xs font-medium text-neutral-300">
              Capabilities
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_CAPABILITIES.map((cap) => {
                const isSelected = selectedCapabilities.includes(cap);
                return (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => toggleCapability(cap)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? "border-violet-500 bg-violet-600/30 text-white"
                        : "border-white/10 bg-white/5 text-neutral-400 hover:border-white/20 hover:text-neutral-200"
                    }`}
                  >
                    {cap}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-violet-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >
            Add Model
          </button>
        </form>
      </section>

      {/* Security Notice */}
      <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121218] px-4 py-3.5">
        <Lock className="h-4 w-4 shrink-0 text-cyan-400" />
        <p className="text-xs text-neutral-400">
          Your API keys are encrypted and stored securely. Never shared or
          logged.
        </p>
      </div>
    </main>
  );
}
