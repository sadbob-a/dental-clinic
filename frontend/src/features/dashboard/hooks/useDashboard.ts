import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/store/authStore'
import { dashboardApi } from '../api/dashboardApi'
import dayjs from 'dayjs'

const today     = dayjs().format('YYYY-MM-DD')
const monthStart = dayjs().startOf('month').format('YYYY-MM-DD')

export function useReceptionistDashboard() {
    return useQuery({
        queryKey: ['dashboard', 'receptionist'],
        queryFn:  () => dashboardApi.getReceptionistDashboard(),
    })
}

export function useDentistDashboard() {
    const { user } = useAuthStore()
    return useQuery({
        queryKey: ['dashboard', 'dentist'],
        queryFn:  () => dashboardApi.getDentistDashboard(),
        enabled:  user?.role === 'DENTIST',
    })
}

export function useRevenueReport() {
    return useQuery({
        queryKey: ['reports', 'revenue', monthStart, today],
        queryFn:  () => dashboardApi.getRevenueReport(monthStart, today),
    })
}

export function useDailyRevenue() {
    return useQuery({
        queryKey: ['reports', 'daily-revenue', monthStart, today],
        queryFn:  () => dashboardApi.getDailyRevenue(monthStart, today),
    })
}

export function useAppointmentReport() {
    return useQuery({
        queryKey: ['reports', 'appointments', monthStart, today],
        queryFn:  () => dashboardApi.getAppointmentReport(monthStart, today),
    })
}