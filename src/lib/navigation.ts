import type { ComponentType } from "react";
import { BarChart3, Home, Package, Settings, Truck, Users } from "lucide-react";

type IconType = ComponentType<{ className?: string }>;

export interface NavItem {
  label: string;
  href: string;
  icon: IconType;
  disabled?: boolean;
}

export const operationNav: NavItem[] = [
  { label: "Início", href: "/inicio", icon: Home, disabled: true },
  { label: "Catálogo", href: "/produtos", icon: Package },
  { label: "Pedidos", href: "/pedidos", icon: Truck, disabled: true },
  { label: "Equipe", href: "/equipe", icon: Users, disabled: true },
  { label: "Relatórios", href: "/relatorios", icon: BarChart3, disabled: true },
];

export const accountNav: NavItem[] = [
  {
    label: "Configurações",
    href: "/configuracoes",
    icon: Settings,
    disabled: true,
  },
];

export const allNav: NavItem[] = [...operationNav, ...accountNav];
