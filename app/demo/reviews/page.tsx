"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { DemoLayout } from "@/components/templates/DemoLayout";
import {
  PLATFORMS,
  REVIEW_BUSINESS_TYPES,
  REVIEWS,
  type ReviewPlatform,
  TONES,
} from "@/lib/config/reviews";
import { useCopyToClipboard } from "@/lib/hooks/useCopyToClipboard";
import { useStreamedText } from "@/lib/hooks/useStreamedText";
import { logToSheet } from "@/lib/logToSheet";
import { generateReviewResponse } from "@/lib/mockAI";

export default function ReviewsDemo() {
  const [platform, setPlatform] = useState<ReviewPlatform>("google");
  const platformReviews = REVIEWS[platform];
  const [selectedReview, setSelectedReview] = useState(platformReviews[0]);
  const [businessName, setBusinessName] = useState("Casa Fuego Restaurant");
  const [businessType, setBusinessType] = useState("Restaurant");
  const [tone, setTone] = useState("Friendly");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { copiedKey, copy } = useCopyToClipboard();
  const { displayText, isStreaming } = useStreamedText(response);

  const activePlatform = PLATFORMS.find((p) => p.key === platform) ?? PLATFORMS[0];

  function switchPlatform(key: ReviewPlatform) {
    setPlatform(key);
    setSelectedReview(REVIEWS[key][0]);
    setResponse(null);
  }

  async function handleGenerate() {
    setLoading(true);
    setResponse(null);
    const result = await generateReviewResponse(
      selectedReview.text,
      businessName,
      businessType,
      tone,
      selectedReview.sentiment
    );
    setResponse(result);
    logToSheet("Reviews", [
      new Date().toISOString(),
      platform,
      businessName,
      selectedReview.sentiment,
      tone,
      selectedReview.reviewer,
      result.slice(0, 200),
    ]);
    setLoading(false);
  }

  function handleCopy() {
    if (response) {
      copy("response", response);
    }
  }

  return (
    <DemoLayout
      title="AI Review Response Generator"
      subtitle="Respond to every review in under 10 seconds"
      maxWidth="lg"
    >
      {/* Platform selector */}
      <div className="flex gap-2 mb-6">
        {PLATFORMS.map((p) => (
          <button
            type="button"
            key={p.key}
            onClick={() => switchPlatform(p.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${
              platform === p.key
                ? "border-brand-300 bg-brand-50 text-brand-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full ${p.bgColor} flex items-center justify-center flex-shrink-0`}
            >
              <span className="text-white text-xs font-bold">{p.icon}</span>
            </div>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Inputs */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              {activePlatform.label} &mdash; Select a Review
            </p>
            <div className="space-y-2">
              {platformReviews.map((review) => (
                <button
                  type="button"
                  key={review.id}
                  onClick={() => {
                    setSelectedReview(review);
                    setResponse(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                    selectedReview.id === review.id
                      ? "border-brand-300 bg-brand-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700">{review.label}</span>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-2">
                    &ldquo;{review.text}&rdquo;
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Your Business
            </p>
            <div className="space-y-3">
              <div>
                <label htmlFor="biz-name" className="text-xs font-medium text-gray-500 block mb-1">
                  Business Name
                </label>
                <input
                  id="biz-name"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                  placeholder="Your business name"
                />
              </div>
              <div>
                <label htmlFor="biz-type" className="text-xs font-medium text-gray-500 block mb-1">
                  Business Type
                </label>
                <select
                  id="biz-type"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                >
                  {REVIEW_BUSINESS_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Response Tone</p>
                <div className="grid grid-cols-2 gap-2">
                  {TONES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTone(t)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                        tone === t
                          ? "bg-brand-400 text-white border-brand-400"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Button fullWidth size="lg" onClick={handleGenerate} disabled={loading}>
            {loading ? "Generating response…" : "Generate Response →"}
          </Button>
        </div>

        {/* Right: Output */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {selectedReview.reviewer.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">{selectedReview.reviewer}</p>
                <div className="flex gap-0.5 mt-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`text-xs ${n <= selectedReview.stars ? "text-yellow-400" : "text-gray-200"}`}
                    >
                      &starf;
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div
                  className={`w-4 h-4 rounded-full ${activePlatform.bgColor} flex items-center justify-center`}
                >
                  <span className="text-white text-[8px] font-bold">{activePlatform.icon}</span>
                </div>
                <span className="text-xs text-gray-400">
                  {activePlatform.label.replace(" Reviews", "")}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-700">&ldquo;{selectedReview.text}&rdquo;</p>
            <p className="text-xs text-gray-400 mt-2">{selectedReview.date}</p>
          </div>

          {!response && !loading && (
            <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-10 text-center">
              <p className="text-gray-400 text-sm">Your AI-generated response will appear here</p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className={`w-6 h-6 rounded-full ${activePlatform.bgColor} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white text-xs font-bold">{activePlatform.icon}</span>
                </div>
                <span className={`text-xs font-semibold ${activePlatform.color}`}>
                  Owner Response
                </span>
              </div>
              <div className="space-y-2 animate-pulse">
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-5/6" />
                <div className="h-3 bg-gray-200 rounded w-4/6" />
                <div className="h-3 bg-gray-200 rounded w-full" />
              </div>
            </div>
          )}

          {response && !loading && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full ${activePlatform.bgColor} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-white text-xs font-bold">{activePlatform.icon}</span>
                  </div>
                  <span className={`text-xs font-semibold ${activePlatform.color}`}>
                    Owner Response
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  {tone} &middot; AI generated &middot;{" "}
                  {activePlatform.label.replace(" Reviews", "")}
                </span>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed">
                {displayText}
                {isStreaming && (
                  <span className="inline-block w-1.5 h-4 bg-brand-400 ml-0.5 animate-pulse" />
                )}
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="secondary" fullWidth onClick={handleCopy}>
                  {copiedKey === "response" ? "✓ Copied!" : "Copy Response"}
                </Button>
                <Button variant="ghost" fullWidth onClick={handleGenerate}>
                  Regenerate
                </Button>
              </div>
            </div>
          )}

          {/* Connected platforms */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Connected Platforms
            </p>
            <div className="space-y-2">
              {PLATFORMS.map((p) => (
                <div key={p.key} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50">
                  <div
                    className={`w-8 h-8 rounded-lg ${p.bgColor} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-white text-sm font-bold">{p.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{p.label}</p>
                    <p className="text-xs text-gray-500">
                      {p.key === "google"
                        ? "Google Business Profile connected"
                        : "Yelp Business Owner connected"}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex-shrink-0">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["⚡", "Under 10 seconds per response"],
                ["🎯", "Tone-matched to your brand"],
                ["📈", "Improves your search ranking"],
                ["🤖", "Scale to 100+ reviews/month"],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-2 text-xs text-brand-700">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DemoLayout>
  );
}
