type StoredFile = { url?: string; src?: string; filename?: string; meta?: Record<string, unknown> };

/** 登録画面でアップロードしたファイルのURLを返す */
export function fileUrl(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  const file = value as StoredFile;
  if (typeof file.meta?.storageKey === "string") return `/_emdash/api/media/file/${file.meta.storageKey}`;
  return file.url ?? file.src ?? null;
}
