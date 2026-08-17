import { Download }         from 'lucide-react'
import { Button }           from '@/components/ui/button'
import { useAuthStore }     from '@/store/authStore'
import { useReceptionistDashboard } from '../hooks/useDashboard'
import StatsRow             from '../components/StatsRow'
import RevenueChart         from '../components/RevenueChart'
import AppointmentStatusChart from '../components/AppointmentStatusChart'
import TodaySchedule        from '../components/TodaySchedule'
import RecentActivity       from '../components/RecentActivity'
import dayjs                from 'dayjs'

function getGreeting() {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
}

export default function DashboardPage() {
    const { user }           = useAuthStore()
    const { data: dash }     = useReceptionistDashboard()
    const firstName          = user?.fullName.split(' ')[0] ?? 'there'
    const todayCount         = dash?.todayAppointments.total ?? 0

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        {getGreeting()}, {firstName}
                    </h1>
                    <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
                        <span>📅</span>
                        <span>{dayjs().format('dddd, MMMM D, YYYY')}</span>
                        {todayCount > 0 && (
                            <>
                                <span className="text-gray-300">·</span>
                                <span>You have {todayCount} appointments today.</span>
                            </>
                        )}
                    </p>
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    className="h-9 px-4 rounded-xl border-gray-200 text-gray-600
                     hover:bg-gray-50 text-sm font-medium gap-2"
                >
                    <Download className="w-4 h-4" />
                    Download Report
                </Button>
            </div>

            {/* Stats Row */}
            <StatsRow />

            {/* Charts row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <div className="xl:col-span-2">
                    <RevenueChart />
                </div>
                <AppointmentStatusChart />
            </div>

            {/* Schedule + Activity */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <TodaySchedule />
                <RecentActivity />
            </div>

        </div>
    )
}