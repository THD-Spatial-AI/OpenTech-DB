/**
 * components/LargerScreenNotice.tsx
 * ──────────────────────────────────
 * Thin banner shown below `md` above the node editors (visual builder,
 * Process Studio). The editor still renders underneath.
 */

export default function LargerScreenNotice() {
  return (
    <div className="md:hidden flex-shrink-0 flex items-center gap-2 px-4 py-2 text-xs
                    bg-surface-container text-on-surface-variant border-b border-outline-variant/15">
      <span className="material-symbols-outlined text-[16px]">devices</span>
      This editor works best on a tablet or desktop.
    </div>
  );
}
