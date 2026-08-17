import { DollarSign, Calendar, Users, Activity } from 'lucide-react'
import { useAuthStore }        from '@/store/authStore'
import { useReceptionistDashboard, useRevenueReport,
    useAppointmentReport } from '../hooks/useDashboard'
import { Skeleton } from '@/components/ui/skeleton'
import {
    AreaChart, Area, ResponsiveContainer,
} from 'recharts'

interface StatCardProps {
    title:   string
    value:   string
    change:  string
    positive: boolean
    color:   string
    bgColor: string
    icon:    React.ReactNode
    data:    { v: number }[]
    loading: boolean
}

function StatCard({
                      title, value, change, positive, color, bgColor, icon, data, loading
                  }: StatCardProps) {
    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm
                    hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500 font-medium">{title}</p>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center`}
                     style={{ backgroundColor: bgColor }}>
                    {icon}
                </div>
            </div>

            {loading ? (
                <>
                    <Skeleton className="h-8 w-24 mb-2" />
                    <Skeleton className="h-4 w-16" />
                </>
            ) : (
                <>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
                    <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold ${positive ? 'text-green-500' : 'text-red-500'}`}>
              {change}
            </span>
                        <div className="flex-1 h-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%"  stopColor={color} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={color} stopOpacity={0}   />
                                        </linearGradient>
                                    </defs>
                                    <Area
                                        type="monotone"
                                        dataKey="v"
                                        stroke={color}
                                        strokeWidth={1.5}
                                        fill={`url(#grad-${title})`}
                                        dot={false}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default function StatsRow() {
    const { user }         = useAuthStore()
    const { data: dash,   isLoading: dashLoading }  = useReceptionistDashboard()
    const { data: revenue, isLoading: revLoading }  = useRevenueReport()
    const { data: appts,  isLoading: apptLoading }  = useAppointmentReport()

    const loading = dashLoading || revLoading || apptLoading

    // Sparkline mock data (replace with real daily data later)
    const upTrend   = [{ v:3 },{ v:5 },{ v:4 },{ v:7 },{ v:6 },{ v:8 },{ v:10 }]
    const downTrend = [{ v:10 },{ v:8 },{ v:9 },{ v:6 },{ v:7 },{ v:5 },{ v:4 }]
    const flatTrend = [{ v:5 },{ v:6 },{ v:5 },{ v:7 },{ v:6 },{ v:8 },{ v:7 }]

    const isAdmin = user?.role !== 'DENTIST'

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
                title="Total Revenue"
                value={revenue
                    ? `$${revenue.totalCollected.toLocaleString()}`
                    : '$0'}
                change="+12.5%"
                positive
                color="#10B981"
                bgColor="#D1FAE5"
                icon={<DollarSign className="w-5 h-5 text-green-600" />}
                data={upTrend}
                loading={loading}
            />

            <StatCard
                title="Appointments"
                value={appts ? String(appts.total) : '0'}
                change={appts && appts.cancelled > 0
                    ? `-${Math.round((appts.cancelled / appts.total) * 100)}%`
                    : '+5%'}
                positive={false}
                color="#EF4444"
                bgColor="#FEE2E2"
                icon={<Calendar className="w-5 h-5 text-red-500" />}
                data={downTrend}
                loading={loading}
            />

            <StatCard
                title="New Patients"
                value={isAdmin && dash
                    ? String(dash.newPatientsToday)
                    : '0'}
                change="+8%"
                positive
                color="#2563EB"
                bgColor="#DBEAFE"
                icon={<Users className="w-5 h-5 text-blue-600" />}
                data={flatTrend}
                loading={loading}
            />

            <StatCard
                title="Treatment Value"
                value={revenue && revenue.invoiceCount > 0
                    ? `$${Math.round(revenue.totalInvoiced / revenue.invoiceCount).toLocaleString()}`
                    : '$0'}
                change="+5%"
                positive
                color="#8B5CF6"
                bgColor="#EDE9FE"
                icon={<Activity className="w-5 h-5 text-purple-600" />}
                data={upTrend}
                loading={loading}
            />
        </div>
    )
}