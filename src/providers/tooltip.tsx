import { TooltipProvider as NextTooltipProvider } from '@/components/atoms'

export function TooltipProvider({ children }: React.PropsWithChildren) {
  return (
    <NextTooltipProvider delayDuration={1}>
      {children}
    </NextTooltipProvider>
  )
}
