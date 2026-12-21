import { useState } from 'react';
import { Plus, Trash2, ArrowRight, Save, X } from 'lucide-react';
import type { Article, ResearchSource, ResearchStatus, ResearchTopic } from '../../types/cms';
import {
  deleteResearchTopicAdmin,
  saveResearchTopicAdmin,
  slugify,
} from '../../lib/supabase/cms';
import { getSafeExternalUrl } from '../../lib/security';

interface ResearchTopicsManagerProps {
  actorUid: string;
  topics: ResearchTopic[];
  onRefresh: () => Promise<void>;
  onConvertToDraft: (draft: Partial<Article>) => void;
}

const SOURCE_TYPES: Array<{ value: ResearchSource['type']; label: string }> = [
  { value: 'reddit', label: 'Reddit' },
  { value: 'x', label: 'X / Twitter' },
  { value: 'google_trends', label: 'Google Trends' },
  { value: 'official_docs', label: 'Official Docs' },
  { value: 'web', label: 'Web Source' },
];

const STATUS_OPTIONS: ResearchStatus[] = ['new', 'evaluating', 'approved', 'converted', 'archived'];

export function ResearchTopicsManager({
  actorUid,
  topics,
  onRefresh,
  onConvertToDraft,
}: ResearchTopicsManagerProps) {
  const [editing, setEditing] = useState<Partial<ResearchTopic> | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const openNew = () => {
    setError(null);
    setEditing({
      title: '',
      description: '',
      category: '',
      proposedKeywords: [],
      searchIntent: '',
      opportunityScore: 50,
      researchSources: [],
      audienceQuestions: [],
      trendSignals: [],
      editorialNotes: '',
      status: 'new',
    });
  };

  const handleSave = async () => {
    if (!editing?.title?.trim()) {
      setError('Topic title is required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await saveResearchTopicAdmin(
        actorUid,
        {
          ...editing,
          title: editing.title.trim(),
        },
        editing.id,
      );
      setEditing(null);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save research topic.');
    } finally {
      setSaving(false);
    }
  };

  const handleConvert = (topic: ResearchTopic) => {
    const contentLines = [
      '## Overview',
      '',
      topic.description || 'Expand this section with verified findings.',
      '',
      ...(topic.audienceQuestions.length > 0
        ? ['## Key Questions', '', ...topic.audienceQuestions.map((q) => `### ${q}\n`), '']
        : []),
      ...(topic.editorialNotes ? ['## Editorial Notes', '', topic.editorialNotes, ''] : []),
    ];

    onConvertToDraft({
      title: topic.title,
      slug: slugify(topic.title),
      excerpt: topic.description,
      primaryKeyword: topic.proposedKeywords[0] || '',
      secondaryKeywords: topic.proposedKeywords.slice(1),
      searchIntent: topic.searchIntent,
      content: contentLines.join('\n'),
      externalSources: topic.researchSources
        .map((s) => ({ label: s.title, url: s.url }))
        .filter((s) => Boolean(getSafeExternalUrl(s.url))),
      status: 'draft',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-[#9A978A] max-w-2xl">
          Manually curate verified research dossiers, audience questions, and source links. Convert
          approved topics directly into editorial drafts.
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-4 py-2 text-xs font-semibold text-[#000000] hover:bg-[#ECEAD9] cursor-pointer shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          New Topic
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-[#4D2923] bg-[#1B0F0D] px-4 py-2.5 text-xs text-[#F2B8B0]">
          {error}
        </div>
      )}

      {editing && (
        <div className="rounded-2xl border border-[#262626] bg-[#0B0B0B] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#DEDBC8]">
              {editing.id ? 'Edit Research Topic' : 'Add Research Topic'}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-[#7D7B72] hover:text-[#DEDBC8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <div className="rounded-lg border border-[#4D2923] bg-[#1B0F0D] px-3 py-2 text-xs text-[#F2B8B0]">
              {error}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Title</label>
              <input
                type="text"
                value={editing.title || ''}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Status</label>
                <select
                  value={editing.status || 'new'}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as ResearchStatus })}
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Score (0–100)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={editing.opportunityScore ?? 50}
                  onChange={(e) =>
                    setEditing({ ...editing, opportunityScore: Number(e.target.value) })
                  }
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Description</label>
              <textarea
                rows={2}
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Proposed Keywords (comma-separated)</label>
              <input
                type="text"
                value={(editing.proposedKeywords || []).join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    proposedKeywords: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Search Intent</label>
              <input
                type="text"
                value={editing.searchIntent || ''}
                onChange={(e) => setEditing({ ...editing, searchIntent: e.target.value })}
                placeholder="Informational / Commercial"
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Audience Questions (one per line)</label>
              <textarea
                rows={3}
                value={(editing.audienceQuestions || []).join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    audienceQuestions: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Trend Signals (one per line)</label>
              <textarea
                rows={3}
                value={(editing.trendSignals || []).join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    trendSignals: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Research Sources</label>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      researchSources: [
                        ...(editing.researchSources || []),
                        { type: 'web', title: '', url: '' },
                      ],
                    })
                  }
                  className="text-xs text-[#DEDBC8] hover:underline cursor-pointer"
                >
                  + Add Source
                </button>
              </div>
              {(editing.researchSources || []).map((src, idx) => (
                <div key={idx} className="grid gap-2 sm:grid-cols-4">
                  <select
                    value={src.type}
                    onChange={(e) => {
                      const list = [...(editing.researchSources || [])];
                      list[idx] = { ...list[idx], type: e.target.value as ResearchSource['type'] };
                      setEditing({ ...editing, researchSources: list });
                    }}
                    className="rounded border border-[#262626] bg-[#050505] px-2.5 py-1.5 text-xs text-[#DEDBC8]"
                  >
                    {SOURCE_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={src.title}
                    onChange={(e) => {
                      const list = [...(editing.researchSources || [])];
                      list[idx] = { ...list[idx], title: e.target.value };
                      setEditing({ ...editing, researchSources: list });
                    }}
                    placeholder="Source title"
                    className="rounded border border-[#262626] bg-[#050505] px-2.5 py-1.5 text-xs text-[#DEDBC8]"
                  />
                  <input
                    type="url"
                    value={src.url}
                    onChange={(e) => {
                      const list = [...(editing.researchSources || [])];
                      list[idx] = { ...list[idx], url: e.target.value };
                      setEditing({ ...editing, researchSources: list });
                    }}
                    placeholder="https://…"
                    className="rounded border border-[#262626] bg-[#050505] px-2.5 py-1.5 text-xs text-[#DEDBC8]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        researchSources: (editing.researchSources || []).filter((_, i) => i !== idx),
                      })
                    }
                    className="text-left sm:text-right text-[11px] text-[#C89C96] hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Editorial Notes</label>
              <textarea
                rows={3}
                value={editing.editorialNotes || ''}
                onChange={(e) => setEditing({ ...editing, editorialNotes: e.target.value })}
                className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full border border-[#2A2A2A] px-4 py-1.5 text-xs text-[#A6A396] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DEDBC8] px-4 py-1.5 text-xs font-semibold text-[#000000] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Topic
            </button>
          </div>
        </div>
      )}

      {topics.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#2A2A2A] bg-[#0A0A0A] p-12 text-center space-y-2">
          <p className="text-sm text-[#DEDBC8]">No research topics recorded yet.</p>
          <p className="text-xs text-[#7D7B72]">
            Add topics with verified sources and proposed keywords to build your editorial pipeline.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#2A2A2A] bg-[#141414] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#A6A396]">
                    {topic.status}
                  </span>
                  <span className="text-[11px] font-mono text-[#7D7B72]">
                    Score: {topic.opportunityScore}/100
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#DEDBC8]">{topic.title}</h3>
                {topic.description && (
                  <p className="text-xs leading-relaxed text-[#9A978A]">{topic.description}</p>
                )}
                {topic.proposedKeywords.length > 0 && (
                  <p className="text-[11px] text-[#7D7B72]">
                    Keywords: {topic.proposedKeywords.join(', ')}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1A1A1A] pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(topic)}
                    className="rounded border border-[#2A2A2A] px-2.5 py-1 text-[11px] text-[#DEDBC8] cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleConvert(topic)}
                    className="inline-flex items-center gap-1 rounded border border-[#2C4E37] bg-[#0E1E13] px-2.5 py-1 text-[11px] text-[#9CD8B0] cursor-pointer"
                  >
                    Convert to Draft
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {confirmDelete === topic.id ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={async () => {
                        setError(null);
                        try {
                          await deleteResearchTopicAdmin(actorUid, topic.id, topic.title);
                          setConfirmDelete(null);
                          await onRefresh();
                        } catch (err) {
                          setError(err instanceof Error ? err.message : 'Unable to delete research topic.');
                        }
                      }}
                      className="rounded border border-[#6E2D24] bg-[#29110E] px-2 py-1 text-[11px] text-[#F2B8B0] cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(null)}
                      className="text-[11px] text-[#7D7B72] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(topic.id)}
                    aria-label={`Delete ${topic.title}`}
                    className="text-[#7D7B72] hover:text-[#F2B8B0] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
