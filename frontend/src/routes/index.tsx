import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore }   from '@/store/authStore'
import AppLayout          from '@/components/layout/AppLayout'
import LoginPage          from '@/features/auth/pages/LoginPage'
import DashboardPage      from '@/features/dashboard/pages/DashboardPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuthStore()
    return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function GuestRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuthStore()
    return !isAuthenticated ? <>{children}</> : <Navigate to="/" replace />
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Guest routes */}
                <Route path="/login" element={
                    <GuestRoute><LoginPage /></GuestRoute>
                } />

                {/* Protected routes with layout */}
                <Route element={
                    <ProtectedRoute><AppLayout /></ProtectedRoute>
                }>
                    <Route path="/"         element={<DashboardPage />} />
                    <Route path="/patients"     element={<ComingSoon title="Patients" />} />
                    <Route path="/appointments" element={<ComingSoon title="Appointments" />} />
                    <Route path="/treatment"    element={<ComingSoon title="Treatments" />} />
                    <Route path="/billing"      element={<ComingSoon title="Billing" />} />
                    <Route path="/reports"      element={<ComingSoon title="Reports" />} />
                    <Route path="/users"        element={<ComingSoon title="Staff" />} />
                    <Route path="/settings"     element={<ComingSoon title="Settings" />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

function ComingSoon({ title }: { title: string }) {
    return (
        <div className="flex items-center justify-center h-full">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-700">{title}</h2>
                <p className="text-gray-400 mt-2 text-sm">Coming in the next step</p>
            </div>
        </div>
    )
}