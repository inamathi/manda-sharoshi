export type NavItem = { label: string; href: string; children?: NavItem[] };

// 業務案内の6ページ。メニュー・一覧・各ページで共用する
export const guideItems: NavItem[] = [
  { label: "社会保険事務", href: "/guide/social-insurance" },
  { label: "労働保険事務", href: "/guide/labor-insurance" },
  { label: "給与計算業務", href: "/guide/payroll" },
  { label: "就業規則作成", href: "/guide/work-rules" },
  { label: "労務相談／年金相談", href: "/guide/consultation" },
  { label: "助成金の申請", href: "/guide/subsidy" },
];

export const navItems: NavItem[] = [
  { label: "TOP", href: "/" },
  { label: "社会保険労務士とは？", href: "/about" },
  { label: "業務案内", href: "/guide", children: guideItems },
  { label: "報酬表", href: "/reward" },
  { label: "事務所概要", href: "/profile" },
  { label: "TOPICS", href: "/topics" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "リンク", href: "/links" },
];
