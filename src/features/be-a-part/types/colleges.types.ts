import type { Pagination } from "@/shared";

export interface College {
  id: string;
  title: string;
}

export interface CollegesApiResponse {
  data: College[];
  pagination: Pagination;
}
