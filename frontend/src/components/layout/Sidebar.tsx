import { NavLink, useNavigate } from 'react-router-dom'
import { PlusCircle, HelpCircle, LogOut } from 'lucide-react'
import { cn }            from '@/lib/utils'
import { navItems }      from '@/config/sidebar'
import { useAuthStore }  from '@/store/authStore'
import { authApi }       from '@/features/auth/api/authApi'
import { tokenService }  from '@/services/token.service'
import { toast }         from 'sonner'

export default function Sidebar() {
    const { user, logout } = useAuthStore()
    const navigate         = useNavigate()

    const handleLogout = async () => {
        try {
            const rt = tokenService.getRefreshToken()
            if (rt) await authApi.logout(rt)
        } catch { /* ignore */ } finally {
            logout()
            navigate('/login')
            toast.success('Signed out successfully')
        }
    }

    const visibleItems = navItems.filter(item =>
        !item.roles || (user?.role && item.roles.includes(user.role))
    )

    return (
        <aside className="flex flex-col h-screen w-56 shrink-0"
               style={{ backgroundColor: '#1B3A6B' }}>

            {/* Logo */}
            <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center
                        justify-center shrink-0">
                    <svg viewBox="0 0 40 48" className="w-5 h-5" fill="none">
                        <path d="M6 14C6 7 12 2 20 2C28 2 34 7 34 14C34 21 31 26
                     28 31C25 36 24 42 22 46C21 48 20 49 20 49C20 49
                     19 48 18 46C16 42 15 36 12 31C9 26 6 21 6 14Z"
                              fill="white" opacity="0.9"/>
                        <ellipse cx="15" cy="16" rx="4" ry="6" fill="white"
                                 opacity="0.3" transform="rotate(-10 15 16)"/>
                    </svg>
                </div>
                <div>
                    <p className="text-white font-bold text-base leading-tight">
                        Denta<span className="text-blue-300">Flow</span>
                    </p>
                    <p className="text-white/40 text-xs">Clinic Admin</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
                {visibleItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) => cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm',
                            'transition-all duration-150 group',
                            isActive
                                ? 'bg-white text-[#1B3A6B] font-semibold shadow-md'
                                : 'text-white/60 hover:bg-white/10 hover:text-white'
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon className={cn(
                                    'w-4 h-4 shrink-0',
                                    isActive ? 'text-[#1B3A6B]' : 'text-white/60 group-hover:text-white'
                                )} />
                                {item.label}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom actions */}
            <div className="p-3 border-t border-white/10 space-y-1">
                <button
                    onClick={() => navigate('/appointments')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-3
                     rounded-xl bg-blue-500 hover:bg-blue-400 transition-colors
                     text-white text-sm font-semibold shadow-lg"
                >
                    <PlusCircle className="w-4 h-4" />
                    New Record
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                           text-white/60 hover:bg-white/10 hover:text-white
                           transition-all text-sm">
                    <HelpCircle className="w-4 h-4" />
                    Support
                </button>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                     text-red-400 hover:bg-red-500/10 hover:text-red-300
                     transition-all text-sm"
                >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                </button>
            </div>
        </aside>
    )
}