import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MiniShell } from "@/components/mini-shell";
import { CHECKLIST, SECTIONS } from "@/lib/checklist";
import { useActiveCase, useCaseStore } from "@/lib/case-store";
import { cn } from "@/lib/cn";
import { verdict, type Answer } from "@/lib/score";

export const Route = createFileRoute("/score")({ component: ScorePage });

const FILTERS = [
  { id: "all", label: "全部" },
  { id: "open", label: "未核" },
  { id: "risk", label: "风险" },
] as const;

const CHOICES: { id: Answer; label: string }[] = [
  { id: "clear", label: "无风险" },
  { id: "risk", label: "有风险" },
  { id: "pending", label: "待核实" },
  { id: "na", label: "不适用" },
];

function ScorePage() {
  const navigate = useNavigate();
  const hydrated = useCaseStore((state) => state.hydrated);
  const file = useActiveCase();
  const setAnswer = useCaseStore((state) => state.setAnswer);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const result = verdict(file?.answers ?? {});
  const visible = useMemo(() => {
    return CHECKLIST.filter((item) => {
      const answer = file?.answers[item.id];
      if (filter === "open") return !answer;
      if (filter === "risk") return answer === "risk" || answer === "pending";
      return true;
    });
  }, [file, filter]);

  return (
    <MiniShell title="尽调评分" backTo="/">
      {!hydrated ? (
        <p className="px-4 py-8 text-sm text-muted">正在读取本机记录…</p>
      ) : !file ? (
        <div className="px-4 py-8">
          <h2 className="font-serif text-xl">还没有进行中的项目</h2>
          <p className="mt-2 text-sm leading-6 text-muted">先在工作台建一单，再逐项打勾。</p>
          <button
            type="button"
            className="mt-5 h-12 rounded-xl bg-seal px-5 text-seal-fg"
            onClick={() => void navigate({ to: "/" })}
          >
            去工作台新建
          </button>
        </div>
      ) : (
        <>
          <div className="sticky top-0 z-10 border-b border-line bg-bg px-4 py-3">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{file.name}</p>
                <p className="mt-1 text-sm text-muted">
                  已核 {result.answered}/{result.total}
                  {file.address ? ` · ${file.address}` : ""}
                </p>
              </div>
              <p className="font-serif text-2xl leading-none text-seal">{result.score}</p>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full bg-seal"
                style={{ width: `${Math.round((result.answered / result.total) * 100)}%` }}
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "h-10 rounded-full text-sm",
                    filter === item.id ? "bg-nav text-nav-fg" : "bg-surface text-muted",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-5 px-4 py-4">
            {SECTIONS.map((section) => {
              const items = visible.filter((item) => item.section === section.id);
              if (items.length === 0) return null;
              return (
                <section key={section.id}>
                  <h2 className="font-serif text-lg">{section.title}</h2>
                  <div className="mt-2 space-y-3">
                    {items.map((item) => {
                      const selected = file.answers[item.id];
                      return (
                        <article key={item.id} className="rounded-2xl border border-line bg-surface p-4">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-medium leading-6">{item.title}</h3>
                            <span
                              className={cn(
                                "shrink-0 rounded-md px-2 py-1 text-xs",
                                item.star === "fatal" ? "bg-seal text-seal-fg" : "bg-chip text-brass",
                              )}
                            >
                              {item.star === "fatal" ? "致命" : "重大"}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-6 text-muted">{item.hint}</p>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            {CHOICES.map((choice) => {
                              const on = selected === choice.id;
                              return (
                                <button
                                  key={choice.id}
                                  type="button"
                                  aria-pressed={on}
                                  onClick={() => setAnswer(item.id, choice.id)}
                                  className={cn(
                                    "h-11 rounded-xl border text-sm",
                                    on && choice.id === "clear" && "border-ok bg-ok text-ok-fg",
                                    on && choice.id === "risk" && "border-seal bg-seal text-seal-fg",
                                    on && choice.id === "pending" && "border-warn bg-warn text-warn-fg",
                                    on && choice.id === "na" && "border-nav bg-nav text-nav-fg",
                                    !on && "border-line bg-chip text-ink",
                                  )}
                                >
                                  {choice.label}
                                </button>
                              );
                            })}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
            {visible.length === 0 ? <p className="text-sm text-muted">这一栏现在是空的。</p> : null}
          </div>
        </>
      )}
      {file ? (
        <div className="border-t border-line bg-surface px-4 py-3">
          <button
            type="button"
            className="h-12 w-full rounded-xl bg-seal text-base font-medium text-seal-fg"
            onClick={() => void navigate({ to: "/result" })}
          >
            查看结论 · {result.level}
          </button>
        </div>
      ) : null}
    </MiniShell>
  );
}
