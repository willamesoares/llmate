import { Alert, Check } from "@/components/icons"
import { label } from "@/lib/api"
import { cn } from "@/lib/utils"
import { DATA_USE, MODELS, type DataUse } from "../../shared/catalog.mjs"

const total = Object.values(MODELS).reduce((n, list) => n + list.length, 0)

function DataBadge({ use }: { use: DataUse }) {
  const ok = use.reuse === "no"
  const Icon = ok ? Check : Alert
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[12px] font-medium",
        ok ? "border-line text-muted" : "border-warn bg-warn text-surface",
      )}
    >
      <Icon width={13} height={13} />
      {use.label}
    </span>
  )
}

// Everything LLMate supports, shown before login. It is the same for every
// deployment, so it says nothing about which API keys this one has.
export function Providers() {
  return (
    <section aria-labelledby="providers-title" className="w-full max-w-[620px]">
      <h2 id="providers-title" className="text-center font-display text-[20px] leading-tight">
        {total} models from {Object.keys(MODELS).length} providers, out of the box
      </h2>
      <p className="mx-auto mt-1.5 max-w-[500px] text-center text-[14px] leading-normal text-muted">
        Your token keeps other people out, but the provider you pick still receives your whole chat. Which ones are on depends on who set up this site.
      </p>
      <ul className="mt-5 grid gap-3">
        {Object.entries(MODELS).map(([provider, models]) => {
          const use = DATA_USE[provider]
          const flagged = use.reuse !== "no"
          const exceptions = Object.entries(use.models || {})
          return (
            <li
              key={provider}
              className={cn("rounded-2xl border bg-surface p-4 sm:px-5", flagged ? "border-warn/50" : "border-line")}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold leading-tight">{label(provider)}</h3>
                <DataBadge use={use} />
              </div>
              <p className={cn("mt-1.5 text-[14px] leading-normal", flagged ? "text-ink" : "text-muted")}>
                {use.summary}{" "}
                <a href={use.source} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline underline-offset-3 hover:text-ink">
                  {label(provider)}'s terms
                </a>
              </p>
              {exceptions.map(([id, m]) => (
                <p key={id} className="mt-1.5 text-[14px] leading-normal text-warn">{m.summary}</p>
              ))}
              <ul aria-label={label(provider) + " models"} className="mt-3 flex flex-wrap gap-1.5">
                {models.map((m) => {
                  const own = use.models?.[m.id]
                  return (
                    <li
                      key={m.id}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[13px]",
                        flagged || own ? "border-warn/40 bg-warn/10" : "border-line bg-paper",
                      )}
                    >
                      {own && <Alert width={13} height={13} className="text-warn" />}
                      {m.label}
                      {own && <span className="text-warn">· {own.label.toLowerCase()}</span>}
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
