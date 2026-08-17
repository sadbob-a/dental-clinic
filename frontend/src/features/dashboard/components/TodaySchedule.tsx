import { useReceptionistDashboard } from '../hooks/useDashboard'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge }    from '@/components/ui/badge'
import { cn }       from '@/lib/utils'
import dayjs        from 'dayjs'

const TYPE_COLORS: Record<string, string> = {
    CHECKUP:     'bg-blue-100 text-blue-700',
    CLEANING:    'bg-green-100 text-green-700',
    FILLING:     'bg-yellow-100 text-yellow-700',
    EXTRACTION:  'bg-red-100 text-red-700',
    ROOT_CANAL:  'bg-purple-100 text-purple-700',
    WHITENING:   'bg-pink-100 text-pink-700',
    CONSULTATION:'bg-indigo-100 text-indigo-700',
    OTHER:       'bg-gray-100 text-gray-700',
}

export default function TodaySchedule() {
    const { data: dash, isLoading } = useReceptionistDashboard()

    const upcoming = dash?.upcomingAppointments ?? []
    const total    = dash?.todayAppointments.total ?? 0

    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Today's Schedule</h3>
                <Badge className="bg-blue-100 text-blue-700 border-0 rounded-xl
                          font-semibold text-xs px-2.5">
                    {total} slots
                </Badge>
            </div>

            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-4">
                            <Skeleton className="w-16 h-10 rounded-lg" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : upcoming.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                    <p className="text-sm">No upcoming appointments today</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {upcoming.slice(0, 5).map(appt => (
                        <div key={appt.id}
                             className="flex items-center gap-4 p-3 rounded-xl
                            hover:bg-gray-50 transition-colors group">
                            {/* Time */}
                            <div className="text-right shrink-0 w-16">
                                <p className="text-sm font-semibold text-gray-800">
                                    {dayjs(appt.scheduledAt).format('hh:mm A')}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {appt.durationMinutes} min
                                </p>
                            </div>

                            {/* Dot */}
                            <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="text-sm font-semibold text-gray-800 truncate">
                                        {appt.patientName}
                                    </p>
                                    <span className={cn(
                                        'text-xs font-semibold px-2 py-0.5 rounded-lg',
                                        TYPE_COLORS[appt.type] ?? TYPE_COLORS.OTHER
                                    )}>
                    {appt.type.replace('_', ' ')}
                  </span>
                                </div>
                                <p className="text-xs text-gray-400 mt-0.5 truncate">
                                    {appt.dentistName}
                                </p>
                            </div>
                        </div>
                    ))}

                    {upcoming.length > 5 && (
                        <button className="w-full text-xs text-blue-600 hover:text-blue-700
                               font-medium py-2 text-center">
                            View {upcoming.length - 5} more appointments
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}