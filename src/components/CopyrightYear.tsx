"use client";

import { useEffect, useState } from "react";

export function CopyrightYear({ fallbackYear }: { fallbackYear: number }) {
  const [year, setYear] = useState<number>(fallbackYear);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
