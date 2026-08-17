import { useReceptionistDashboard } from '../hooks/useDashboard'
import { UserPlus, CreditCard, XCircle, CheckCircle } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import dayjs        from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
dayjs.extend(relativeTime)

// Static recent activity — will connect to audit logs later
const MOCK_ACTIVITY = [
    {
        id:    1,
        icon:  <UserPlus className="w-4 h-4 text-green-600" />,
        bg:    'bg-green-100',
        text:  'New patient registered',
        time:  dayjs().subtract(12, 'minute').toISOString(),
    },
    {
        id:    2,
        icon:  <CreditCard className="w-4 h-4 text-blue-600" />,
        bg:    'bg-blue-100',
        text:  'Payment received for Invoice',
        time:  dayjs().subtract(1, 'hour').toISOString(),
    },
    {
        id:    3,
        icon:  <XCircle className="w-4 h-4 text-red-500" />,
        bg:    'bg-red-100',
        text:  'Appointment cancelled',
        time:  dayjs().subtract(5, 'hour').toISOString(),
    },
    {
        id:    4,
        icon:  <CheckCircle className="w-4 h-4 text-purple-600" />,
        bg:    'bg-purple-100',
        text:  'Treatment record added',
        time:  dayjs().subtract(1, 'day').toISOString(),
    },
]

export default function RecentActivity() {
    const { isLoading } = useReceptionistDashboard()

    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Recent Activity</h3>
                <button className="text-xs text-blue-600 hover:text-blue-700
                           font-medium transition-colors">
                    View all
                </button>
            </div>

            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-3">
                            <Skeleton className="w-8 h-8 rounded-xl shrink-0" />
                            <div className="flex-1 space-y-1.5">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-1/3" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    {MOCK_ACTIVITY.map(item => (
                        <div key={item.id} className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center
                              justify-center shrink-0 ${item.bg}`}>
                                {item.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    {dayjs(item.time).fromNow()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}