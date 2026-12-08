import { CHECKLIST, type CheckItem, type Star } from "@/lib/checklist";

export type Answer = "clear" | "risk" | "pending" | "na";

const WEIGHT: Record<Star, { risk: number; pending: number }> = {
  fatal: { risk: 30, pending: 15 },
  major: { risk: 15, pending: 8 },
};

export type Verdict = {
  score: number;
  answered: number;
  total: number;
  fatalOpen: number;
  fatalRisk: number;
  majorRisk: number;
  pending: number;
  complete: boolean;
  level: "未完成" | "低风险" | "中风险" | "高风险" | "极高风险";
  advice: string;
};

export function scoreOf(item: CheckItem, answer: Answer | undefined) {
  if (answer === "risk") return WEIGHT[item.star].risk;
  if (answer === "pending") return WEIGHT[item.star].pending;
  return 0;
}

export function verdict(answers: Record<string, Answer | undefined>): Verdict {
  let score = 0;
  let answered = 0;
  let fatalOpen = 0;
  let fatalRisk = 0;
  let majorRisk = 0;
  let pending = 0;

  for (const item of CHECKLIST) {
    const answer = answers[item.id];
    if (answer) answered += 1;
    else if (item.star === "fatal") fatalOpen += 1;
    if (answer === "pending") pending += 1;
    if (answer === "risk" && item.star === "fatal") fatalRisk += 1;
    if (answer === "risk" && item.star === "major") majorRisk += 1;
    score += scoreOf(item, answer);
  }

  const complete = fatalOpen === 0;
  if (!complete) {
    return {
      score,
      answered,
      total: CHECKLIST.length,
      fatalOpen,
      fatalRisk,
      majorRisk,
      pending,
      complete,
      level: "未完成",
      advice: `还有 ${fatalOpen} 项致命检查没核完。先补齐再定调，避免把漏项当成低风险。`,
    };
  }

  let level: Verdict["level"] = "低风险";
  let advice = "致命项已核完，目前没有压倒性硬伤。仍建议留存证据后再报价。";
  if (score >= 80) {
    level = "极高风险";
    advice = "建议放弃，或按极深折扣重谈。先做专项调查，再决定是否继续。";
  } else if (score >= 60) {
    level = "高风险";
    advice = "可以谈，但必须深度折价，并把有风险的致命项写进投决说明。";
  } else if (score >= 40) {
    level = "中风险";
    advice = "可以推进。待核实项和重大项要在报价里留出缓冲。";
  }

  return {
    score,
    answered,
    total: CHECKLIST.length,
    fatalOpen,
    fatalRisk,
    majorRisk,
    pending,
    complete,
    level,
    advice,
  };
}

export function reportText(input: {
  name: string;
  address: string;
  answers: Record<string, Answer | undefined>;
}) {
  const result = verdict(input.answers);
  const lines = [
    `押鉴 · 住宅抵押尽调`,
    `项目：${input.name}`,
    input.address ? `坐落：${input.address}` : "",
    `风险分：${result.score}`,
    `结论：${result.level}`,
    `建议：${result.advice}`,
    "",
    "明细：",
    ...CHECKLIST.map((item) => {
      const answer = input.answers[item.id];
      const label =
        answer === "clear"
          ? "无风险"
          : answer === "risk"
            ? "有风险"
            : answer === "pending"
              ? "待核实"
              : answer === "na"
                ? "不适用"
                : "未核";
      const mark = item.star === "fatal" ? "致命" : "重大";
      return `- [${mark}] ${item.title}：${label}`;
    }),
    "",
    "要点整理自公开实务文章，供现场参考，不构成法律意见。",
  ];
  return lines.filter((line) => line !== "").join("\n");
}
