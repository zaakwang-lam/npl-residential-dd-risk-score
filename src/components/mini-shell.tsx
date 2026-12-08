import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ClipboardCheck, House, Layers, CircleUser } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useCaseStore } from "@/lib/case-store";

const TABS = [
  { to: "/", label: "工作台", icon: House },
  { to: "/score", label: "评分", icon: ClipboardCheck },
  { to: "/tools", label: "工具", icon: Layers },
  { to: "/me", label: "我的", icon: CircleUser },
] as const;

export function MiniShell({
  title,
  backTo,
  brand = false,
  footer,
  children,
}: {
  title: string;
  backTo?: string;
  brand?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    void useCaseStore.persist.rehydrate();
  }, []);

  return (
    <div className="flex min-h-dvh justify-center bg-desk text-ink">
      <div className="flex h-dvh w-full max-w-md flex-col bg-bg">
        <header className="shrink-0 bg-nav text-nav-fg">
          {brand ? (
            <div className="px-5 pb-5 pt-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-seal font-serif text-xl text-seal-fg">
                  押
                </span>
                <div>
                  <p className="font-serif text-2xl leading-none">押鉴</p>
                  <p className="mt-1 text-sm text-nav-fg/80">住宅抵押尽调评分</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid h-14 grid-cols-[2.75rem_1fr_2.75rem] items-center px-2">
              {backTo ? (
                <Link
                  to={backTo}
                  aria-label="返回"
                  className="inline-flex size-11 items-center justify-center rounded-full text-nav-fg"
                >
                  <ChevronLeft className="size-6" />
                </Link>
              ) : (
                <span />
              )}
              <h1 className="text-center font-serif text-lg">{title}</h1>
              <span />
            </div>
          )}
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
        {footer ? <div className="shrink-0">{footer}</div> : null}
        <nav className="grid shrink-0 grid-cols-4 border-t border-line bg-surface">
          {TABS.map((tab) => {
            const active = pathname === tab.to;
            const Icon = tab.icon;
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs",
                  active ? "text-seal" : "text-muted",
                )}
              >
                <Icon className="size-5" strokeWidth={active ? 2.25 : 1.75} />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
