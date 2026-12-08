import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MiniShell } from "@/components/mini-shell";
import { CHECKLIST } from "@/lib/checklist";
import { useCaseStore } from "@/lib/case-store";
import { verdict } from "@/lib/score";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const navigate = useNavigate();
  const hydrated = useCaseStore((state) => state.hydrated);
  const cases = useCaseStore((state) => state.cases);
  const activeId = useCaseStore((state) => state.activeId);
  const startCase = useCaseStore((state) => state.startCase);
  const setActive = useCaseStore((state) => state.setActive);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const active = cases.find((file) => file.id === activeId) ?? cases[0];

  function openCase(id: string) {
    setActive(id);
    void navigate({ to: "/score" });
  }

  return (
    <MiniShell title="工作台" brand>
      <div className="space-y-4 px-4 py-5">
        <section className="rounded-2xl border border-line bg-surface p-4">
          <p className="text-sm text-muted">新建一单</p>
          <h2 className="mt-1 font-serif text-xl">开始住宅尽调</h2>
          <label className="mt-4 block text-sm text-ink" htmlFor="case-name">
            项目名称
          </label>
          <input
            id="case-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="例如：天河某花园 3 栋"
            className="mt-2 h-12 w-full rounded-xl border border-line bg-chip px-3 text-base outline-none focus:border-seal"
          />
          <label className="mt-3 block text-sm text-ink" htmlFor="case-address">
            抵押物坐落
          </label>
          <input
            id="case-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="选填，方便回头对单"
            className="mt-2 h-12 w-full rounded-xl border border-line bg-chip px-3 text-base outline-none focus:border-seal"
          />
          <button
            type="button"
            className="mt-4 h-12 w-full rounded-xl bg-seal text-base font-medium text-seal-fg"
            onClick={() => {
              startCase(name, address);
              setName("");
              setAddress("");
              void navigate({ to: "/score" });
            }}
          >
            开始评分
          </button>
        </section>

        {hydrated && active ? (
          <section className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-muted">继续上次</p>
                <h2 className="mt-1 font-serif text-lg">{active.name}</h2>
                {active.address ? <p className="mt-1 text-sm text-muted">{active.address}</p> : null}
              </div>
              <p className="font-serif text-2xl text-seal">{verdict(active.answers).score}</p>
            </div>
            <p className="mt-3 text-sm text-muted">
              已核 {verdict(active.answers).answered}/{CHECKLIST.length}
              {verdict(active.answers).fatalOpen > 0
                ? ` · 致命项还差 ${verdict(active.answers).fatalOpen}`
                : " · 致命项已齐"}
            </p>
            <button
              type="button"
              className="mt-4 h-11 w-full rounded-xl border border-nav bg-nav text-sm text-nav-fg"
              onClick={() => openCase(active.id)}
            >
              继续评分
            </button>
          </section>
        ) : null}

        <section>
          <h2 className="px-1 font-serif text-lg">最近项目</h2>
          {!hydrated ? (
            <p className="mt-3 rounded-2xl border border-line bg-surface px-4 py-6 text-sm text-muted">正在读取本机记录…</p>
          ) : cases.length === 0 ? (
            <p className="mt-3 rounded-2xl border border-dashed border-line bg-surface px-4 py-6 text-sm text-muted">
              还没有项目。填好名称后点「开始评分」，记录只留在这台设备上。
            </p>
          ) : (
            <ul className="mt-3 overflow-hidden rounded-2xl border border-line bg-surface">
              {cases.map((file) => {
                const result = verdict(file.answers);
                return (
                  <li key={file.id} className="border-b border-line last:border-b-0">
                    <button
                      type="button"
                      className="flex w-full items-center gap-3 px-4 py-3 text-left"
                      onClick={() => openCase(file.id)}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{file.name}</span>
                        <span className="mt-1 block text-sm text-muted">
                          {new Date(file.updatedAt).toLocaleDateString("zh-CN")} · {result.level}
                        </span>
                      </span>
                      <span className="font-serif text-xl text-seal">{result.score}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </MiniShell>
  );
}
