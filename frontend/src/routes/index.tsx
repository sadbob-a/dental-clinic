/* frontend/src/routes/index.tsx */

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from 'react-router-dom'

import { useAuthStore } from '@/store/authStore'

import LoginPage from '@/features/auth/pages/LoginPage'
import AppLayout from '@/components/layout/AppLayout'

import { ROUTES } from '@/constants/routes'


function ProtectedRoute({
                            children,
                        }: {
    children: React.ReactNode
}) {
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    )

    if (!isAuthenticated) {
        return (
            <Navigate
                to={ROUTES.LOGIN}
                replace
            />
        )
    }

    return <>{children}</>
}


function GuestRoute({
                        children,
                    }: {
    children: React.ReactNode
}) {
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    )

    if (isAuthenticated) {
        return (
            <Navigate
                to={ROUTES.DASHBOARD}
                replace
            />
        )
    }

    return <>{children}</>
}


/*
 * Temporary placeholder pages.
 */
function ComingSoon({
                        page,
                    }: {
    page: string
}) {
    return (
        <div
            className="
                flex
                min-h-full
                items-center
                justify-center
                p-6
            "
        >
            <div className="text-center">
                <div
                    className="
                        mb-5
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        bg-sky-50
                        text-3xl
                        shadow-sm
                    "
                >
                    🚧
                </div>

                <h2
                    className="
                        text-xl
                        font-bold
                        tracking-[-0.02em]
                        text-slate-800
                    "
                >
                    {page}
                </h2>

                <p
                    className="
                        mt-2
                        text-sm
                        text-slate-400
                    "
                >
                    Coming soon...
                </p>
            </div>
        </div>
    )
}


export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>

                {/* =============================================
                    GUEST ROUTES
                ============================================= */}

                <Route
                    path={ROUTES.LOGIN}
                    element={
                        <GuestRoute>
                            <LoginPage />
                        </GuestRoute>
                    }
                />


                {/* =============================================
                    PROTECTED APPLICATION ROUTES
                ============================================= */}

                <Route
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        path={ROUTES.DASHBOARD}
                        element={
                            <ComingSoon
                                page="Dashboard"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.APPOINTMENTS}
                        element={
                            <ComingSoon
                                page="Appointments"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.PATIENTS}
                        element={
                            <ComingSoon
                                page="Patients"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.TREATMENTS}
                        element={
                            <ComingSoon
                                page="Treatments"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.BILLING}
                        element={
                            <ComingSoon
                                page="Billing"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.REPORTS}
                        element={
                            <ComingSoon
                                page="Reports"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.USERS}
                        element={
                            <ComingSoon
                                page="Staff Management"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.AUDIT}
                        element={
                            <ComingSoon
                                page="Audit Logs"
                            />
                        }
                    />

                    <Route
                        path={ROUTES.SETTINGS}
                        element={
                            <ComingSoon
                                page="Settings"
                            />
                        }
                    />
                </Route>


                {/* =============================================
                    FALLBACK
                ============================================= */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to={ROUTES.LOGIN}
                            replace
                        />
                    }
                />

            </Routes>
        </BrowserRouter>
    )
}