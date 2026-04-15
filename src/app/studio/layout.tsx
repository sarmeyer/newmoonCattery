import { Metadata } from "next"

type LayoutProps = {
  children: React.ReactNode
  params: unknown
}

export default function StudioLayout({ children }: LayoutProps) {
  return <>{children}</>
}

export const metadata: Metadata = {
  title: {
    default: "Test Cat Studio",
    template: "%s",
  },
}
