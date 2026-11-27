'use client'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material'
import { colors } from '@/lib/tokens'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: colors.green },
    background: { default: colors.bg0, paper: colors.bg1 },
  },
  typography: { fontFamily: 'var(--font-sans), system-ui, sans-serif' },
})

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  )
}
