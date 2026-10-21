import { Play, ShieldCheck, Square } from "lucide-react";
import type { Language, Sample } from "../types";
import { SAMPLES } from "../data/samples";

interface SampleRowProps {
  language: Language;
  onReplay: (sample: Sample) => void;
  onStopReplay: () => void;
  isReplaying: boolean;
  trackingError: string | null;
  /** True when characters are recognised in the browser rather than on the server. */
  onDevice: boolean;
}

/** What actually leaves the browser, which depends on where recognition runs and the script. */
function privacyLine(onDevice: boolean, language: Language): string {
  if (!onDevice) return "Video never leaves your browser. Hand tracking runs on your device; each character's stroke image is sent to the server for recognition.";
  if (language === "bn") return "Video never leaves your browser. Hand tracking and recognition run on your device, and nothing you write is sent.";
  return "Video never leaves your browser. Hand tracking and recognition run on your device; only the recognised text is sent, for spelling correction.";
}

/** "Replay a sample" plus the privacy line — the first thing a visitor can click. */
export default function SampleRow({ language, onReplay, onStopReplay, isReplaying, trackingError, onDevice }: SampleRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
      <div className="flex items-center gap-1.5">
        <span className="mr-1 text-text-2">Replay a sample</span>
        {SAMPLES.filter((s) => s.language === language).map((s) => (
          <button
            key={s.id}
            disabled={isReplaying}
            onClick={() => onReplay(s)}
            title={s.description}
            lang={s.language}
            className={`inline-flex items-center gap-1.5 rounded-md border border-line bg-desk-1 px-2.5 py-1.5 ${s.language === "bn" ? "font-bengali" : "font-mono"} text-text-1 transition-ui hover:border-line-strong hover:text-text-0 disabled:cursor-not-allowed disabled:opacity-40`}
          >
            <Play className="h-3 w-3" /> {s.label}
          </button>
        ))}
        {isReplaying && (
          <button
            onClick={onStopReplay}
            className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-accent-soft px-2.5 py-1.5 text-accent-ink transition-ui hover:border-accent"
          >
            <Square className="h-3 w-3" /> Stop
          </button>
        )}
      </div>

      <p className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-text-2">
        <ShieldCheck className="h-3.5 w-3.5 text-ok/80" />
        {privacyLine(onDevice, language)}
      </p>

      {trackingError && (
        <p role="alert" className="basis-full text-[11px] text-warn">
          {trackingError}
        </p>
      )}
    </div>
  );
}
