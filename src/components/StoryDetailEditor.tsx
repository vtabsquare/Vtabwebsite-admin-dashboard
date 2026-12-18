import React, { useState } from 'react';
import {
  Sparkles,
  Users,
  Layers,
  ListChecks,
  HeartHandshake,
  Plus,
  Trash2,
  Wand2,
  Image as ImageIcon,
  Upload,
  Video,
  Loader2,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { ProductStoryData, ProductStoryFeature } from '../types/story';
import {
  APPLICATION_STEPS,
  DASHBOARD_STEPS,
  createDefaultStoryTemplate,
} from '../data/defaultStoryTemplates';

interface StoryDetailEditorProps {
  data: ProductStoryData;
  onChange: (updated: ProductStoryData) => void;
  projectTitle: string;
  projectCategory: string;
  shortDescription?: string;
  imageUrl?: string;
  isBiDashboard?: boolean;
}

export const StoryDetailEditor: React.FC<StoryDetailEditorProps> = ({
  data,
  onChange,
  projectTitle,
  projectCategory,
  shortDescription,
  imageUrl,
  isBiDashboard = false,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'features' | 'steps' | 'helps'>('overview');
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const features = data.features || [];
  const steps = data.steps || [];
  const daily = data.daily || [];
  const savings = data.savings || [];
  const about = data.about || [];

  const handleUploadMedia = async (
    file: File,
    folder: 'images' | 'videos',
    fieldKey: string,
    onSuccess: (publicUrl: string) => void
  ) => {
    setUploadingField(fieldKey);
    try {
      const fileName = `${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const { data: uploaded, error } = await supabase.storage
        .from('product-media')
        .upload(fileName, file);
      if (error) {
        alert('Upload failed: ' + error.message);
        return;
      }
      if (uploaded) {
        const {
          data: { publicUrl },
        } = supabase.storage.from('product-media').getPublicUrl(uploaded.path);
        onSuccess(publicUrl);
      }
    } finally {
      setUploadingField(null);
    }
  };

  const handlePrefillTemplate = () => {
    if (
      !window.confirm(
        'Pre-fill empty detail sections with a template tailored to this project? Existing non-empty fields will be kept.'
      )
    ) {
      return;
    }
    const tpl = createDefaultStoryTemplate(projectTitle, projectCategory, {
      shortDescription,
      imageUrl,
    });
    onChange({
      ...tpl,
      ...data,
      headline: data.headline || tpl.headline,
      about: about.length > 0 ? about : tpl.about,
      madeFor: data.madeFor && data.madeFor.length > 0 ? data.madeFor : tpl.madeFor,
      worksWith: data.worksWith && data.worksWith.length > 0 ? data.worksWith : tpl.worksWith,
      heroShot: data.heroShot?.src ? data.heroShot : tpl.heroShot,
      features: features.length > 0 ? features : tpl.features,
      steps: steps.length > 0 ? steps : tpl.steps,
      daily: daily.length > 0 ? daily : tpl.daily,
      savings: savings.length > 0 ? savings : tpl.savings,
    });
  };

  const updateFeature = (idx: number, patch: Partial<ProductStoryFeature>) => {
    const next = [...features];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, features: next });
  };

  const moveFeature = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= features.length) return;
    const next = [...features];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ ...data, features: next });
  };

  return (
    <div className="space-y-5 border-t border-slate-200 pt-5">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-blue-50 to-cyan-50/70 p-4 rounded-2xl border border-blue-100">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {isBiDashboard ? 'BI Dashboard Detail Page Story' : 'Application Detail Page Story'}
            </h4>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Matches the new website detail layout: Hero summary, Screen Tour / Report pages, How it works, What it can do, and Who it helps.
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrefillTemplate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-blue-700 bg-white border border-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-sm transition-all cursor-pointer"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span>Pre-fill Missing Sections</span>
        </button>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={() => setActiveSubTab('overview')}
          className={`flex-1 min-w-[130px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'overview'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>1. Summary & Audience</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('features')}
          className={`flex-1 min-w-[130px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'features'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>2. Features & Photos ({features.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('steps')}
          className={`flex-1 min-w-[130px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'steps'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <ListChecks className="w-3.5 h-3.5" />
          <span>3. How It Works ({steps.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('helps')}
          className={`flex-1 min-w-[130px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'helps'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>4. Who It Helps</span>
        </button>
      </div>

      {/* ── SUB-TAB 1: SUMMARY & AUDIENCE ── */}
      {activeSubTab === 'overview' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              One-Line Headline
            </label>
            <input
              type="text"
              value={data.headline || ''}
              onChange={(e) => onChange({ ...data, headline: e.target.value })}
              placeholder="e.g. Your business figures, in reports everyone can read."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Hero Lead Paragraph (What it does)
              </label>
              <textarea
                rows={3}
                value={about[0] || ''}
                onChange={(e) => {
                  const nextAbout = [e.target.value, ...(about[1] ? [about[1]] : [])];
                  onChange({ ...data, about: nextAbout });
                }}
                placeholder="Plain-language explanation shown in the Hero section..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Second Paragraph (Problem it solves — optional)
              </label>
              <textarea
                rows={3}
                value={about[1] || ''}
                onChange={(e) => {
                  const p1 = about[0] || '';
                  const p2 = e.target.value;
                  onChange({ ...data, about: p2 ? [p1, p2] : p1 ? [p1] : [] });
                }}
                placeholder="Why teams need this..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Made For (Comma-separated roles)
              </label>
              <input
                type="text"
                value={(data.madeFor || []).join(', ')}
                onChange={(e) =>
                  onChange({
                    ...data,
                    madeFor: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="e.g. Managers and directors, Finance and sales teams"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {isBiDashboard ? 'Reads Data From (Comma-separated)' : 'Works With (Comma-separated)'}
              </label>
              <input
                type="text"
                value={(data.worksWith || []).join(', ')}
                onChange={(e) =>
                  onChange({
                    ...data,
                    worksWith: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="e.g. PostgreSQL, Microsoft Azure, Power BI, Web browsers"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>
          </div>

          {/* Main Hero / Overview Shot Caption & Flags */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                Hero / Overview Photo Caption & Tour Options
              </span>
              <span className="text-[11px] text-slate-400">
                Uses Project Image above if Photo URL below is blank
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">
                  Override Hero Photo URL (optional)
                </label>
                <input
                  type="text"
                  value={data.heroShot?.src || ''}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      heroShot: {
                        src: e.target.value,
                        alt: data.heroShot?.alt || `${projectTitle} overview`,
                        note: data.heroShot?.note || '',
                        sample: data.heroShot?.sample,
                        film: data.heroShot?.film,
                      },
                    })
                  }
                  placeholder="/media/products/... or https://..."
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">
                  Screen Tour / Report Page Caption
                </label>
                <input
                  type="text"
                  value={data.heroShot?.note || ''}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      heroShot: {
                        src: data.heroShot?.src || imageUrl || '',
                        alt: data.heroShot?.alt || `${projectTitle} overview`,
                        note: e.target.value,
                        sample: data.heroShot?.sample,
                        film: data.heroShot?.film,
                      },
                    })
                  }
                  placeholder="e.g. A published report"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">
                  Alt Description
                </label>
                <input
                  type="text"
                  value={data.heroShot?.alt || ''}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      heroShot: {
                        src: data.heroShot?.src || imageUrl || '',
                        alt: e.target.value,
                        note: data.heroShot?.note || '',
                        sample: data.heroShot?.sample,
                        film: data.heroShot?.film,
                      },
                    })
                  }
                  placeholder="Accessible description of the screen"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-1 text-xs text-slate-600">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(data.heroShot?.sample)}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      heroShot: {
                        src: data.heroShot?.src || imageUrl || '',
                        alt: data.heroShot?.alt || `${projectTitle} overview`,
                        note: data.heroShot?.note || '',
                        sample: e.target.checked,
                        film: data.heroShot?.film,
                      },
                    })
                  }
                />
                <span>Sample view with example figures</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.showVideo !== false}
                  onChange={(e) => onChange({ ...data, showVideo: e.target.checked })}
                />
                <span>Show Hero / Report Video on page</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.showSlides !== false}
                  onChange={(e) => onChange({ ...data, showSlides: e.target.checked })}
                />
                <span>Show "View the presentation" PPT button</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ── SUB-TAB 2: FEATURES & PHOTOS ("WHAT IT CAN DO" / REPORT PAGES) ── */}
      {activeSubTab === 'features' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {isBiDashboard ? 'Report Pages & Additional Highlights' : 'What It Can Do & Screen Tour Photos'}
              </p>
              <p className="text-[11px] text-slate-500">
                The first 4 titles appear as hero highlight pills. Any feature with a photo appears in the {isBiDashboard ? 'Report Viewer pages' : 'How it works Screen Tour carousel'}.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  features: [...features, { title: '', text: '' }],
                })
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Feature / Photo</span>
            </button>
          </div>

          {features.length === 0 && (
            <div className="p-6 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-500">
              No features added yet. Click "Add Feature / Photo" or "Pre-fill Missing Sections" above.
            </div>
          )}

          <div className="space-y-3">
            {features.map((feat, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-extrabold text-blue-700 font-mono">
                    #{idx + 1} {idx < 4 ? '· HERO HIGHLIGHT + CARD' : '· FEATURE CARD'}
                    {feat.shot?.src ? ' · HAS PHOTO' : ''}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveFeature(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                      title="Move Up"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveFeature(idx, 1)}
                      disabled={idx === features.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                      title="Move Down"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          features: features.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                      title="Remove Feature"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">Feature / Page Title</label>
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) => updateFeature(idx, { title: e.target.value })}
                      placeholder="e.g. Build a report by dragging"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">Description</label>
                    <input
                      type="text"
                      value={feat.text}
                      onChange={(e) => updateFeature(idx, { text: e.target.value })}
                      placeholder="Short plain-language explanation..."
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                {/* Screenshot Photo for Screen Tour / Report Viewer */}
                <div className="p-3 rounded-xl bg-white border border-slate-200/90 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-cyan-600" />
                      Screenshot / Photo (Optional — shown in {isBiDashboard ? 'Report Pages' : 'Screen Tour'})
                    </span>
                    {feat.shot?.src && (
                      <button
                        type="button"
                        onClick={() => updateFeature(idx, { shot: undefined })}
                        className="text-[11px] text-red-500 hover:underline cursor-pointer"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={feat.shot?.src || ''}
                      onChange={(e) =>
                        updateFeature(idx, {
                          shot: e.target.value
                            ? {
                                src: e.target.value,
                                alt: feat.shot?.alt || feat.title || projectTitle,
                                note: feat.shot?.note || feat.title || '',
                                sample: feat.shot?.sample,
                                film: feat.shot?.film,
                              }
                            : undefined,
                        })
                      }
                      placeholder="Paste image URL or upload..."
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono"
                    />
                    <label className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-slate-300 hover:border-blue-500 text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer shrink-0">
                      {uploadingField === `feat-shot-${idx}` ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingField === `feat-shot-${idx}`}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          void handleUploadMedia(file, 'images', `feat-shot-${idx}`, (url) => {
                            updateFeature(idx, {
                              shot: {
                                src: url,
                                alt: feat.shot?.alt || feat.title || projectTitle,
                                note: feat.shot?.note || feat.title || '',
                                sample: feat.shot?.sample,
                                film: feat.shot?.film,
                              },
                            });
                          });
                        }}
                      />
                    </label>
                  </div>

                  {feat.shot?.src && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center pt-1">
                      <input
                        type="text"
                        value={feat.shot.note || ''}
                        onChange={(e) =>
                          updateFeature(idx, {
                            shot: { ...feat.shot!, note: e.target.value },
                          })
                        }
                        placeholder="Caption under screenshot"
                        className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                      />
                      <input
                        type="text"
                        value={feat.shot.alt || ''}
                        onChange={(e) =>
                          updateFeature(idx, {
                            shot: { ...feat.shot!, alt: e.target.value },
                          })
                        }
                        placeholder="Alt text"
                        className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                      />
                      <div className="flex items-center gap-4 text-[11px] text-slate-600">
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(feat.shot.sample)}
                            onChange={(e) =>
                              updateFeature(idx, {
                                shot: { ...feat.shot!, sample: e.target.checked },
                              })
                            }
                          />
                          <span>Sample figures</span>
                        </label>
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(feat.shot.film)}
                            onChange={(e) =>
                              updateFeature(idx, {
                                shot: { ...feat.shot!, film: e.target.checked },
                              })
                            }
                          />
                          <span>Film still</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SUB-TAB 3: HOW IT WORKS (WALKTHROUGH VIDEO & STEPS) ── */}
      {activeSubTab === 'steps' && (
        <div className="space-y-4">
          {!isBiDashboard && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Video className="w-4 h-4 text-blue-600" />
                "How It Works" Walkthrough Video URL (Optional)
              </label>
              <p className="text-[11px] text-slate-500">
                When set, this video plays in the "How it works" section instead of the Screen Tour image carousel.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={data.demoVideoUrl || ''}
                  onChange={(e) => onChange({ ...data, demoVideoUrl: e.target.value })}
                  placeholder="YouTube URL or direct .mp4 URL..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-mono"
                />
                <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-dashed border-slate-300 hover:border-blue-500 text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer shrink-0">
                  {uploadingField === 'demo-video' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                      <span>Uploading...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload MP4</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    className="hidden"
                    disabled={uploadingField === 'demo-video'}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      void handleUploadMedia(file, 'videos', 'demo-video', (url) => {
                        onChange({ ...data, demoVideoUrl: url });
                      });
                    }}
                  />
                </label>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              {isBiDashboard ? 'How We Build Yours (4 Steps)' : 'How It Works (4 Steps)'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    steps: isBiDashboard ? [...DASHBOARD_STEPS] : [...APPLICATION_STEPS],
                  })
                }
                className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Use Standard 4 Steps
              </button>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    steps: [...steps, { title: '', text: '' }],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Step</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {steps.map((step, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-1">
                  {idx + 1}
                </span>
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const next = [...steps];
                      next[idx] = { ...next[idx], title: e.target.value };
                      onChange({ ...data, steps: next });
                    }}
                    placeholder="Step title (e.g. Connect)"
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={step.text}
                    onChange={(e) => {
                      const next = [...steps];
                      next[idx] = { ...next[idx], text: e.target.value };
                      onChange({ ...data, steps: next });
                    }}
                    placeholder="Short step description..."
                    className="sm:col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      steps: steps.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  title="Remove Step"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SUB-TAB 4: WHO IT HELPS (DAILY & SAVINGS) ── */}
      {activeSubTab === 'helps' && (
        <div className="space-y-6">
          {/* On a normal working day */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                On a Normal Working Day ({daily.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    daily: [...daily, { who: '', text: '' }],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Role</span>
              </button>
            </div>

            {daily.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={item.who}
                    onChange={(e) => {
                      const next = [...daily];
                      next[idx] = { ...next[idx], who: e.target.value };
                      onChange({ ...data, daily: next });
                    }}
                    placeholder="Role (e.g. A director)"
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => {
                      const next = [...daily];
                      next[idx] = { ...next[idx], text: e.target.value };
                      onChange({ ...data, daily: next });
                    }}
                    placeholder="How it helps them..."
                    className="sm:col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      daily: daily.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  title="Remove Role"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Where it saves time and money */}
          <div className="space-y-3 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Where It Saves Time and Money ({savings.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    savings: [...savings, { title: '', text: '' }],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Saving</span>
              </button>
            </div>

            {savings.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const next = [...savings];
                      next[idx] = { ...next[idx], title: e.target.value };
                      onChange({ ...data, savings: next });
                    }}
                    placeholder="Title (e.g. Faster decisions)"
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => {
                      const next = [...savings];
                      next[idx] = { ...next[idx], text: e.target.value };
                      onChange({ ...data, savings: next });
                    }}
                    placeholder="Short explanation..."
                    className="sm:col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      savings: savings.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  title="Remove Saving"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
