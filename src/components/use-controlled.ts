"use client";

import * as React from "react";

/** Значение поля: управляемое снаружи (value) или своё (defaultValue). */
export function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = React.useState<T>(defaultValue);
  const controlled = value !== undefined;
  const set = (v: T) => {
    if (!controlled) setInner(v);
    onChange?.(v);
  };
  return [controlled ? value : inner, set] as const;
}
