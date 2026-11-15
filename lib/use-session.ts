"use client";

import { useEffect, useState } from "react";

/**
 * Reads a browser store (sessionStorage) once after mount. The server has no
 * storage, so the first render must be the loading state and the read has to
 * happen in an effect; the react-hooks rule is aimed at state derived from
 * props, not at one-shot external reads.
 */
export function useSessionValue<T>(read: () => T | null): T | null | undefined {
  const [value, setValue] = useState<T | null | undefined>(undefined);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot read of sessionStorage after hydration
    setValue(read());
  }, [read]);

  return value;
}
