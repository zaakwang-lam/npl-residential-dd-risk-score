import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MiniShell } from "@/components/mini-shell";
import { useCaseStore } from "@/lib/case-store";

export const Route = createFileRoute("/me")({ component: MePage });

const RULES = [
  { title: "怎么打分", body: "致命项有风险加 30，待核实加 15。重大项有风险加 15，待核实加 8。无风险和不适用不加分。再点一次可取消。" },
  { title: "什么叫定调", body: "致命项全部核完之前，结论一律是「未完成」。齐了之后：40 分以下低风险，40–59 中风险，60–79 高风险，80 及以上极高风险。" },
  { title: "记录放哪", body: "项目存在这台设备的本地，不上传。换手机或清缓存后会消失。" },
  { title: "不能当什么用", body: "条目来自公开实务文章的检查要点，用来防漏项。涉及效力、顺位和放弃项目的判断，仍要由承办律师按属地口径出意见。" },
];

function MePage() {
  const clearAll = useCaseStore((state) => state.clearAll);
  const count = useCaseStore((state) => state.cases.length);
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState("");

  return (
    <MiniShell title="我的">
      <div className="space-y-4 px-4 py-5">
        <section className="rounded-2xl bg-nav px-4 py-5 text-nav-fg">
          <p className="font-serif text-2xl">押鉴</p>
          <p className="mt-2 text-sm leading-6 text-nav-fg/80">给做住宅抵押包的人用的现场评分卡。先核致命项，再谈价格。</p>
        </section>
        {RULES.map((rule) => (
          <section key={rule.title} className="rounded-2xl border border-line bg-surface p-4">
            <h2 className="font-serif text-lg">{rule.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{rule.body}</p>
          </section>
        ))}
        <section className="rounded-2xl border border-line bg-surface p-4">
          <h2 className="font-serif text-lg">本机项目</h2>
          <p className="mt-2 text-sm text-muted">当前 {count} 单。</p>
          {confirm ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className="h-11 rounded-xl bg-chip text-sm" onClick={() => setConfirm(false)}>
                取消
              </button>
              <button
                type="button"
                className="h-11 rounded-xl bg-seal text-sm text-seal-fg"
                onClick={() => {
                  clearAll();
                  setConfirm(false);
                  setDone("本地记录已清空。");
                }}
              >
                全部清空
              </button>
            </div>
          ) : (
            <button type="button" className="mt-3 h-11 w-full rounded-xl border border-line text-sm" onClick={() => setConfirm(true)}>
              清空本地记录
            </button>
          )}
          {done ? <p className="mt-3 text-sm text-muted">{done}</p> : null}
        </section>
      </div>
    </MiniShell>
  );
}
