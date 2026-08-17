import { Search, Bell, HelpCircle, Plus }  from 'lucide-react'
import { useNavigate }   from 'react-router-dom'
import { useAuthStore }  from '@/store/authStore'
import { Button }        from '@/components/ui/button'
import { Input }         from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export default function TopBar() {
    const { user }  = useAuthStore()
    const navigate  = useNavigate()

    const initials = user?.fullName
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) ?? 'U'

    const roleLabel: Record<string, string> = {
        ADMIN:        'Clinic Admin',
        RECEPTIONIST: 'Receptionist',
        DENTIST:      'Dentist',
    }

    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center
                       gap-4 px-6 shrink-0">

            {/* Search */}
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2
                           w-4 h-4 text-gray-400" />
                <Input
                    placeholder="Search patients, records, or files..."
                    className="pl-9 h-9 bg-gray-50 border-gray-200 rounded-xl
                     text-sm focus:bg-white"
                />
            </div>

            {/* Quick actions */}
            <div className="flex items-center gap-2 ml-auto">
                <Button
                    size="sm"
                    onClick={() => navigate('/appointments')}
                    className="h-9 px-4 rounded-xl text-sm font-medium"
                    style={{ background: '#2563EB' }}
                >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Appointment
                </Button>

                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate('/patients')}
                    className="h-9 px-4 rounded-xl text-sm font-medium
                     border-blue-200 text-blue-600 hover:bg-blue-50"
                >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Patient
                </Button>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-1">
                <button className="w-9 h-9 rounded-xl hover:bg-gray-100 flex items-center
                           justify-center text-gray-500 transition-colors relative">
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500
                           rounded-full border border-white" />
                </button>

                <button className="w-9 h-9 rounded-xl hover:bg-gray-100 flex items-center
                           justify-center text-gray-500 transition-colors">
                    <HelpCircle className="w-4 h-4" />
                </button>
            </div>

            {/* User */}
            <div className="flex items-center gap-3 pl-3 border-l border-gray-100">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-gray-800 leading-tight">
                        {user?.fullName}
                    </p>
                    <p className="text-xs text-gray-400">
                        {roleLabel[user?.role ?? ''] ?? user?.role}
                    </p>
                </div>
                <Avatar className="w-9 h-9 border-2 border-blue-100">
                    <AvatarFallback
                        className="text-xs font-bold text-white"
                        style={{ background: 'linear-gradient(135deg, #1B3A6B, #2563EB)' }}
                    >
                        {initials}
                    </AvatarFallback>
                </Avatar>
            </div>
        </header>
    )
}