import type { ReactNode } from "react";
import { Shell } from "@/components/Shell";

export default function AppAreaLayout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>;
}
