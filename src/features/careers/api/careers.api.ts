import { publicGateway } from "@/lib/fetcher";
import { endpoints } from "@/shared/api/endpoints";
import type { ApiResponse, Pagination } from "@/shared/types/api.types";
import type {
  OngoingHiring,
  OngoingHiringApiResponse,
  PreviousHiring,
  PreviousHiringApiResponse,
} from "../types/careers.types";

export interface PaginatedCareersResponse<T> {
  data: T[];
  pagination: Pagination | null;
}

export async function fetchOngoingHiringPage(
  pageIndex = 1,
  perPage = 12,
): Promise<PaginatedCareersResponse<OngoingHiring>> {
  const qs = new URLSearchParams({ pageIndex: String(pageIndex), perPage: String(perPage) });
  const envelope = await publicGateway.get<ApiResponse<OngoingHiringApiResponse>>(
    `${endpoints.careerLab.ongoing}?${qs}`,
  );
  return { data: envelope.response.data, pagination: envelope.response.pagination ?? null };
}

export async function fetchPreviousHiringPage(
  pageIndex = 1,
  perPage = 12,
  search = "",
): Promise<PaginatedCareersResponse<PreviousHiring>> {
  const qs = new URLSearchParams({ pageIndex: String(pageIndex), perPage: String(perPage) });
  if (search) qs.set("search", search);
  const envelope = await publicGateway.get<ApiResponse<PreviousHiringApiResponse>>(
    `${endpoints.careerLab.previous}?${qs}`,
  );
  return { data: envelope.response.data, pagination: envelope.response.pagination };
}
