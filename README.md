# 押鉴 · 住宅抵押尽调评分

不良资产同行现场用的小程序。墨蓝顶栏、宣纸底、朱红方印。底栏：工作台、评分、工具、我的。

## 源码

| 路径 | 作用 |
| --- | --- |
| `src/routes/index.tsx` | 工作台：新建项目、最近记录 |
| `src/routes/score.tsx` | 21 项评分 |
| `src/routes/result.tsx` | 结论、复制报告 |
| `src/routes/tools.tsx` | 工具箱 |
| `src/routes/me.tsx` | 计分规则与清空记录 |
| `src/lib/checklist.ts` | 检查项 |
| `src/lib/score.ts` | 计分与结论 |
| `src/lib/case-store.ts` | 本机项目记录 |
| `src/components/mini-shell.tsx` | 顶栏与底栏 |
| `src/styles.css` | 主题色与字体 |

`index.html` 是最早的单页原型，正式界面以 `src/` 为准。

记录只存在使用设备本地，不上传。要点整理自公开实务文章，供现场参考，不构成法律意见。
