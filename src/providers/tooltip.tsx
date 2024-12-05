import { TooltipProvider as NextTooltipProvider } from '@/components/atoms'

export const TooltipProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <NextTooltipProvider delayDuration={1}>
      {children}
    </NextTooltipProvider>
  )
}
