import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { copy } from "@/lib/i18n/uz";

const previewItems = [
  { title: copy.phaseOne.items.rent, detail: copy.phaseOne.items.today, amount: "− 1 500 000", kind: "expense" },
  { title: copy.phaseOne.items.salary, detail: copy.phaseOne.items.monthStart, amount: "+ 5 000 000", kind: "income" },
  { title: copy.phaseOne.items.coffee, detail: copy.phaseOne.items.yesterday, amount: "− 20 000", kind: "expense" },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      <section className="grid flex-1 items-center gap-12 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-3.5 text-primary" />
            {copy.phaseOne.eyebrow}
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
            {copy.phaseOne.headline}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            {copy.phaseOne.description}
          </p>
        </div>

        <section
          aria-label={copy.phaseOne.previewLabel}
          className="rounded-2xl border bg-card p-5 sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">{copy.phaseOne.previewBalance}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                2 340 000 <span className="text-base font-medium text-muted-foreground">so‘m</span>
              </p>
            </div>
            <LogoMark className="size-10 shrink-0" />
          </div>
          <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
            <div className="h-full w-[53%] rounded-full bg-primary" />
          </div>
          <div className="mt-7 flex items-center justify-between">
            <h2 className="text-sm font-semibold">{copy.phaseOne.recent}</h2>
            <span className="text-xs text-muted-foreground">{copy.phaseOne.month}</span>
          </div>
          <ul className="mt-3 divide-y">
            {previewItems.map((item) => {
              const isIncome = item.kind === "income";
              const Icon = isIncome ? ArrowDownRight : ArrowUpRight;

              return (
                <li key={item.title} className="flex items-center gap-3 py-3.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{item.title}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{item.detail}</span>
                  </span>
                  <span className={`shrink-0 text-sm font-semibold tabular-nums ${isIncome ? "text-income" : "text-foreground"}`}>
                    {item.amount}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </section>

      <div className="grid gap-3 border-t pt-6 sm:grid-cols-3">
        {[copy.phaseOne.footerOne, copy.phaseOne.footerTwo, copy.phaseOne.footerThree].map((item, index) => (
          <p key={item} className="text-sm text-muted-foreground">
            <span className="mr-2 font-semibold text-primary">0{index + 1}</span>
            {item}
          </p>
        ))}
      </div>
    </main>
  );
}
