import { Info } from 'lucide-react';

/**
 * Persistent notice that the public build runs on bundled sample data.
 *
 * Node status, sync times, the event feed, Aurora chat replies, and the example
 * forecast are illustrative fixtures, not live telemetry or model output.
 */
export function SampleDataBanner() {
  return (
    <div
      role="note"
      aria-label="Sample data notice"
      data-testid="sample-data-banner"
      className="flex shrink-0 items-center gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs text-amber-200"
    >
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        Demonstration build: node status, events, chat replies and forecasts are sample data, not live Aurora
        telemetry or model output.
      </span>
    </div>
  );
}
