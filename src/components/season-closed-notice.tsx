import { IS_STORE_CLOSED, STORE_CLOSED_CONTACT, STORE_CLOSED_MESSAGE, STORE_CLOSED_UNTIL } from "@/lib/store-season";

/** Seasonal closure notice. Renders nothing once IS_STORE_CLOSED is false. */
export function SeasonClosedNotice({ compact = false }: { compact?: boolean }) {
  if (!IS_STORE_CLOSED) return null;
  return (
    <div
      role="status"
      data-testid="season-closed"
      className={
        compact
          ? "rounded-xl border border-gold/60 bg-note-bg px-4 py-3 text-sm text-note"
          : "border-b border-gold/50 bg-note-bg text-note"
      }
    >
      <div className={compact ? "" : "mx-auto max-w-6xl px-4 py-3 text-sm sm:text-base"}>
        <p className="font-semibold">Closed for the season until {STORE_CLOSED_UNTIL}</p>
        <p className="mt-1">
          {STORE_CLOSED_MESSAGE} Questions? Email{" "}
          <a className="font-semibold underline" href={`mailto:${STORE_CLOSED_CONTACT}`}>
            {STORE_CLOSED_CONTACT}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
