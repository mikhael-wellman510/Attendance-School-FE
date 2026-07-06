import { QueryProvider } from "@/app/providers/QueryProviders";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AppProvider({ children }: Props) {
  return <QueryProvider>{children}</QueryProvider>;
}
