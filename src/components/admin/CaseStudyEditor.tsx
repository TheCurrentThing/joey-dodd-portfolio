import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash, UploadSimple } from "@phosphor-icons/react";
import FormField from "./FormField";
import { uploadImage } from "../../lib/storage";
import type { CaseStudy, CaseStudyScreen } from "../../types/project";

const inputClass =
  "w-full rounded border border-neutral-600 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none";
const DEVICES: CaseStudyScreen["device"][] = ["desktop", "phone", "tablet", "print", "render"];

function move<T>(list: T[], index: number, delta: number) {
  const next = [...list];
  const target = index + delta;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function RowButtons({
  onUp,
  onDown,
  onRemove,
}: {
  onUp: () => void;
  onDown: () => void;
  onRemove: () => void;
}) {
  const cls = "rounded p-1.5 text-neutral-400 transition-colors hover:bg-neutral-700 hover:text-white";
  return (
    <div className="flex gap-1">
      <button type="button" onClick={onUp} className={cls} aria-label="Move up">
        <ArrowUp size={14} />
      </button>
      <button type="button" onClick={onDown} className={cls} aria-label="Move down">
        <ArrowDown size={14} />
      </button>
      <button type="button" onClick={onRemove} className={`${cls} hover:text-red-400`} aria-label="Remove">
        <Trash size={14} />
      </button>
    </div>
  );
}

/**
 * Edits projects.case_study. Screens are listed in page order; the first one is the hero.
 */
export default function CaseStudyEditor({
  value,
  onChange,
  onError,
}: {
  value: CaseStudy;
  onChange: (value: CaseStudy) => void;
  onError: (message: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const set = <K extends keyof CaseStudy>(key: K, next: CaseStudy[K]) =>
    onChange({ ...value, [key]: next });

  const uploadScreens = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    const added: CaseStudyScreen[] = [];
    for (const file of Array.from(files)) {
      const result = await uploadImage(file, "case-studies");
      if (!result.success) {
        onError(`Upload failed: ${result.error}`);
        break;
      }
      added.push({ image_url: result.url, caption: "", device: "desktop" });
    }
    set("screens", [...value.screens, ...added]);
    setUploading(false);
  };

  return (
    <div className="flex flex-col gap-5 rounded-lg border border-amber-500/30 bg-neutral-950/60 p-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormField label="Role">
          <input className={inputClass} value={value.role} onChange={(e) => set("role", e.target.value)} placeholder="Product designer & front-end" />
        </FormField>
        <FormField label="Timeline">
          <input className={inputClass} value={value.timeline} onChange={(e) => set("timeline", e.target.value)} placeholder="Oct–Nov 2026" />
        </FormField>
        <FormField label="Platform">
          <input className={inputClass} value={value.platform} onChange={(e) => set("platform", e.target.value)} placeholder="Mobile web (PWA)" />
        </FormField>
        <FormField label="Tools" helperText="Comma separated">
          <input
            className={inputClass}
            value={value.tools.join(", ")}
            onChange={(e) =>
              set(
                "tools",
                e.target.value.split(",").map((tool) => tool.trimStart())
              )
            }
            onBlur={() => set("tools", value.tools.map((tool) => tool.trim()).filter(Boolean))}
            placeholder="Figma, React, Supabase"
          />
        </FormField>
      </div>

      <FormField label="Live URL">
        <input className={inputClass} value={value.live_url} onChange={(e) => set("live_url", e.target.value)} placeholder="https://..." />
      </FormField>

      <FormField label="Summary" helperText="One or two sentences under the title.">
        <textarea className={`${inputClass} resize-y`} rows={2} value={value.summary} onChange={(e) => set("summary", e.target.value)} />
      </FormField>

      <FormField label="The problem" helperText="Blank line = new paragraph.">
        <textarea className={`${inputClass} resize-y`} rows={4} value={value.problem} onChange={(e) => set("problem", e.target.value)} />
      </FormField>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-300">Process steps</span>
          <button
            type="button"
            onClick={() => set("process", [...value.process, { heading: "", body: "" }])}
            className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-amber-400 hover:text-amber-300"
          >
            <Plus size={14} /> Add step
          </button>
        </div>
        {value.process.map((step, index) => (
          <div key={index} className="flex flex-col gap-2 rounded border border-neutral-700 p-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-neutral-500">{String(index + 1).padStart(2, "0")}</span>
              <input
                className={inputClass}
                value={step.heading}
                placeholder="Step heading"
                onChange={(e) =>
                  set("process", value.process.map((s, i) => (i === index ? { ...s, heading: e.target.value } : s)))
                }
              />
              <RowButtons
                onUp={() => set("process", move(value.process, index, -1))}
                onDown={() => set("process", move(value.process, index, 1))}
                onRemove={() => set("process", value.process.filter((_, i) => i !== index))}
              />
            </div>
            <textarea
              className={`${inputClass} resize-y`}
              rows={3}
              value={step.body}
              placeholder="What you did and why"
              onChange={(e) =>
                set("process", value.process.map((s, i) => (i === index ? { ...s, body: e.target.value } : s)))
              }
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-300">
            Screens <span className="normal-case tracking-normal text-neutral-500">(first = hero)</span>
          </span>
          <label className="inline-flex cursor-pointer items-center gap-1 text-xs uppercase tracking-widest text-amber-400 hover:text-amber-300">
            <UploadSimple size={14} /> {uploading ? "Uploading..." : "Upload screens"}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                void uploadScreens(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>
        {value.screens.map((screen, index) => (
          <div key={`${screen.image_url}-${index}`} className="flex gap-3 rounded border border-neutral-700 p-3">
            <img src={screen.image_url} alt="" className="h-20 w-28 flex-none rounded bg-neutral-800 object-cover object-top" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-center gap-2">
                <select
                  className={`${inputClass} w-32`}
                  value={screen.device}
                  onChange={(e) =>
                    set(
                      "screens",
                      value.screens.map((s, i) =>
                        i === index ? { ...s, device: e.target.value as CaseStudyScreen["device"] } : s
                      )
                    )
                  }
                >
                  {DEVICES.map((device) => (
                    <option key={device} value={device}>
                      {device}
                    </option>
                  ))}
                </select>
                <input
                  className={inputClass}
                  value={screen.image_url}
                  placeholder="Image URL"
                  onChange={(e) =>
                    set("screens", value.screens.map((s, i) => (i === index ? { ...s, image_url: e.target.value } : s)))
                  }
                />
                <RowButtons
                  onUp={() => set("screens", move(value.screens, index, -1))}
                  onDown={() => set("screens", move(value.screens, index, 1))}
                  onRemove={() => set("screens", value.screens.filter((_, i) => i !== index))}
                />
              </div>
              <input
                className={inputClass}
                value={screen.caption}
                placeholder="Caption: what this screen shows and the decision behind it"
                onChange={(e) =>
                  set("screens", value.screens.map((s, i) => (i === index ? { ...s, caption: e.target.value } : s)))
                }
              />
            </div>
          </div>
        ))}
      </div>

      <FormField label="Outcome" helperText="Results, what shipped, what you learned.">
        <textarea className={`${inputClass} resize-y`} rows={4} value={value.outcome} onChange={(e) => set("outcome", e.target.value)} />
      </FormField>
    </div>
  );
}
