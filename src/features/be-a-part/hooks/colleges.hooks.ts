"use client";

import { useEffect, useState } from "react";
import { fetchColleges } from "../api/colleges.api";
import type { College } from "../types/colleges.types";

export function useColleges(perPage: number) {
  const [colleges, setColleges] = useState<College[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    fetchColleges(perPage)
      .then((items) => {
        if (isActive) setColleges(items);
      })
      .catch((error) => console.error("Failed to load colleges:", error))
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [perPage]);

  return { colleges, isLoading };
}
