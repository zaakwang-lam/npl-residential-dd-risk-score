import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MiniShell } from "@/components/mini-shell";
import { CHECKLIST } from "@/lib/checklist";
import { useActiveCase, useCaseStore } from "@/lib/case-store";
import { cn } from "@/lib/cn";
import { reportText, verdict } from "@/lib/score";

export const Route = createFileRoute("/result")({ component: ResultPage });

const TONE: Record<string, string> = {
  未完成: "border-brass text-brass",
  低风险: "border-ok text-ok",
  中风险: "border-warn text-warn",
  高风险: "border-seal text-seal",
  极高风险: "border-seal text-seal",
};

function ResultPage() {
  const navigate = useNavigate();
  const file = useActiveCase();
  const removeCase = useCaseStore((state) => state.removeCase);
  const [note, setNote] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function copyReport() {
    if (!file) return;
    const text = reportText({ name: file.name, address: file.address, answers: file.answers });
    try {
      await navigator.clipboard.writeText(text);
      setNote("报告已复制，可粘贴到纪要或投决说明。");
    } catch {
      setNote("复制失败，请长按下方文本手动复制。");
    }
  }

  if (!file) {
    return (
      <MiniShell title="评分结论" backTo="/score">
        <div className="px-4 py-8">
          <h2 className="font-serif text-xl">没有可展示的项目</h2>
          <button
            type="button"
            className="mt-5 h-12 rounded-xl bg-seal px-5 text-seal-fg"
            onClick={() => void navigate({ to: "/" })}
          >
            回工作台
          </button>
        </div>
      </MiniShell>
    );
  }

  const result = verdict(file.answers);
  const risks = CHECKLIST.filter((item) => {
    const answer = file.answers[item.id];
    return answer === "risk" || answer === "pending" || (item.star === "fatal" && !answer);
  });

  return (
    <MiniShell title="评分结论" backTo="/score">
      <div className="space-y-4 px-4 py-5">
        <section className="rounded-2xl border border-line bg-surface px-4 py-6 text-center">
          <p className="text-sm text-muted">{file.name}</p>
          {file.address ? <p className="mt-1 text-sm text-muted">{file.address}</p> : null}
          <div
            className={cn(
              "mx-auto mt-5 flex size-36 flex-col items-center justify-center rounded-full border-4 bg-bg",
              TONE[result.level],
            )}
          >
            <span className="font-serif text-5xl leading-none">{result.score}</span>
            <span className="mt-1 text-xs">风险分</span>
          </div>
          <p className={cn("mt-4 font-serif text-2xl", TONE[result.level])}>{result.level}</p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink">{result.advice}</p>
        </section>

        <section className="grid grid-cols-3 gap-2">
          <Stat label="致命有风险" value={result.fatalRisk} />
          <Stat label="重大有风险" value={result.majorRisk} />
          <Stat label="待核实" value={result.pending} />
        </section>

        <section className="rounded-2xl border border-line bg-surface">
          <h2 className="border-b border-line px-4 py-3 font-serif text-lg">需要盯住的项</h2>
          {risks.length === 0 ? (
            <p className="px-4 py-4 text-sm text-muted">没有未核的致命项，也没有标成风险或待核实的条目。</p>
          ) : (
            <ul>
              {risks.map((item) => {
                const answer = file.answers[item.id];
                const label = !answer ? "未核" : answer === "risk" ? "有风险" : "待核实";
                return (
                  <li key={item.id} className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0">
                    <span className="text-sm">{item.title}</span>
                    <span className="shrink-0 text-sm text-seal">{label}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <button type="button" className="h-12 w-full rounded-xl bg-seal text-base font-medium text-seal-fg" onClick={() => void copyReport()}>
          复制检查报告
        </button>
        <button
          type="button"
          className="h-12 w-full rounded-xl border border-nav bg-nav text-base text-nav-fg"
          onClick={() => void navigate({ to: "/score" })}
        >
          返回修改
        </button>
        {note ? <p className="text-sm leading-6 text-muted">{note}</p> : null}
        {note.includes("失败") ? (
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-chip p-3 text-xs leading-5 text-ink">
            {reportText({ name: file.name, address: file.address, answers: file.answers })}
          </pre>
        ) : null}

        {confirmDelete ? (
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm">删除「{file.name}」？本机记录会一起清掉。</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className="h-11 rounded-xl bg-chip text-sm" onClick={() => setConfirmDelete(false)}>
                取消
              </button>
              <button
                type="button"
                className="h-11 rounded-xl bg-seal text-sm text-seal-fg"
                onClick={() => {
                  removeCase(file.id);
                  void navigate({ to: "/" });
                }}
              >
                确认删除
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="h-11 w-full text-sm text-muted" onClick={() => setConfirmDelete(true)}>
            删除本单
          </button>
        )}
        <p className="pb-2 text-center text-xs leading-5 text-muted">整理自公开实务要点，供现场参考，不构成法律意见。</p>
      </div>
    </MiniShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-2 py-3 text-center">
      <p className="font-serif text-2xl">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}
