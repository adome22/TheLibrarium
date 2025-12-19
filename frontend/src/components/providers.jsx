"use client";
import { NextUIProvider } from "@nextui-org/react";
import { ThemeProvider } from "next-themes";


export default function Providers({ children }) {
  return (
    <NextUIProvider>
      <ThemeProvider
        defaultTheme="system"
        attribute="class"
        enableSystem={true}
        disableTransitionOnChange={false}
      >
        {children}
      </ThemeProvider>
    </NextUIProvider>
  );
}
