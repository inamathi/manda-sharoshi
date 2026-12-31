import type { IconName } from "@/components/GuideIcon.astro";

export type NavItem = { label: string; href: string; children?: NavItem[] };
export type GuideItem = NavItem & { icon: IconName; text: string };

// 業務案内の6ページ。メニュー・一覧・各ページで共用する
export const guideItems: GuideItem[] = [
  { label: "社会保険の事務", href: "/guide/social-insurance", icon: "social",
    text: "年金事務所への届け出や各種給付についてのサポートを行います。" },
  { label: "労働保険の事務", href: "/guide/labor-insurance", icon: "labor",
    text: "労働保険に関する書類などの作成や届け出を代行いたします。" },
  { label: "給与計算の業務", href: "/guide/payroll", icon: "payroll",
    text: "毎月発生する給与計算などの面倒な業務を代行いたします。" },
  { label: "就業規則の作成", href: "/guide/work-rules", icon: "rules",
    text: "就業規則の新規作成や変更、現状の就業規則の診断などを行います。" },
  { label: "労務相談／年金相談", href: "/guide/consultation", icon: "consult",
    text: "会社内の労務トラブル、年金問題など様々な問題に対応いたします。" },
  { label: "助成金の申請", href: "/guide/subsidy", icon: "subsidy",
    text: "各種助成金の申請の代行を行います。" },
];

export const navItems: NavItem[] = [
  { label: "TOP", href: "/" }, // ヘッダーでは家のアイコンで表示する
  { label: "TOPICS", href: "/topics" },
  { label: "社会保険労務士とは？", href: "/about" },
  { label: "業務案内", href: "/guide", children: guideItems },
  { label: "報酬表", href: "/reward" },
  { label: "事務所概要", href: "/profile" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "リンク", href: "/links" },
];
