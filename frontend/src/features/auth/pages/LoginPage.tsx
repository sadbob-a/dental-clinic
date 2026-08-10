import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import {
    Eye, EyeOff, Mail, Lock, ArrowRight,
    Calendar, Users, BarChart3, Shield,
} from 'lucide-react'
import { toast } from 'sonner'
import { loginSchema, type LoginFormData } from '../validation/loginSchema'
import { authApi } from '../api/authApi'
import { useAuthStore } from '@/store/authStore'

/* ── Tooth SVG (proper shape) ─────────────────────────────── */
function ToothSVG() {
    return (
        <svg viewBox="0 0 160 200" className="w-40 h-40 drop-shadow-2xl" fill="none">
            <defs>
                <linearGradient id="toothBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%"   stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#BFDBFE" />
                </linearGradient>
                <linearGradient id="toothShine" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0"   />
                </linearGradient>
                <filter id="shadow">
                    <feDropShadow dx="0" dy="8" stdDeviation="12"
                                  floodColor="#2563EB" floodOpacity="0.25" />
                </filter>
            </defs>

            {/* Main tooth body */}
            <path
                d="
          M80 8
          C55 8 30 22 24 45
          C18 65 22 88 28 102
          C34 116 36 130 38 150
          C40 168 44 185 50 188
          C56 191 60 178 62 162
          C64 148 66 135 70 128
          C74 122 80 120 80 120
          C80 120 86 122 90 128
          C94 135 96 148 98 162
          C100 178 104 191 110 188
          C116 185 120 168 122 150
          C124 130 126 116 132 102
          C138 88 142 65 136 45
          C130 22 105 8 80 8 Z
        "
                fill="url(#toothBody)"
                filter="url(#shadow)"
            />

            {/* Shine overlay */}
            <path
                d="
          M80 8
          C55 8 30 22 24 45
          C22 55 22 65 25 75
          C40 60 58 52 80 52
          C102 52 120 60 135 75
          C138 65 138 55 136 45
          C130 22 105 8 80 8 Z
        "
                fill="url(#toothShine)"
                opacity="0.6"
            />

            {/* Center groove */}
            <path
                d="M80 120 C80 105 80 90 80 78"
                stroke="#93C5FD"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.5"
            />

            {/* Sparkle dots */}
            <circle cx="48"  cy="40" r="3" fill="#BFDBFE" opacity="0.8" />
            <circle cx="112" cy="38" r="2" fill="#93C5FD"  opacity="0.7" />
            <circle cx="38"  cy="70" r="2" fill="#DBEAFE"  opacity="0.6" />
        </svg>
    )
}

/* ── Feature badge ────────────────────────────────────────── */
function FeatureBadge({
                          icon: Icon, label, color, delay, position,
                      }: {
    icon: React.ElementType
    label: string
    color: string
    delay: string
    position: string
}) {
    return (
        <div
            className={`absolute ${position} flex items-center gap-2.5 bg-white/90
                  backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg
                  border border-white/60`}
            style={{
                animation: `float 4s ease-in-out infinite`,
                animationDelay: delay,
            }}
        >
            <div className={`w-8 h-8 ${color} rounded-xl flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">
        {label}
      </span>
        </div>
    )
}

/* ── Main Component ───────────────────────────────────────── */
export default function LoginPage() {
    const navigate    = useNavigate()
    const { setAuth } = useAuthStore()
    const [showPwd,   setShowPwd]   = useState(false)
    const [loading,   setLoading]   = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) })

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true)
        try {
            const res = await authApi.login(data)
            setAuth(
                { email: res.email, fullName: res.fullName, role: res.role },
                res.accessToken,
                res.refreshToken,
            )
            toast.success(`Welcome back, ${res.fullName.split(' ')[0]}!`)
            navigate('/')
        } catch (err: unknown) {
            const e = err as { response?: { status?: number } }
            if (e?.response?.status === 429)
                toast.error('Too many attempts. Please wait 1 minute.')
            else if (e?.response?.status === 401)
                toast.error('Incorrect email or password.')
            else
                toast.error('Something went wrong. Try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {/* Float animation keyframes */}
            <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px);   }
          50%       { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg);   }
          to   { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(0deg);    }
          to   { transform: rotate(-360deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(37,99,235,0.3); }
          50%       { box-shadow: 0 0 40px rgba(37,99,235,0.6); }
        }
      `}</style>

            <div className="min-h-screen flex bg-white">

                {/* ══════════════ LEFT PANEL ══════════════ */}
                <div
                    className="hidden lg:flex lg:w-[52%] relative flex-col
                     items-center justify-center overflow-hidden"
                    style={{
                        background:
                            'linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 40%, #EBF4FF 70%, #F0F9FF 100%)',
                    }}
                >
                    {/* Background circles decoration */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full
                            border border-blue-100/60" />
                        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full
                            border border-blue-100/60" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                            w-[500px] h-[500px] rounded-full border border-blue-100/40" />
                    </div>

                    {/* Feature badges */}
                    <FeatureBadge icon={Calendar} label="Appointments" color="bg-blue-500"
                                  delay="0s"    position="top-24 left-12" />
                    <FeatureBadge icon={Users}    label="Patients"     color="bg-emerald-500"
                                  delay="1.2s"  position="top-28 right-14" />
                    <FeatureBadge icon={BarChart3} label="Reports"     color="bg-violet-500"
                                  delay="0.6s"  position="bottom-40 right-12" />
                    <FeatureBadge icon={Shield}   label="Secure"       color="bg-orange-500"
                                  delay="1.8s"  position="bottom-32 left-10" />

                    {/* Center illustration */}
                    <div className="relative flex items-center justify-center w-80 h-80 mb-10">
                        {/* Outer spinning ring */}
                        <div
                            className="absolute inset-0 rounded-full border-2 border-blue-200/50
                         border-dashed"
                            style={{ animation: 'spin-slow 25s linear infinite' }}
                        />
                        {/* Middle ring */}
                        <div
                            className="absolute inset-8 rounded-full border-2 border-blue-300/30"
                            style={{ animation: 'spin-reverse 18s linear infinite' }}
                        />
                        {/* Glow circle behind tooth */}
                        <div
                            className="absolute inset-16 rounded-full bg-white/80 backdrop-blur-sm"
                            style={{ animation: 'pulse-glow 3s ease-in-out infinite' }}
                        />
                        {/* Tooth */}
                        <div className="relative z-10">
                            <ToothSVG />
                        </div>
                        {/* Orbiting dots */}
                        <div className="absolute inset-0 rounded-full"
                             style={{ animation: 'spin-slow 8s linear infinite' }}>
                            <div className="absolute top-2 left-1/2 -translate-x-1/2
                              w-3 h-3 bg-blue-400 rounded-full shadow-md shadow-blue-300" />
                        </div>
                        <div className="absolute inset-0 rounded-full"
                             style={{ animation: 'spin-reverse 11s linear infinite' }}>
                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2
                              w-2 h-2 bg-blue-300 rounded-full" />
                        </div>
                        <div className="absolute inset-0 rounded-full"
                             style={{ animation: 'spin-slow 14s linear infinite', animationDelay: '2s' }}>
                            <div className="absolute top-1/2 right-0 -translate-y-1/2
                              w-2.5 h-2.5 bg-indigo-400 rounded-full" />
                        </div>
                    </div>

                    {/* Text */}
                    <div className="text-center max-w-sm px-6 relative z-10">
                        <h2 className="text-3xl font-bold text-gray-800 leading-snug mb-3">
                            Smarter Dental Care,<br />Better Every Day
                        </h2>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Manage appointments, patients, treatments,
                            billing, and your entire clinic effortlessly.
                        </p>
                    </div>

                    {/* Dot indicators */}
                    <div className="flex gap-2 mt-8 relative z-10">
                        <div className="w-7 h-2 rounded-full bg-blue-500" />
                        <div className="w-2 h-2 rounded-full bg-blue-300" />
                        <div className="w-2 h-2 rounded-full bg-blue-200" />
                    </div>
                </div>

                {/* ══════════════ RIGHT PANEL ══════════════ */}
                <div className="w-full lg:w-[48%] flex items-center justify-center
                        px-8 py-16 bg-white">
                    <div className="w-full max-w-[400px]">

                        {/* ── Logo ── */}
                        <div className="flex flex-col items-center mb-10">
                            {/* Icon */}
                            <div
                                className="w-[68px] h-[68px] rounded-[20px] flex items-center
                           justify-center mb-5 shadow-xl"
                                style={{
                                    background: 'linear-gradient(135deg, #1B3A6B 0%, #2563EB 100%)',
                                }}
                            >
                                <svg viewBox="0 0 44 50" className="w-7 h-7" fill="none">
                                    <path
                                        d="M22 2 C12 2 4 8 2 17 C0 25 2 33 5 39
                       C8 45 9 50 11 54 C13 57 15 55 16 51
                       C17 47 18 43 20 40 C21 38 22 37 22 37
                       C22 37 23 38 24 40 C26 43 27 47 28 51
                       C29 55 31 57 33 54 C35 50 36 45 39 39
                       C42 33 44 25 42 17 C40 8 32 2 22 2 Z"
                                        fill="white"
                                        opacity="0.95"
                                    />
                                    <path
                                        d="M14 20 C16 24 22 26 22 26 C22 26 28 24 30 20"
                                        stroke="#93C5FD"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                </svg>
                            </div>

                            {/* Brand name */}
                            <h1 className="text-[32px] font-extrabold tracking-tight leading-none mb-1">
                                <span style={{ color: '#1B3A6B' }}>Denta</span>
                                <span style={{ color: '#2563EB' }}>Flow</span>
                            </h1>
                            <p className="text-[13px] text-gray-400 tracking-wide">
                                Modern Dental Practice Management
                            </p>

                            {/* Divider */}
                            <div className="w-full h-px mt-8"
                                 style={{ background: 'linear-gradient(to right, transparent, #E2E8F0, transparent)' }} />
                        </div>

                        {/* ── Heading ── */}
                        <div className="mb-8">
                            <h2 className="text-[28px] font-bold text-gray-900 leading-tight">
                                Welcome Back!
                            </h2>
                            <p className="text-gray-400 text-sm mt-1.5">
                                Sign in to continue to your dashboard.
                            </p>
                        </div>

                        {/* ── Form ── */}
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                            {/* Email field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none
                                  transition-colors duration-200"
                                         style={{ color: errors.email ? '#EF4444' : '#94A3B8' }}>
                                        <Mail className="w-[18px] h-[18px]" />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        autoComplete="email"
                                        className={`
                      w-full h-[52px] pl-11 pr-4 rounded-xl text-sm text-gray-900
                      border-2 bg-gray-50/50 outline-none transition-all duration-200
                      placeholder:text-gray-300
                      focus:bg-white focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.08)]
                      ${errors.email
                                            ? 'border-red-400 bg-red-50/30'
                                            : 'border-gray-200 hover:border-gray-300'}
                    `}
                                        {...register('email')}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                                        <span>⚠</span> {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Password field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                         style={{ color: errors.password ? '#EF4444' : '#94A3B8' }}>
                                        <Lock className="w-[18px] h-[18px]" />
                                    </div>
                                    <input
                                        type={showPwd ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        className={`
                      w-full h-[52px] pl-11 pr-12 rounded-xl text-sm text-gray-900
                      border-2 bg-gray-50/50 outline-none transition-all duration-200
                      placeholder:text-gray-300
                      focus:bg-white focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.08)]
                      ${errors.password
                                            ? 'border-red-400 bg-red-50/30'
                                            : 'border-gray-200 hover:border-gray-300'}
                    `}
                                        {...register('password')}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPwd(!showPwd)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2
                               text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPwd
                                            ? <EyeOff className="w-[18px] h-[18px]" />
                                            : <Eye    className="w-[18px] h-[18px]" />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                                        <span>⚠</span> {errors.password.message}
                                    </p>
                                )}
                            </div>

                            {/* Remember me + Forgot */}
                            <div className="flex items-center justify-between pt-1">
                                <label className="flex items-center gap-2.5 cursor-pointer group">
                                    <div className="relative">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                        />
                                        <div className="w-4 h-4 rounded border-2 border-gray-300
                                    peer-checked:bg-blue-600 peer-checked:border-blue-600
                                    group-hover:border-blue-400 transition-colors
                                    flex items-center justify-center">
                                        </div>
                                    </div>
                                    <span className="text-sm text-gray-500 select-none">Remember me</span>
                                </label>
                                <button
                                    type="button"
                                    className="text-sm font-semibold text-blue-600
                             hover:text-blue-700 transition-colors"
                                >
                                    Forgot Password?
                                </button>
                            </div>

                            {/* Sign In button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="relative w-full h-[52px] rounded-xl text-white font-semibold
                           text-[15px] flex items-center justify-center gap-2.5
                           transition-all duration-200 mt-2 overflow-hidden
                           disabled:opacity-70 disabled:cursor-not-allowed
                           hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)]
                           hover:-translate-y-0.5 active:translate-y-0"
                                style={{
                                    background: loading
                                        ? '#93C5FD'
                                        : 'linear-gradient(135deg, #1B3A6B 0%, #2563EB 100%)',
                                }}
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/40 border-t-white
                                    rounded-full animate-spin" />
                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                        </form>

                        {/* Help text */}
                        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                            <p className="text-[13px] text-gray-400 leading-relaxed">
                                Need help?{' '}
                                <span className="text-gray-500 font-medium">
                  Contact your system administrator for access.
                </span>
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </>
    )
}