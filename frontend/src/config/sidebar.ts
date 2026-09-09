import {
    LayoutDashboard, Users, Calendar, UserCog,
    Stethoscope, CreditCard, BarChart3, Settings,
} from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
    label:    string
    icon:     LucideIcon
    path:     string
    roles?:   string[]
}

export const navItems: NavItem[] = [
    { label: 'Dashboard',    icon: LayoutDashboard, path: ROUTES.DASHBOARD },
    { label: 'Patients',     icon: Users,           path: ROUTES.PATIENTS },
    { label: 'Appointments', icon: Calendar,        path: ROUTES.APPOINTMENTS },
    { label: 'Staff',        icon: UserCog,         path: ROUTES.USERS,
        roles: ['ADMIN'] },
    { label: 'Treatments',   icon: Stethoscope,     path: ROUTES.TREATMENTS },
    { label: 'Billing',      icon: CreditCard,      path: ROUTES.BILLING,
        roles: ['ADMIN', 'RECEPTIONIST'] },
    { label: 'Reports',      icon: BarChart3,       path: ROUTES.REPORTS,
        roles: ['ADMIN', 'RECEPTIONIST'] },
    { label: 'Settings',     icon: Settings,        path: ROUTES.SETTINGS },
]