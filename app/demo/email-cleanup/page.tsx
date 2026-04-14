"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { BusinessSwitcher } from "@/components/molecules/BusinessSwitcher";
import { LoadingState } from "@/components/molecules/LoadingState";
import { SellingPointsGrid } from "@/components/organisms/SellingPointsGrid";
import { DemoLayout } from "@/components/templates/DemoLayout";
import {
  CATEGORY_STYLES,
  type EmailCategory,
  INBOX_PRESETS,
  type InboxPreset,
  MOCK_INBOXES,
} from "@/lib/config/email-cleanup";
import { logToSheet } from "@/lib/logToSheet";
import { type TriagedEmail, triageInbox } from "@/lib/mockAI";

export default function EmailCleanupDemo() {
  const [preset, setPreset] = useState<InboxPreset>("law");
  const [triaged, setTriaged] = useState<TriagedEmail[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<TriagedEmail | null>(null);
  const [archivedSpam, setArchivedSpam] = useState(false);

  const config = INBOX_PRESETS[preset];
  const emails = MOCK_INBOXES[preset];

  function switchPreset(key: string) {
    setPreset(key as InboxPreset);
    setTriaged(null);
    setSelectedEmail(null);
    setArchivedSpam(false);
  }

  async function handleTriage() {
    setLoading(true);
    setSelectedEmail(null);
    setArchivedSpam(false);
    const result = await triageInbox(preset, emails);
    setTriaged(result);
    const counts: Record<string, number> = {};
    for (const e of result) counts[e.category] = (counts[e.category] || 0) + 1;
    logToSheet("Email Cleanup", [
      new Date().toISOString(),
      config.name,
      String(result.length),
      ...Object.entries(counts).map(([k, v]) => `${k}: ${v}`),
    ]);
    setLoading(false);
  }

  const displayEmails = triaged
    ? archivedSpam
      ? triaged.filter((e) => e.category !== "Spam")
      : triaged
    : null;

  const categoryCounts = triaged
    ? triaged.reduce(
        (acc, e) => {
          acc[e.category] = (acc[e.category] || 0) + 1;
          return acc;
        },
        {} as Record<EmailCategory, number>
      )
    : null;

  const spamCount = categoryCounts?.Spam || 0;

  const bizOptions = (Object.keys(INBOX_PRESETS) as InboxPreset[]).map((key) => ({
    key,
    label: INBOX_PRESETS[key].label,
  }));

  return (
    <DemoLayout
      title="AI Email Inbox Cleanup"
      subtitle="Triage, categorize, and draft replies in seconds"
      maxWidth="lg"
    >
      <BusinessSwitcher options={bizOptions} activeKey={preset} onSelect={switchPreset} />

      {/* Untriaged inbox */}
      {!triaged && !loading && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900">{config.name} Inbox</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {emails.length} unread emails — unsorted
                </p>
              </div>
              <span className="text-xs bg-red-100 text-red-700 px-2.5 py-1 rounded-full font-semibold">
                {emails.length} unread
              </span>
            </div>
            <div className="divide-y divide-gray-50 max-h-[460px] overflow-y-auto">
              {emails.map((email) => (
                <div key={email.id} className="px-5 py-3 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-brand-400 rounded-full flex-shrink-0" />
                        <span className="text-sm font-semibold text-gray-900 truncate">
                          {email.from}
                        </span>
                        <span className="text-xs text-gray-400 flex-shrink-0">{email.date}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-800 truncate mt-0.5 ml-4">
                        {email.subject}
                      </p>
                      <p className="text-xs text-gray-500 truncate ml-4">{email.preview}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button fullWidth size="lg" onClick={handleTriage}>
            Run AI Triage
          </Button>
        </div>
      )}

      {loading && (
        <LoadingState
          title="AI is analyzing your inbox..."
          subtitle="Reading subjects, categorizing by priority, drafting replies for urgent items"
        />
      )}

      {/* Triaged inbox */}
      {displayEmails && !loading && (
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Email list */}
          <div className="lg:col-span-3 space-y-4">
            {/* Stats */}
            <div className="grid grid-cols-5 gap-2">
              {(["Urgent", "Follow-up", "FYI", "Newsletter", "Spam"] as EmailCategory[]).map(
                (cat) => (
                  <div key={cat} className={`rounded-xl p-3 text-center ${CATEGORY_STYLES[cat]}`}>
                    <div className="text-lg font-bold">{categoryCounts?.[cat] || 0}</div>
                    <div className="text-xs font-medium">{cat}</div>
                  </div>
                )
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              {!archivedSpam && spamCount > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setArchivedSpam(true);
                    if (selectedEmail?.category === "Spam") setSelectedEmail(null);
                  }}
                >
                  Archive {spamCount} Spam
                </Button>
              )}
              {archivedSpam && (
                <span className="text-xs text-green-600 font-semibold bg-green-50 px-3 py-2 rounded-lg">
                  {spamCount} spam archived
                </span>
              )}
            </div>

            {/* Email list */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 text-sm">Sorted by Priority</h2>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                  AI Triaged
                </span>
              </div>
              <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto">
                {displayEmails.map((email) => (
                  <button
                    type="button"
                    key={email.id}
                    onClick={() => setSelectedEmail(email)}
                    className={`w-full text-left px-5 py-3 hover:bg-brand-50 transition-colors ${selectedEmail?.id === email.id ? "bg-brand-50" : ""}`}
                  >
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORY_STYLES[email.category]}`}
                      >
                        {email.category}
                      </span>
                      <span className="text-sm font-semibold text-gray-900 truncate">
                        {email.from}
                      </span>
                      <span className="text-xs text-gray-400 ml-auto flex-shrink-0">
                        {email.date}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 truncate">{email.subject}</p>
                    {email.draftReply && (
                      <span className="text-xs text-brand-500 font-medium">Draft ready</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Email detail / draft reply */}
          <div className="lg:col-span-2 space-y-4">
            {!selectedEmail && (
              <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-10 text-center">
                <p className="text-gray-400 text-sm">Select an email to see details and AI draft</p>
              </div>
            )}

            {selectedEmail && (
              <>
                <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORY_STYLES[selectedEmail.category]}`}
                    >
                      {selectedEmail.category}
                    </span>
                    <span className="text-xs text-gray-400">{selectedEmail.date}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{selectedEmail.subject}</h3>
                  <p className="text-xs text-gray-500 mb-3">
                    From: {selectedEmail.from} &lt;{selectedEmail.fromEmail}&gt;
                  </p>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {selectedEmail.body}
                    </p>
                  </div>
                </div>

                {selectedEmail.draftReply && (
                  <div className="bg-white rounded-2xl border border-brand-200 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm">&#x1F916;</span>
                      <h3 className="font-semibold text-gray-900 text-sm">AI-Drafted Reply</h3>
                      <span className="ml-auto text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full font-semibold">
                        Ready to send
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed bg-brand-50 rounded-xl p-4">
                      {selectedEmail.draftReply}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" fullWidth>
                        Send Reply
                      </Button>
                      <Button size="sm" variant="secondary" fullWidth>
                        Edit Draft
                      </Button>
                    </div>
                  </div>
                )}

                {!selectedEmail.draftReply && selectedEmail.category !== "Spam" && (
                  <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 text-center">
                    <p className="text-xs text-gray-400">No reply needed — informational email</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <SellingPointsGrid
        points={[
          ["&#x1F4E8;", "Triages 100+ emails in under 30 seconds"],
          ["&#x1F3AF;", "Prioritizes urgent items so nothing gets missed"],
          ["&#x1F916;", "Drafts context-aware replies for quick send"],
          ["&#x1F6AB;", "Identifies and archives spam automatically"],
        ]}
      />
    </DemoLayout>
  );
}
