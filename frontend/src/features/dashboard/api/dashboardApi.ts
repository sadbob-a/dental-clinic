import client from '@/api/client'
import type {
    ReceptionistDashboard,
    DentistDashboard,
    RevenueReport,
    DailyRevenue,
    AppointmentReport,
} from '../types'

export const dashboardApi = {
    getReceptionistDashboard: async (date?: string): Promise<ReceptionistDashboard> => {
        const params = date ? { date } : {}
        const res = await client.get('/api/dashboard/receptionist', { params })
        return res.data
    },

    getDentistDashboard: async (): Promise<DentistDashboard> => {
        const res = await client.get('/api/dashboard/dentist')
        return res.data
    },

    getRevenueReport: async (from: string, to: string): Promise<RevenueReport> => {
        const res = await client.get('/api/reports/revenue', { params: { from, to } })
        return res.data
    },

    getDailyRevenue: async (from: string, to: string): Promise<DailyRevenue[]> => {
        const res = await client.get('/api/reports/revenue/daily', { params: { from, to } })
        return res.data
    },

    getAppointmentReport: async (from: string, to: string): Promise<AppointmentReport> => {
        const res = await client.get('/api/reports/appointments', { params: { from, to } })
        return res.data
    },
}