import { useAppointmentReport } from '../hooks/useDashboard'
import { Skeleton }             from '@/components/ui/skeleton'
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts'

const COLORS = ['#1B3A6B', '#10B981', '#94A3B8', '#F59E0B', '#EF4444']

const STATUS_LABELS = [
    { key: 'completed', label: 'Completed', color: '#1B3A6B' },
    { key: 'scheduled', label: 'Scheduled', color: '#10B981' },
    { key: 'cancelled', label: 'Cancelled', color: '#94A3B8' },
]

export default function AppointmentStatusChart() {
    const { data: appts, isLoading } = useAppointmentReport()

    const chartData = appts ? [
        { name: 'Completed', value: appts.completed },
        { name: 'Scheduled', value: appts.scheduled + appts.confirmed },
        { name: 'Cancelled', value: appts.cancelled + appts.noShow },
    ].filter(d => d.value > 0) : []

    const total = appts?.total ?? 0

    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Appointment Status</h3>
                <p className="text-xs text-gray-400 mt-0.5">Monthly distribution</p>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center gap-4">
                    <Skeleton className="h-44 w-44 rounded-full" />
                    <div className="space-y-2 w-full">
                        {[1, 2, 3].map(i => <Skeleton key={i} className="h-4 w-full" />)}
                    </div>
                </div>
            ) : (
                <>
                    <div className="relative h-44">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={75}
                                    paddingAngle={3}
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {chartData.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        background: '#1E293B',
                                        border:     'none',
                                        borderRadius: '12px',
                                        color:      'white',
                                        fontSize:   '12px',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>

                        {/* Center text */}
                        <div className="absolute inset-0 flex flex-col items-center
                            justify-center pointer-events-none">
                            <p className="text-2xl font-bold text-gray-900">{total}</p>
                            <p className="text-xs text-gray-400">TOTAL</p>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-2.5 mt-4">
                        {STATUS_LABELS.map((s, i) => {
                            const item  = chartData.find(d => d.name === s.label)
                            const count = item?.value ?? 0
                            const pct   = total > 0 ? Math.round((count / total) * 100) : 0
                            return (
                                <div key={s.key} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full"
                                             style={{ backgroundColor: COLORS[i] }} />
                                        <span className="text-sm text-gray-600">{s.label}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-800">
                    {pct}%
                  </span>
                                </div>
                            )
                        })}
                    </div>
                </>
            )}
        </div>
    )
}