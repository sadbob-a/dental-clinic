import { useState }          from 'react'
import { useDailyRevenue, useAppointmentReport } from '../hooks/useDashboard'
import { Skeleton }          from '@/components/ui/skeleton'
import { cn }                from '@/lib/utils'
import dayjs                 from 'dayjs'
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer,
} from 'recharts'

export default function RevenueChart() {
    const [view, setView] = useState<'revenue' | 'volume'>('revenue')

    const { data: daily,    isLoading: dailyLoading }  = useDailyRevenue()
    const { data: appts,    isLoading: apptLoading }   = useAppointmentReport()

    const loading = dailyLoading || apptLoading

    const revenueData = (daily ?? []).map(d => ({
        date:  dayjs(d.date).format('MMM DD'),
        value: d.collected,
    }))

    const volumeData = appts ? [
        { date: 'Scheduled', value: appts.scheduled },
        { date: 'Confirmed', value: appts.confirmed },
        { date: 'Completed', value: appts.completed },
        { date: 'Cancelled', value: appts.cancelled },
        { date: 'No Show',   value: appts.noShow    },
    ] : []

    const chartData   = view === 'revenue' ? revenueData : volumeData
    const valueLabel  = view === 'revenue' ? 'Revenue ($)' : 'Appointments'

    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        Revenue & Appointment Analytics
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                        30-day overview of clinic performance metrics
                    </p>
                </div>
                <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
                    {(['revenue', 'volume'] as const).map(v => (
                        <button
                            key={v}
                            onClick={() => setView(v)}
                            className={cn(
                                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                                view === v
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                            )}
                        >
                            {v === 'revenue' ? 'Revenue' : 'Volume'}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <Skeleton className="h-56 w-full rounded-xl" />
            ) : chartData.length === 0 ? (
                <div className="h-56 flex items-center justify-center text-gray-400 text-sm">
                    No data available for this period
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={chartData}
                               margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%"  stopColor="#2563EB" stopOpacity={0.15} />
                                <stop offset="95%" stopColor="#2563EB" stopOpacity={0}    />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                        <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }}
                               axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }}
                               axisLine={false} tickLine={false} width={50}
                               tickFormatter={v => view === 'revenue' ? `$${v}` : String(v)} />
                        <Tooltip
                            contentStyle={{
                                background: '#1E293B',
                                border:     'none',
                                borderRadius: '12px',
                                color:      'white',
                                fontSize:   '12px',
                            }}
                            formatter={(value) => [
                                view === 'revenue'
                                    ? `$${Number(value ?? 0).toLocaleString()}`
                                    : (value ?? 0),
                                valueLabel,
                            ]}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#2563EB"
                            strokeWidth={2.5}
                            fill="url(#colorRevenue)"
                            dot={false}
                            activeDot={{ r: 4, fill: '#2563EB' }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            )}
        </div>
    )
}