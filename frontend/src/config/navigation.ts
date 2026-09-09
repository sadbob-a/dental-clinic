import {
    LayoutDashboard,
    CalendarDays,
    Users,
    Stethoscope,
    CreditCard,
    BarChart3,
    Settings,
    HelpCircle,
    ShieldCheck,
    UserCog,
} from 'lucide-react'
import { ROUTES } from '@/constants/routes'

export type UserRole = 'ADMIN' | 'RECEPTIONIST' | 'DENTIST'

export interface NavItem {
    label: string
    href: string
    icon: React.ElementType
    roles?: UserRole[]
    badge?: number
    exact?: boolean
    disabled?: boolean
}

export interface NavGroup {
    id: string
    label?: string
    items: NavItem[]
}

export function canAccessNavItem(
    item: NavItem,
    role: UserRole | null
): boolean {
    if (!item.roles) return true
    if (!role) return false
    return item.roles.includes(role)
}

export const navigationGroups: NavGroup[] = [
    {
        id: 'main',
        label: 'Main',
        items: [
            {
                label: 'Dashboard',
                href: ROUTES.DASHBOARD,
                icon: LayoutDashboard,
                exact: true,
            },
            {
                label: 'Appointments',
                href: ROUTES.APPOINTMENTS,
                icon: CalendarDays,
            },
            {
                label: 'Patients',
                href: ROUTES.PATIENTS,
                icon: Users,
            },
            {
                label: 'Treatments',
                href: ROUTES.TREATMENTS,
                icon: Stethoscope,
            },
        ],
    },
    {
        id: 'finance',
        label: 'Finance',
        items: [
            {
                label: 'Billing',
                href: ROUTES.BILLING,
                icon: CreditCard,
            },
            {
                label: 'Reports',
                href: ROUTES.REPORTS,
                icon: BarChart3,
                roles: ['ADMIN', 'RECEPTIONIST'],
            },
        ],
    },
    {
        id: 'admin',
        label: 'Administration',
        items: [
            {
                label: 'Staff',
                href: ROUTES.USERS,
                icon: UserCog,
                roles: ['ADMIN'],
            },
            {
                label: 'Audit Logs',
                href: ROUTES.AUDIT,
                icon: ShieldCheck,
                roles: ['ADMIN'],
            },
            {
                label: 'Settings',
                href: ROUTES.SETTINGS,
                icon: Settings,
            },
        ],
    },
]

export const bottomNavItems: NavItem[] = [
    {
        label: 'Support',
        href: '#',
        icon: HelpCircle,
    },
]