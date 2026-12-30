export type Inquiry = { name: string; email: string; tel: string; message: string };

/**
 * お問い合わせをメールで送る。
 * TODO: 送信サービスが決まったら実装する。それまでは必ず false を返し、
 * 送れていないのに「送信しました」と表示されるのを防ぐ。
 */
export async function sendInquiry(_inquiry: Inquiry): Promise<boolean> {
  return false;
}
