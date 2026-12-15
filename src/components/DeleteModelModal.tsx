import { TriangleAlert as AlertTriangle, Loader as Loader2, Trash2 } from 'lucide-react';
import { safeTrim } from '@/lib/strings';

interface DeleteModelModalProps {
  modelName: string;
  busy?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export default function DeleteModelModal({ modelName, busy = false, onConfirm, onClose }: DeleteModelModalProps) {
  const name = safeTrim(modelName) || 'this model';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={busy ? undefined : onClose} aria-hidden="true" />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0A0A0A] shadow-2xl">
        <div className="flex items-start gap-4 p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/15">
            <AlertTriangle size={20} className="text-red-400" />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-white">Delete {name}?</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#888888]">
              This permanently removes the model and all their synced records.
            </p>
            <p className="mt-2 text-xs text-[#666666]">
              Includes schedule shifts, payouts, statistics, vault items, notes, ideas, credentials, settings and onboarding data.
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-white/10 px-6 py-4">
          <button
            onClick={onClose}
            disabled={busy}
            className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-[#CCCCCC] transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
            Delete Model
          </button>
        </div>
      </div>
    </div>
  );
}
