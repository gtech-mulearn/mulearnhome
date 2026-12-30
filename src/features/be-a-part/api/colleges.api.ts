import { publicGateway } from "@/lib/fetcher";
import type { ApiResponse } from "@/shared";
import { endpoints } from "@/shared";
import type { College, CollegesApiResponse } from "../types/colleges.types";

export async function fetchColleges(perPage: number): Promise<College[]> {
  const qs = new URLSearchParams({ pageIndex: "1", perPage: String(perPage) });
  const envelope = await publicGateway.get<ApiResponse<CollegesApiResponse>>(
    `${endpoints.organisations.colleges}?${qs}`,
  );
  return envelope.response.data;
}
