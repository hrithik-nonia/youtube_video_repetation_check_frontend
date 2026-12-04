"use client";

import React, { useRef, useState } from "react";
import { Video, CloudUpload, AudioLines, FileAudio } from "lucide-react";

// components imports
import NavBar from "../components/NavBar";

function RiskRing({ percent, colorClass, size = 64, strokeWidth = 5 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-neutral-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={colorClass}
        />
      </svg>
      <span className="absolute text-sm font-semibold text-white">
        {percent}%
      </span>
    </div>
  );
}

export default function Home() {
  const videoInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const [videoDragging, setVideoDragging] = useState(false);
  const [audioDragging, setAudioDragging] = useState(false);

  const [videoScan, setVideoScan] = useState({
    filename: "channel_intro_v3.mp4",
    riskLevel: "MEDIUM",
    visualRisk: 18,
    visualNote: "Distinct b-roll and scene cuts detected.",
    audioRisk: 42,
    audioNote: "Repeated background loop between 01:12 and 02:45.",
    summary:
      "Visual variety is strong, but the looped backing track raises moderate reused-content risk. Adding original voiceover commentary or varying the audio bed will lower monetization risk.",
  });

  const [audioScan, setAudioScan] = useState({
    filename: "podcast_ep14_master.mp3",
    riskLevel: "LOW",
    audioRisk: 12,
  });

  const handleVideoFile = (file) => {
    if (!file) return;
    setVideoScan((prev) => ({
      ...prev,
      filename: file.name,
    }));
  };

  const handleAudioFile = (file) => {
    if (!file) return;
    setAudioScan((prev) => ({
      ...prev,
      filename: file.name,
    }));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-neutral-100">
      {/* NavBar */}
      <NavBar />

      {/* Main Content */}
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {/* Video Repetition Check */}
        <section>
          <div className="mb-3.5 flex items-center gap-2">
            <Video className="h-4 w-4 text-violet-500" />
            <h1 className="text-base font-semibold text-white">
              Video Repetition Check
            </h1>
          </div>

          {/* Video Dropzone */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => videoInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                videoInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setVideoDragging(true);
            }}
            onDragLeave={() => setVideoDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setVideoDragging(false);
              handleVideoFile(e.dataTransfer.files?.[0]);
            }}
            className={`cursor-pointer rounded-xl border border-dashed px-6 py-12 text-center transition-colors ${
              videoDragging
                ? "border-violet-500 bg-violet-500/10"
                : "border-white/15 bg-[#121218] hover:border-violet-500/50"
            }`}
          >
            <input
              ref={videoInputRef}
              type="file"
              accept="video/mp4,video/quicktime"
              onChange={(e) => handleVideoFile(e.target.files?.[0])}
              className="hidden"
            />
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
              <CloudUpload className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-white">
              Drop your video here or click to upload
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              Supports MP4, MOV up to 5GB
            </p>
          </div>

          {/* Latest Video Scan Card */}
          <div className="mt-4 rounded-xl border border-white/10 bg-[#121218] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-neutral-400">Latest Video Scan</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {videoScan.filename}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-xs text-neutral-400">
                  Monetization Risk Level
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {videoScan.riskLevel}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-b border-white/10 py-5 sm:grid-cols-2">
              <div className="flex items-center gap-4">
                <RiskRing
                  percent={videoScan.visualRisk}
                  colorClass="text-emerald-500"
                />
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Visual Repetition Risk
                  </h2>
                  <p className="mt-1 text-xs text-neutral-400">
                    {videoScan.visualNote}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <RiskRing
                  percent={videoScan.audioRisk}
                  colorClass="text-amber-500"
                />
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Audio Repetition Risk
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    {videoScan.audioNote}
                  </p>
                </div>
              </div>
            </div>

            <p className="pt-4 text-xs leading-relaxed text-neutral-400">
              {videoScan.summary}
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-neutral-500">or check audio only</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Audio Quick Check */}
        <section>
          <div className="mb-3.5 flex items-center gap-2">
            <AudioLines className="h-4 w-4 text-cyan-400" />
            <h2 className="text-base font-semibold text-white">
              Audio Quick Check
            </h2>
          </div>

          {/* Audio Dropzone */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => audioInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                audioInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setAudioDragging(true);
            }}
            onDragLeave={() => setAudioDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setAudioDragging(false);
              handleAudioFile(e.dataTransfer.files?.[0]);
            }}
            className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dashed px-5 py-4 transition-colors ${
              audioDragging
                ? "border-violet-500 bg-violet-500/10"
                : "border-white/15 bg-[#121218] hover:border-violet-500/50"
            }`}
          >
            <input
              ref={audioInputRef}
              type="file"
              accept=".mp3,.wav,audio/mpeg,audio/wav"
              onChange={(e) => handleAudioFile(e.target.files?.[0])}
              className="hidden"
            />
            <FileAudio className="h-4 w-4 text-violet-400" />
            <span className="text-sm font-medium text-neutral-200">
              Drop MP3 / WAV file here
            </span>
          </div>

          {/* Audio Result Card */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#121218] px-5 py-4">
            <div className="flex items-center gap-4">
              <RiskRing
                percent={audioScan.audioRisk}
                colorClass="text-emerald-500"
                size={60}
              />
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Audio Repetition Risk
                </h3>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-neutral-400">
                  Natural cadence and unique spoken segments throughout{" "}
                  {audioScan.filename}.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs text-neutral-400">
                Monetization Risk
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {audioScan.riskLevel}
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
