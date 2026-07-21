"use client";

import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/Theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import Link from "next/link";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Theme theme={neutralTheme}>
      <LinkProvider Link={Link}>
        <LayerProvider>{children}</LayerProvider>
      </LinkProvider>
    </Theme>
  );
}
