'use client'
import { ThemeProvider } from 'next-themes'
import { StackTheme } from '@stackframe/react'

const theme = {
    light: {
        background: 'white',
    },
    dark: {
        background: 'black',
    }
}

export default function Providers({ children }) {
    return (
        <ThemeProvider defaultTheme="system" attribute="class">
            <StackTheme theme={theme}>
                {children}
            </StackTheme>
        </ThemeProvider>
    )
}