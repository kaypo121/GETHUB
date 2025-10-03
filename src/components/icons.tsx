import { Share2, Bot } from "lucide-react"

export const Logo = ({ className }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <Share2 className="h-6 w-6 text-primary" />
    <span className="text-xl font-bold tracking-tight font-headline">DevShare</span>
  </div>
)

export const AssistantIcon = ({ className }: { className?: string }) => (
  <Bot className={`h-6 w-6 text-primary ${className}`} />
)
