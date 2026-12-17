import type { ReactNode } from "react";
import RegistrySidebarLayout from "@/components/layout/RegistrySidebarLayout";

export default function ShaderLayout({ children }: { readonly children: ReactNode }) {
  return <RegistrySidebarLayout category="shader">{children}</RegistrySidebarLayout>;
}
