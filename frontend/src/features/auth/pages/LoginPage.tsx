import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import {
    ArrowRight,
    Eye,
    EyeOff,
    Lock,
    Mail,
} from 'lucide-react'
import { toast } from 'sonner'

import { loginSchema, type LoginFormData } from '../validation/loginSchema'
import { authApi } from '../api/authApi'
import { tokenService } from '@/services/token.service'
import { useAuthStore } from '@/store/authStore'

import DentalAnimation from '@/assets/images/dental-animation.svg'
import DentalWaveBackground from '@/assets/images/dental_wave_background.svg'
import Logo from '@/assets/images/logo.svg'

/* =========================================================
   FALLBACK ILLUSTRATION
========================================================= */

function IllustrationFallback() {
    return (
        <svg
            viewBox="0 0 400 300"
            className="h-auto w-full max-w-[400px]"
            role="img"
            aria-label="Dental care illustration"
        >
            <circle
                cx="200"
                cy="150"
                r="105"
                fill="#E8F5F8"
            />

            <circle
                cx="200"
                cy="150"
                r="78"
                fill="#D5EEF3"
            />

            <path
                d="M150 145
                   C150 110 175 85 200 85
                   C225 85 250 110 250 145
                   C250 180 230 207 200 222
                   C170 207 150 180 150 145Z"
                fill="#FFFFFF"
                stroke="#087EA4"
                strokeWidth="4"
            />

            <path
                d="M175 150H225"
                stroke="#087EA4"
                strokeWidth="5"
                strokeLinecap="round"
            />

            <path
                d="M200 125V175"
                stroke="#087EA4"
                strokeWidth="5"
                strokeLinecap="round"
            />

            <circle
                cx="108"
                cy="100"
                r="5"
                fill="#087EA4"
            />

            <circle
                cx="292"
                cy="190"
                r="7"
                fill="#4DB5C9"
            />
        </svg>
    )
}

/* =========================================================
   LOGIN PAGE
========================================================= */

export default function LoginPage() {
    const navigate = useNavigate()
    const setUser = useAuthStore((state) => state.setUser)

    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [illustrationFailed, setIllustrationFailed] = useState(false)

    const rememberedEmail =
        localStorage.getItem('rememberedEmail') || ''

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: rememberedEmail,
            rememberMe: Boolean(rememberedEmail),
        },
    })

    /* =========================================================
       SUBMIT
    ========================================================= */

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true)

        try {
            const response = await authApi.login({
                email: data.email,
                password: data.password,
            })

            const {
                accessToken,
                refreshToken,
                email,
                fullName,
                role,
            } = response.data

            tokenService.setTokens(
                accessToken,
                refreshToken,
            )

            setUser({
                email,
                fullName,
                role,
            })

            if (data.rememberMe) {
                localStorage.setItem(
                    'rememberedEmail',
                    data.email,
                )
            } else {
                localStorage.removeItem('rememberedEmail')
            }

            toast.success(`Welcome back, ${fullName}!`)

            navigate('/')
        } catch (error: any) {
            const message =
                error?.response?.data?.error ||
                'Invalid email or password'

            toast.error(message)
        } finally {
            setIsLoading(false)
        }
    }

    /* =========================================================
       FORGOT PASSWORD
    ========================================================= */

    const handleForgotPassword = () => {
        toast.info('Forgot password flow coming soon.')
    }

    return (
        <main
            className="
                min-h-dvh
                w-full
                overflow-hidden
                bg-white
                text-slate-900
            "
        >
            <div
                className="
                    grid
                    min-h-dvh
                    w-full
                    lg:grid-cols-2
                "
            >
                {/* =====================================================
                    LEFT BRAND PANEL
                ===================================================== */}

                <section
                    className="
                        relative
                        hidden
                        min-h-dvh
                        overflow-hidden
                        bg-[#F7FAFB]
                        lg:flex
                        lg:flex-col
                    "
                    aria-label="DentaFlow introduction"
                >
                    {/* ---------------------------------------------
                        SUBTLE BRAND BACKGROUND
                    --------------------------------------------- */}

                    <div
                        className="
                            pointer-events-none
                            absolute
                            inset-0
                            overflow-hidden
                        "
                        aria-hidden="true"
                    >
                        {/* Soft top glow */}

                        <div
                            className="
                                absolute
                                -left-32
                                -top-32
                                h-[420px]
                                w-[420px]
                                rounded-full
                                bg-primary-100/50
                                blur-3xl
                            "
                        />

                        {/* Soft bottom glow */}

                        <div
                            className="
                                absolute
                                -bottom-40
                                -right-32
                                h-[420px]
                                w-[420px]
                                rounded-full
                                bg-primary-50
                                blur-3xl
                            "
                        />

                        {/* -----------------------------------------
                            DECORATIVE WAVE
                        ----------------------------------------- */}

                        <img
                            src={DentalWaveBackground}
                            alt=""
                            className="
                                pointer-events-none
                                absolute
                                -right-[12%]
                                top-1/2
                                h-[125%]
                                w-auto
                                max-w-none
                                -translate-y-1/2
                                opacity-[0.20]
                            "
                            aria-hidden="true"
                        />
                    </div>

                    {/* ---------------------------------------------
                        BRAND
                    --------------------------------------------- */}

                    <div
                        className="
                            relative
                            z-10
                            flex
                            items-center
                            px-10
                            pt-9
                            xl:px-14
                            xl:pt-10
                        "
                    >
                        <img
                            src={Logo}
                            alt="DentaFlow"
                            className="
                                h-10
                                w-auto
                                object-contain
                                xl:h-11
                            "
                        />
                    </div>

                    {/* ---------------------------------------------
                        MAIN ILLUSTRATION
                    --------------------------------------------- */}

                    <div
                        className="
                            relative
                            z-10
                            flex
                            min-h-0
                            flex-1
                            items-center
                            justify-center
                            px-10
                            pb-4
                            pt-2
                            xl:px-14
                        "
                    >
                        <div
                            className="
                                relative
                                flex
                                w-full
                                max-w-[460px]
                                items-center
                                justify-center
                            "
                        >
                            {/* Very subtle illustration glow */}

                            <div
                                className="
                                    pointer-events-none
                                    absolute
                                    left-1/2
                                    top-1/2
                                    h-[300px]
                                    w-[300px]
                                    -translate-x-1/2
                                    -translate-y-1/2
                                    rounded-full
                                    bg-primary-100/40
                                    blur-3xl
                                "
                                aria-hidden="true"
                            />

                            {illustrationFailed ? (
                                <IllustrationFallback />
                            ) : (
                                <img
                                    src={DentalAnimation}
                                    alt="Dental care illustration"
                                    className="
                                        relative
                                        z-10
                                        h-auto
                                        max-h-[440px]
                                        w-full
                                        max-w-[420px]
                                        object-contain
                                        drop-shadow-[0_18px_35px_rgba(8,126,164,0.08)]
                                        transition-transform
                                        duration-500
                                        ease-out
                                        hover:scale-[1.01]
                                        motion-reduce:transition-none
                                        motion-reduce:hover:scale-100
                                    "
                                    onError={() =>
                                        setIllustrationFailed(true)
                                    }
                                />
                            )}
                        </div>
                    </div>

                    {/* ---------------------------------------------
                        BRAND MESSAGE
                    --------------------------------------------- */}

                    <div
                        className="
                            relative
                            z-10
                            shrink-0
                            px-8
                            pb-10
                            text-center
                            xl:px-12
                            xl:pb-12
                        "
                    >
                        <h2
                            className="
                                text-[27px]
                                font-semibold
                                leading-[1.15]
                                tracking-[-0.035em]
                                text-slate-900
                                xl:text-[30px]
                            "
                        >
                            Smarter Dental Care,
                        </h2>

                        <p
                            className="
                                mt-1
                                text-[27px]
                                font-semibold
                                leading-[1.15]
                                tracking-[-0.035em]
                                text-primary
                                xl:text-[30px]
                            "
                        >
                            Better Every Day
                        </p>

                        {/* Small brand accent */}

                        <div
                            className="
                                mx-auto
                                mt-5
                                h-1
                                w-8
                                rounded-full
                                bg-primary
                            "
                            aria-hidden="true"
                        />
                    </div>
                </section>

                {/* =====================================================
                    RIGHT LOGIN PANEL
                ===================================================== */}

                <section
                    className="
                        relative
                        flex
                        min-h-dvh
                        w-full
                        items-center
                        justify-center
                        bg-white
                        px-5
                        py-8
                        sm:px-8
                        sm:py-10
                        lg:px-12
                        xl:px-16
                    "
                    aria-label="Login"
                >
                    {/* Mobile-only subtle background decoration */}

                    <div
                        className="
                            pointer-events-none
                            absolute
                            right-0
                            top-0
                            h-72
                            w-72
                            translate-x-1/3
                            -translate-y-1/3
                            rounded-full
                            bg-primary-50/60
                            blur-3xl
                            lg:hidden
                        "
                        aria-hidden="true"
                    />

                    {/* Login content */}

                    <div
                        className="
                            relative
                            z-10
                            w-full
                            max-w-[400px]
                            animate-fade-in
                            motion-reduce:animate-none
                        "
                    >
                        {/* =================================================
                            HEADER
                        ================================================= */}

                        <header className="text-center">
                            {/* Mobile logo */}

                            <div
                                className="
                                    mb-8
                                    flex
                                    justify-center
                                    lg:hidden
                                "
                            >
                                <img
                                    src={Logo}
                                    alt="DentaFlow"
                                    className="
                                        h-11
                                        w-auto
                                        object-contain
                                    "
                                />
                            </div>

                            <h1
                                className="
                                    text-[26px]
                                    font-semibold
                                    leading-tight
                                    tracking-[-0.03em]
                                    text-slate-900
                                    sm:text-[28px]
                                "
                            >
                                Welcome back
                            </h1>

                            <p
                                className="
                                    mx-auto
                                    mt-2.5
                                    max-w-[340px]
                                    text-[13px]
                                    leading-6
                                    text-slate-500
                                    sm:text-sm
                                "
                            >
                                Sign in to continue to your
                                DentaFlow dashboard.
                            </p>
                        </header>

                        {/* =================================================
                            FORM
                        ================================================= */}

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="
                                mt-8
                                w-full
                                sm:mt-9
                            "
                            noValidate
                            aria-label="Sign in form"
                        >
                            <div className="space-y-5">
                                {/* -----------------------------------------
                                    EMAIL
                                ----------------------------------------- */}

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="
                                            mb-2
                                            block
                                            text-[13px]
                                            font-medium
                                            text-slate-700
                                        "
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">
                                        <input
                                            {...register('email')}
                                            id="email"
                                            type="email"
                                            placeholder="Enter your email"
                                            autoComplete="email"
                                            autoFocus
                                            disabled={isLoading}
                                            aria-invalid={
                                                !!errors.email
                                            }
                                            aria-describedby={
                                                errors.email
                                                    ? 'email-error'
                                                    : undefined
                                            }
                                            className={`
                                                peer
                                                h-[50px]
                                                w-full
                                                rounded-[10px]
                                                border
                                                bg-white
                                                pl-11
                                                pr-4
                                                text-sm
                                                text-slate-800
                                                outline-none
                                                transition-all
                                                duration-200
                                                placeholder:text-slate-400
                                                disabled:cursor-not-allowed
                                                disabled:bg-slate-50
                                                disabled:opacity-70

                                                hover:border-slate-300

                                                focus:ring-4

                                                ${
                                                errors.email
                                                    ? `
                                                            border-red-400
                                                            focus:border-red-500
                                                            focus:ring-red-500/10
                                                        `
                                                    : `
                                                            border-slate-200
                                                            focus:border-primary
                                                            focus:ring-primary/10
                                                        `
                                            }
                                            `}
                                        />

                                        <Mail
                                            className={`
                                                pointer-events-none
                                                absolute
                                                left-3.5
                                                top-1/2
                                                h-[18px]
                                                w-[18px]
                                                -translate-y-1/2
                                                transition-colors
                                                duration-200

                                                ${
                                                errors.email
                                                    ? 'text-red-400'
                                                    : 'text-slate-400 peer-focus:text-primary'
                                            }
                                            `}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="mt-1.5 min-h-[18px]">
                                        {errors.email && (
                                            <p
                                                id="email-error"
                                                role="alert"
                                                className="
                                                    text-xs
                                                    font-medium
                                                    leading-[18px]
                                                    text-red-500
                                                "
                                            >
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* -----------------------------------------
                                    PASSWORD
                                ----------------------------------------- */}

                                <div>
                                    <div
                                        className="
                                            mb-2
                                            flex
                                            items-center
                                            justify-between
                                            gap-3
                                        "
                                    >
                                        <label
                                            htmlFor="password"
                                            className="
                                                text-[13px]
                                                font-medium
                                                text-slate-700
                                            "
                                        >
                                            Password
                                        </label>

                                        <button
                                            type="button"
                                            disabled={isLoading}
                                            onClick={
                                                handleForgotPassword
                                            }
                                            className="
                                                rounded-sm
                                                text-xs
                                                font-medium
                                                text-primary
                                                transition-colors
                                                duration-200
                                                hover:text-primary-dark
                                                hover:underline
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-primary
                                                focus-visible:ring-offset-2
                                                disabled:cursor-not-allowed
                                                disabled:opacity-50
                                                sm:text-[13px]
                                            "
                                        >
                                            Forgot password?
                                        </button>
                                    </div>

                                    <div className="relative">
                                        <input
                                            {...register('password')}
                                            id="password"
                                            type={
                                                showPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            disabled={isLoading}
                                            aria-invalid={
                                                !!errors.password
                                            }
                                            aria-describedby={
                                                errors.password
                                                    ? 'password-error'
                                                    : undefined
                                            }
                                            className={`
                                                peer
                                                h-[50px]
                                                w-full
                                                rounded-[10px]
                                                border
                                                bg-white
                                                pl-11
                                                pr-12
                                                text-sm
                                                text-slate-800
                                                outline-none
                                                transition-all
                                                duration-200
                                                placeholder:text-slate-400
                                                disabled:cursor-not-allowed
                                                disabled:bg-slate-50
                                                disabled:opacity-70

                                                hover:border-slate-300

                                                focus:ring-4

                                                ${
                                                errors.password
                                                    ? `
                                                            border-red-400
                                                            focus:border-red-500
                                                            focus:ring-red-500/10
                                                        `
                                                    : `
                                                            border-slate-200
                                                            focus:border-primary
                                                            focus:ring-primary/10
                                                        `
                                            }
                                            `}
                                        />

                                        <Lock
                                            className={`
                                                pointer-events-none
                                                absolute
                                                left-3.5
                                                top-1/2
                                                h-[18px]
                                                w-[18px]
                                                -translate-y-1/2
                                                transition-colors
                                                duration-200

                                                ${
                                                errors.password
                                                    ? 'text-red-400'
                                                    : 'text-slate-400 peer-focus:text-primary'
                                            }
                                            `}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />

                                        <button
                                            type="button"
                                            disabled={isLoading}
                                            onClick={() =>
                                                setShowPassword(
                                                    (previous) =>
                                                        !previous,
                                                )
                                            }
                                            aria-label={
                                                showPassword
                                                    ? 'Hide password'
                                                    : 'Show password'
                                            }
                                            aria-pressed={
                                                showPassword
                                            }
                                            className="
                                                absolute
                                                right-2
                                                top-1/2
                                                flex
                                                h-9
                                                w-9
                                                -translate-y-1/2
                                                items-center
                                                justify-center
                                                rounded-lg
                                                text-slate-400
                                                transition-colors
                                                duration-200
                                                hover:bg-slate-50
                                                hover:text-slate-600
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-primary
                                                focus-visible:ring-offset-1
                                                disabled:cursor-not-allowed
                                                disabled:opacity-50
                                            "
                                        >
                                            {showPassword ? (
                                                <EyeOff
                                                    className="h-[18px] w-[18px]"
                                                    strokeWidth={1.8}
                                                />
                                            ) : (
                                                <Eye
                                                    className="h-[18px] w-[18px]"
                                                    strokeWidth={1.8}
                                                />
                                            )}
                                        </button>
                                    </div>

                                    <div className="mt-1.5 min-h-[18px]">
                                        {errors.password && (
                                            <p
                                                id="password-error"
                                                role="alert"
                                                className="
                                                    text-xs
                                                    font-medium
                                                    leading-[18px]
                                                    text-red-500
                                                "
                                            >
                                                {
                                                    errors.password
                                                        .message
                                                }
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* =================================================
                                REMEMBER ME
                            ================================================= */}

                            <div className="mt-3.5 flex items-center">
                                <label
                                    htmlFor="rememberMe"
                                    className="
                                        flex
                                        cursor-pointer
                                        select-none
                                        items-center
                                        gap-2.5
                                        text-[13px]
                                        text-slate-500
                                        transition-colors
                                        duration-200
                                        hover:text-slate-700
                                    "
                                >
                                    <input
                                        {...register('rememberMe')}
                                        id="rememberMe"
                                        type="checkbox"
                                        disabled={isLoading}
                                        className="
                                            h-4
                                            w-4
                                            shrink-0
                                            cursor-pointer
                                            rounded-[4px]
                                            border-slate-300
                                            accent-primary
                                            focus:ring-2
                                            focus:ring-primary/20
                                            focus:ring-offset-1
                                            disabled:cursor-not-allowed
                                            disabled:opacity-60
                                        "
                                    />

                                    <span>
                                        Remember me on this device
                                    </span>
                                </label>
                            </div>

                            {/* =================================================
                                SIGN IN BUTTON
                            ================================================= */}

                            <button
                                type="submit"
                                disabled={isLoading}
                                aria-disabled={isLoading}
                                aria-busy={isLoading}
                                className="
                                    group
                                    mt-6
                                    flex
                                    h-[50px]
                                    w-full
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-[10px]
                                    bg-primary
                                    px-5
                                    text-sm
                                    font-semibold
                                    text-white
                                    shadow-sm
                                    shadow-primary/15
                                    transition-all
                                    duration-200
                                    hover:bg-primary-dark
                                    hover:shadow-md
                                    active:scale-[0.99]
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-primary
                                    focus-visible:ring-offset-2
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60
                                    disabled:hover:bg-primary
                                    disabled:hover:shadow-sm
                                "
                            >
                                {isLoading ? (
                                    <>
                                        <span
                                            className="
                                                h-[18px]
                                                w-[18px]
                                                animate-spin
                                                rounded-full
                                                border-2
                                                border-white/30
                                                border-t-white
                                                motion-reduce:animate-none
                                            "
                                            aria-hidden="true"
                                        />

                                        <span>
                                            Signing in...
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <span>
                                            Sign in
                                        </span>

                                        <span
                                            className="
                                                flex
                                                h-7
                                                w-7
                                                items-center
                                                justify-center
                                                rounded-full
                                                bg-white/10
                                                transition-transform
                                                duration-200
                                                group-hover:translate-x-0.5
                                                motion-reduce:transform-none
                                            "
                                            aria-hidden="true"
                                        >
                                            <ArrowRight
                                                className="h-4 w-4"
                                                strokeWidth={2}
                                            />
                                        </span>
                                    </>
                                )}
                            </button>

                            {/* Screen reader status */}

                            <div
                                className="sr-only"
                                aria-live="polite"
                                aria-atomic="true"
                            >
                                {isLoading
                                    ? 'Signing in, please wait.'
                                    : ''}
                            </div>
                        </form>

                        {/* =================================================
                            HELP
                        ================================================= */}

                        <div
                            className="
                                mt-8
                                text-center
                            "
                        >
                            <p
                                className="
                                    text-xs
                                    text-slate-400
                                "
                            >
                                Need help signing in?
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-xs
                                    font-medium
                                    text-slate-500
                                "
                            >
                                Contact your clinic administrator.
                            </p>
                        </div>

                        {/* =================================================
                            COPYRIGHT
                        ================================================= */}

                        <p
                            className="
                                mt-6
                                text-center
                                text-[11px]
                                tracking-[0.01em]
                                text-slate-300
                            "
                        >
                            © 2026 DentaFlow
                        </p>
                    </div>
                </section>
            </div>
        </main>
    )
}