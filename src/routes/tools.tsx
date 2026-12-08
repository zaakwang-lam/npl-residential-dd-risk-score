import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MiniShell } from "@/components/mini-shell";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/tools")({ component: ToolsPage });

const TOOLS = [
  {
    id: "score",
    name: "住宅尽调评分",
    detail: "致命项与重大项逐条打勾，给出风险分和现场结论。",
    live: true,
  },
  {
    id: "bk",
    name: "破产风险清单",
    detail: "征兆筛查、停息测算、优先权挤压、撤销权回溯。",
    live: false,
  },
  {
    id: "auction",
    name: "法拍成交流程",
    detail: "拍前扫障、拍中引流、流拍复盘，以及三轮之后的三张牌。",
    live: false,
  },
  {
    id: "eval",
    name: "评估异议",
    detail: "收件计五日、区分执行行为异议和技术异议。",
    live: false,
  },
  {
    id: "pack",
    name: "收包能力自查",
    detail: "尽调、估值、清场、资金和对手盘，看团队缺口在哪。",
    live: false,
  },
] as const;

function ToolsPage() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");

  return (
    <MiniShell title="工具箱">
      <div className="space-y-3 px-4 py-5">
        <p className="text-sm leading-6 text-muted">同一套现场工具。当前开放评分，其余清单按同一版式陆续接上。</p>
        {TOOLS.map((tool) => (
          <article key={tool.id} className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-lg">{tool.name}</h2>
              <span
                className={cn(
                  "rounded-full px-2 py-1 text-xs",
                  tool.live ? "bg-ok text-ok-fg" : "bg-chip text-brass",
                )}
              >
                {tool.live ? "已开放" : "筹备中"}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{tool.detail}</p>
            <button
              type="button"
              className={cn(
                "mt-3 h-11 w-full rounded-xl text-sm",
                tool.live ? "bg-seal text-seal-fg" : "border border-line bg-chip text-ink",
              )}
              onClick={() => {
                if (tool.live) {
                  void navigate({ to: "/" });
                  return;
                }
                setNotice(`${tool.name}还在整理条目，开放后会放在这个位置。`);
              }}
            >
              {tool.live ? "去工作台开一单" : "查看状态"}
            </button>
          </article>
        ))}
        {notice ? <p className="text-sm leading-6 text-muted">{notice}</p> : null}
      </div>
    </MiniShell>
  );
}
