"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useEffect, useState } from "react";

// Disable the mounted check to allow next-themes to inject its SSR script immediately.
// Hydration mismatch is handled by 'suppressHydrationWarning' in layout.js

export function ThemeProvider({ children }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="system"
            enableSystem={true}
            disableTransitionOnChange={true}
        >
            {children}
        </NextThemesProvider>
    );
}
