import { http } from "@/api/http";

/**
 * 公開している施設別求人一覧と同じAPIで、対象施設の求人の有無を取得する。
 * API側の /jobs/by-facility が status=open を反映して公開求人だけを返すことが前提。
 * 失敗時は誤った求人誘導を出さない（false）。
 */
export async function hasOpenFacilityJobs(facilityUserId) {
  const id = Number(facilityUserId);
  if (!Number.isSafeInteger(id) || id <= 0) return false;

  const { data } = await http.get("/jobs/by-facility", {
    params: { user_id: id, page: 1, perPage: 1, status: "open" },
  });

  const total = Number(data?.total);
  if (Number.isFinite(total)) return total > 0;
  const items = Array.isArray(data?.items) ? data.items : Array.isArray(data) ? data : [];
  return items.length > 0;
}
