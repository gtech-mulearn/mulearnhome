"use client";

import { useState } from "react";

interface OpenPreviousWhenEmptyOptions {
  isReady: boolean;
  isEmpty: boolean;
  openPrevious: () => void;
}

export function useOpenPreviousWhenEmpty({
  isReady,
  isEmpty,
  openPrevious,
}: OpenPreviousWhenEmptyOptions) {
  const [isChecked, setIsChecked] = useState(false);

  if (isReady && !isChecked) {
    setIsChecked(true);
    if (isEmpty) openPrevious();
  }
}
