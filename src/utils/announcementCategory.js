/**
 * 既存のカテゴリーIDやDB上のカテゴリー名は変更せず、公開画面での表記を統一する。
 * 表示名の変更によって既存の「施設から」記事が一覧から漏れないようにする。
 */
export function isFacilityAnnouncement(announcement = {}) {
  const id = Number(announcement.category_id ?? announcement.category?.id ?? 0);
  const slug = String(announcement.category_slug ?? announcement.category?.slug ?? "")
    .trim()
    .toLowerCase();
  const name = String(announcement.category_name ?? announcement.category?.name ?? "").trim();
  return (
    id === 5 ||
    slug === "facility" ||
    ["施設から", "施設・自治体", "事業者・自治体から"].includes(name)
  );
}

export function displayAnnouncementCategory(announcement = {}) {
  if (isFacilityAnnouncement(announcement)) return "施設・自治体";
  return String(announcement.category_name ?? announcement.category?.name ?? "").trim();
}
