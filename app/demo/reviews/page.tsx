"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { CtaSection } from "@/components/organisms/CtaSection";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { generateReviewResponse } from "@/lib/mockAI";

const REVIEWS = [
  {
    id: "positive",
    stars: 5,
    label: "\u2B50\u2B50\u2B50\u2B50\u2B50 Positive",
    reviewer: "Sarah M.",
    text: "Best tacos in town! The al pastor was perfectly seasoned and the service was incredibly fast. We'll definitely be back every Friday.",
    sentiment: "positive" as const,
  },
  {
    id: "negative",
    stars: 2,
    label: "\u2B50\u2B50 Negative",
    reviewer: "David K.",
    text: "Waited 45 minutes for our food and it came out cold. The server never checked on us. Really disappointed \u2014 we've been coming here for years.",
    sentiment: "negative" as const,
  },
  {
    id: "mixed",
    stars: 3,
    label: "\u2B50\u2B50\u2B50 Mixed",
    reviewer: "Lisa T.",
    text: "Food was fantastic but parking was a nightmare and the wait time wasn't communicated well. The margaritas made up for it though!",
    sentiment: "mixed" as const,
  },
];

const BUSINESS_TYPES = ["Restaurant", "Cafe", "Bar & Nightlife", "Bakery", "Food Truck"];
const TONES = ["Very Formal", "Professional", "Friendly", "Very Casual"];

export default function ReviewsDemo() {
  const [selectedReview, setSelectedReview] = useState(REVIEWS[0]);
  const [businessName, setBusinessName] = useState("Casa Fuego Restaurant");
  const [businessType, setBusinessType] = useState("Restaurant");
  const [tone, setTone] = useState("Friendly");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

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
    setLoading(false);
  }

  function handleCopy() {
    if (response) {
      navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <DemoLayout
      demoNumber={6}
      title="AI Review Response Generator"
      subtitle="Respond to every review in under 10 seconds"
      maxWidth="lg"
    >
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Inputs */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Select a Review
            </p>
            <div className="space-y-2">
              {REVIEWS.map((review) => (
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
                  <div className="text-xs font-semibold text-gray-700 mb-1">{review.label}</div>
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
                  {BUSINESS_TYPES.map((t) => (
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
            {loading ? "Generating response\u2026" : "Generate Response \u2192"}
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
              <span className="text-xs text-gray-400 flex-shrink-0">Google Review</span>
            </div>
            <p className="text-sm text-gray-700">&ldquo;{selectedReview.text}&rdquo;</p>
          </div>

          {!response && !loading && (
            <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-10 text-center">
              <p className="text-gray-400 text-sm">Your AI-generated response will appear here</p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">G</span>
                </div>
                <span className="text-xs font-semibold text-green-700">Owner Response</span>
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
                  <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">G</span>
                  </div>
                  <span className="text-xs font-semibold text-green-700">Owner Response</span>
                </div>
                <span className="text-xs text-gray-400">{tone} &middot; AI generated</span>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed">{response}</p>
              <div className="flex gap-2 mt-4">
                <Button variant="secondary" fullWidth onClick={handleCopy}>
                  {copied ? "\u2713 Copied!" : "Copy Response"}
                </Button>
                <Button variant="ghost" fullWidth onClick={handleGenerate}>
                  Regenerate
                </Button>
              </div>
            </div>
          )}

          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["\u26A1", "Under 10 seconds per response"],
                ["\uD83C\uDFAF", "Tone-matched to your brand"],
                ["\uD83D\uDCC8", "Improves your Google ranking"],
                ["\uD83E\uDD16", "Scale to 100+ reviews/month"],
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

      <CtaSection
        title="Automate responses for all your reviews"
        subtitle="Connect your Google Business Profile and never miss a review again"
        buttonText="Book a Free Consultation \u2192"
      />
    </DemoLayout>
  );
}
