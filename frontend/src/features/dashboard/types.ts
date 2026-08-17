export interface TodayAppointmentStats {
    total:     number
    scheduled: number
    confirmed: number
    completed: number
    cancelled: number
}

export interface PendingInvoiceStats {
    count:           number
    totalOutstanding: number
}

export interface AppointmentSummary {
    id:              number
    patientName:     string
    dentistName:     string
    scheduledAt:     string
    durationMinutes: number
    status:          string
    type:            string
}

export interface ReceptionistDashboard {
    todayAppointments:    TodayAppointmentStats
    upcomingAppointments: AppointmentSummary[]
    pendingInvoices:      PendingInvoiceStats
    newPatientsToday:     number
    totalActivePatients:  number
}

export interface DentistDashboard {
    todayAppointments:          AppointmentSummary[]
    nextAppointment:            AppointmentSummary | null
    completedToday:             number
    totalAppointmentsThisMonth: number
}

export interface RevenueReport {
    totalInvoiced:    number
    totalCollected:   number
    totalOutstanding: number
    totalDiscount:    number
    invoiceCount:     number
    paidInvoiceCount: number
}

export interface DailyRevenue {
    date:      string
    collected: number
}

export interface AppointmentReport {
    total:     number
    scheduled: number
    confirmed: number
    completed: number
    cancelled: number
    noShow:    number
    byType:    Record<string, number>
}