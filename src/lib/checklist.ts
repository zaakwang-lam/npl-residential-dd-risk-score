export type Star = "fatal" | "major";

export type CheckItem = {
  id: string;
  section: string;
  star: Star;
  title: string;
  hint: string;
};

export const SECTIONS = [
  { id: "contract", title: "合同与登记" },
  { id: "title", title: "权属与优先权" },
  { id: "site", title: "现场与占用" },
  { id: "value", title: "价值与处置" },
] as const;

export const CHECKLIST: CheckItem[] = [
  {
    id: "renew",
    section: "contract",
    star: "fatal",
    title: "借新还旧与抵押人知情",
    hint: "前后用途是否一致，担保人有没有换，新抵押人是否明知借新还旧。",
  },
  {
    id: "max",
    section: "contract",
    star: "fatal",
    title: "最高额抵押",
    hint: "债权发生期间、发生额是否落在约定内；登记最高债权额与合同是否一致。",
  },
  {
    id: "reg",
    section: "contract",
    star: "fatal",
    title: "不动产抵押登记",
    hint: "有没有办登记。未登记时合同仍可能有效，但优先受偿要按责任范围重估。",
  },
  {
    id: "ban",
    section: "contract",
    star: "major",
    title: "禁止或限制转让",
    hint: "禁转约定有没有登记。只写在合同里，拦不住已经过户的买受人。",
  },
  {
    id: "scope",
    section: "contract",
    star: "major",
    title: "担保范围",
    hint: "本金、利息、违约金、实现债权的费用有没有写明。",
  },
  {
    id: "spouse",
    section: "title",
    star: "fatal",
    title: "婚姻状况与配偶同意",
    hint: "婚后住宅登记在一人名下、抵押时只有一方签字，是最常见的翻船点。",
  },
  {
    id: "coown",
    section: "title",
    star: "fatal",
    title: "共有人同意",
    hint: "全体共有人是否签章。夫妻共有、继承共有、合伙共有，签字逻辑不同。",
  },
  {
    id: "minor",
    section: "title",
    star: "fatal",
    title: "未成年人共有",
    hint: "证上有未成年人名字单独亮红灯。非为被监护人利益的处分，事后极易被否。",
  },
  {
    id: "limit",
    section: "title",
    star: "fatal",
    title: "主债权诉讼时效",
    hint: "时效是否届满，催收、对账、公告等中断证据在不在。时效断了，后面都白查。",
  },
  {
    id: "buyer",
    section: "title",
    star: "fatal",
    title: "商品房消费者优先权",
    hint: "开发商住宅要逐套核：签约时点、付款进度、居住用途、网签与占有。不能抽样。",
  },
  {
    id: "tax",
    section: "title",
    star: "fatal",
    title: "欠税发生时点",
    hint: "欠税发生在抵押设立之前的，执行程序里税收可能优先于抵押权。",
  },
  {
    id: "bk",
    section: "title",
    star: "fatal",
    title: "抵押人破产可能",
    hint: "停业、终本、欠薪、突击转移资产。房企项目还要看重整和保交楼对顺位的挤压。",
  },
  {
    id: "occupy",
    section: "site",
    star: "fatal",
    title: "占用人员与唯一住房",
    hint: "谁在住、有没有老人重病、精神障碍或暴力倾向。唯一住房叠加高风险人员，清场极难。",
  },
  {
    id: "lease",
    section: "site",
    star: "fatal",
    title: "租赁真实性与时点",
    hint: "签约、占有要和抵押登记比。租金流水、物业水电、关联方低价，用来穿透虚假租赁。",
  },
  {
    id: "habit",
    section: "site",
    star: "fatal",
    title: "居住权",
    hint: "有没有居住权登记。期限可以很长，直接堵住清场和拍卖。",
  },
  {
    id: "share",
    section: "site",
    star: "major",
    title: "群租与隔断",
    hint: "隔断分租面对多个租客，维稳和腾退难度要单独估价。",
  },
  {
    id: "cost",
    section: "value",
    star: "fatal",
    title: "处置成本与腾退",
    hint: "腾退费、周期资金成本、维稳预算必须进净回款。账面成交价不等于到手价。",
  },
  {
    id: "unsold",
    section: "value",
    star: "major",
    title: "流拍率与去化",
    hint: "同小区近一年法拍流拍率和成交周期。流拍过半，估值要重来。",
  },
  {
    id: "haunt",
    section: "value",
    star: "major",
    title: "凶宅与非正常死亡",
    hint: "派出所、物业、邻居、中介、舆情多头核对。查到的进折价，传闻要标注来源。",
  },
  {
    id: "school",
    section: "value",
    star: "major",
    title: "学位与户籍占用",
    hint: "对口学校、划片是否稳定、学位有没有被锁定。口头答复不作数。",
  },
  {
    id: "auction",
    section: "value",
    star: "major",
    title: "法拍隐性成本",
    hint: "是否必须全款、法院是否负责腾退、欠费和户口学位是否随房走。",
  },
];

export function sectionTitle(id: string) {
  return SECTIONS.find((section) => section.id === id)?.title ?? id;
}
