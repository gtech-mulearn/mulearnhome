import type { Pagination } from "@/shared";

export interface Enabler {
  full_name: string;
  muid: string;
  profile_pic: string | null;
}

export interface EnablersApiResponse {
  data: Enabler[];
  pagination: Pagination;
}
