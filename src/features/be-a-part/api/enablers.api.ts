import { publicGateway } from "@/lib/fetcher";
import { endpoints } from "@/shared/api/endpoints";
import type { ApiResponse } from "@/shared/types/api.types";
import type { EnablersApiResponse } from "../types/enablers.types";

export async function fetchEnablersPage(
  pageIndex: number,
  perPage: number,
): Promise<EnablersApiResponse> {
  const qs = new URLSearchParams({ pageIndex: String(pageIndex), perPage: String(perPage) });
  const envelope = await publicGateway.get<ApiResponse<EnablersApiResponse>>(
    `${endpoints.enablers.list}?${qs}`,
  );
  return envelope.response;
}
