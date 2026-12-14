"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * Wraps next-themes so the rest of the app can toggle dark / light / system
 * mode via `useTheme()`. Default mode is driven by the site_settings row
 * (see app/layout.tsx), keeping it fully configurable without touching this
 * file.
 */
export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
