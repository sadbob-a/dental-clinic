/* frontend/src/features/auth/pages/LoginPage.tsx */

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'

import { loginSchema, type LoginFormData } from '../validation/loginSchema'
import { authApi } from '../api/authApi'
import { tokenService } from '@/services/token.service'
import { useAuthStore } from '@/store/authStore'

import DentalAnimation from '@/assets/images/dental-animation.svg'
import DentalWaveBackground from '@/assets/images/dental_wave_background.svg'

export default function LoginPage() {
    const navigate = useNavigate()
    const setUser = useAuthStore((s) => s.setUser)

    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            rememberMe: false,
        },
    })

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true)

        try {
            const res = await authApi.login({
                email: data.email,
                password: data.password,
            })

            const {
                accessToken,
                refreshToken,
                email,
                fullName,
                role,
            } = res.data

            tokenService.setTokens(accessToken, refreshToken)

            setUser({
                email,
                fullName,
                role,
            })

            toast.success(`Welcome back, ${fullName}!`)
            navigate('/')
        } catch (err: any) {
            const msg =
                err?.response?.data?.error ||
                'Invalid email or password'

            toast.error(msg)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main
            className="
                relative
                h-dvh
                w-full
                overflow-hidden
            "
        >
            {/* =========================================================
                FULL-SCREEN DENTAL WAVE BACKGROUND
            ========================================================= */}
            <div
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    z-0
                    overflow-hidden
                "
                aria-hidden="true"
            >
                <img
                    src={DentalWaveBackground}
                    alt=""
                    className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        object-cover
                        scale-x-[-1]
                    "
                />
            </div>

            {/* =========================================================
                MAIN CONTENT
            ========================================================= */}
            <div
                className="
                    relative
                    z-10
                    flex
                    h-full
                    w-full
                    flex-col
                    lg:flex-row
                "
            >
                {/* =====================================================
                    LEFT PANEL
                ===================================================== */}
                <section
                    className="
                        relative
                        hidden
                        h-full
                        min-h-0
                        flex-col
                        overflow-hidden
                        bg-transparent
                        lg:flex
                        lg:w-1/2
                    "
                    aria-label="DentaFlow introduction"
                >
                    {/* SUBTLE BACKGROUND GLOW */}
                    <div
                        className="
                            pointer-events-none
                            absolute
                            -top-40
                            left-1/2
                            h-[500px]
                            w-[500px]
                            -translate-x-1/2
                            rounded-full
                            bg-sky-50/30
                            blur-3xl
                            xl:h-[600px]
                            xl:w-[600px]
                        "
                    />

                    {/* DENTAL ILLUSTRATION */}
                    <div
                        className="
                            relative
                            z-10
                            flex
                            min-h-0
                            flex-1
                            items-center
                            justify-center
                            px-8
                            pb-0
                            pt-4
                            xl:px-14
                        "
                    >
                        <img
                            src={DentalAnimation}
                            alt="Dental care illustration"
                            className="
                                h-auto
                                max-h-full
                                w-full
                                max-w-[440px]
                                object-contain
                                drop-shadow-sm
                                transition-transform
                                duration-500
                                ease-out
                                hover:scale-[1.01]
                                xl:max-w-[530px]
                                motion-reduce:transform-none
                            "
                        />
                    </div>

                    {/* BOTTOM TITLE */}
                    <div
                        className="
                            relative
                            z-10
                            shrink-0
                            -mt-3
                            flex
                            flex-col
                            items-center
                            px-6
                            pb-7
                            text-center
                            xl:px-8
                            xl:pb-8
                        "
                    >
                        <h2
                            className="
                                text-[26px]
                                font-bold
                                leading-[1.12]
                                tracking-[-0.03em]
                                text-slate-900
                                xl:text-[32px]
                            "
                        >
                            Smarter Dental Care,
                        </h2>

                        <h2
                            className="
                                text-[26px]
                                font-bold
                                leading-[1.12]
                                tracking-[-0.03em]
                                text-sky-500
                                xl:text-[32px]
                            "
                        >
                            Better Every Day
                        </h2>

                        {/* SLIDER INDICATORS */}
                        <div
                            className="
                                mt-4
                                flex
                                items-center
                                gap-2
                                xl:mt-5
                            "
                            aria-label="Slide 1 of 3"
                        >
                            <span
                                className="
                                    h-2.5
                                    w-6
                                    rounded-full
                                    bg-sky-500
                                    shadow-sm
                                "
                            />

                            <span
                                className="
                                    h-2
                                    w-2
                                    rounded-full
                                    bg-slate-300
                                "
                            />

                            <span
                                className="
                                    h-2
                                    w-2
                                    rounded-full
                                    bg-slate-300
                                "
                            />
                        </div>
                    </div>
                </section>

                {/* =====================================================
                    RIGHT PANEL
                ===================================================== */}
                <section
                    className="
                        relative
                        flex
                        h-full
                        min-h-0
                        w-full
                        flex-col
                        items-center
                        justify-center
                        overflow-hidden
                        bg-transparent
                        px-4
                        py-4
                        sm:px-6
                        sm:py-6
                        md:px-8
                        lg:w-1/2
                        lg:px-12
                        lg:py-8
                    "
                    aria-label="Login"
                >
                    {/* =================================================
                        LOGIN CONTENT
                    ================================================= */}
                    <div
                        className="
                            relative
                            z-10
                            flex
                            w-full
                            max-w-[420px]
                            flex-col
                            items-center
                            animate-fade-in
                            motion-reduce:animate-none
                        "
                    >
                        {/* LOGIN ICON */}
                        <div
                            className="
                                mb-5
                                flex
                                h-[56px]
                                w-[56px]
                                shrink-0
                                items-center
                                justify-center
                                rounded-[18px]
                                border
                                border-sky-100/80
                                bg-white/70
                                shadow-sm
                                backdrop-blur-md
                                transition-all
                                duration-300
                                hover:-translate-y-0.5
                                hover:shadow-md
                                sm:mb-6
                                sm:h-[62px]
                                sm:w-[62px]
                                sm:rounded-[20px]
                                motion-reduce:transform-none
                            "
                        >
                            <div
                                className="
                                    flex
                                    h-[38px]
                                    w-[38px]
                                    items-center
                                    justify-center
                                    rounded-[12px]
                                    bg-sky-50
                                    sm:h-[42px]
                                    sm:w-[42px]
                                    sm:rounded-[14px]
                                "
                            >
                                <Lock
                                    className="
                                        h-5
                                        w-5
                                        text-sky-500
                                        sm:h-[22px]
                                        sm:w-[22px]
                                    "
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                            </div>
                        </div>

                        {/* =================================================
                            HEADING
                        ================================================= */}
                        <div className="w-full text-center">
                            <h1
                                className="
                                    text-[28px]
                                    font-bold
                                    leading-tight
                                    tracking-[-0.03em]
                                    text-slate-900
                                    sm:text-[32px]
                                    md:text-[34px]
                                "
                            >
                                Welcome back
                            </h1>

                            <p
                                className="
                                    mx-auto
                                    mt-2
                                    max-w-[340px]
                                    px-2
                                    text-[13px]
                                    leading-6
                                    text-slate-500
                                    sm:px-0
                                    sm:text-[14px]
                                "
                            >
                                Sign in to continue to your DentaFlow dashboard.
                            </p>
                        </div>

                        {/* =================================================
                            FORM
                        ================================================= */}
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="
                                mt-6
                                w-full
                                sm:mt-7
                            "
                            noValidate
                            aria-label="Sign in form"
                        >
                            {/* FORM FIELDS */}
                            <div className="space-y-3.5 sm:space-y-4">

                                {/* =========================================
                                    EMAIL
                                ========================================= */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="
                                            mb-2
                                            block
                                            text-[13px]
                                            font-medium
                                            text-slate-600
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
                                            disabled={isLoading}
                                            aria-invalid={!!errors.email}
                                            aria-describedby={
                                                errors.email
                                                    ? 'email-error'
                                                    : undefined
                                            }
                                            className={`
                                                peer
                                                h-[50px]
                                                w-full
                                                rounded-xl
                                                border
                                                bg-white/90
                                                pl-11
                                                pr-4
                                                text-[14px]
                                                text-slate-700
                                                shadow-sm
                                                outline-none
                                                transition-all
                                                duration-200
                                                placeholder:text-slate-400
                                                hover:border-slate-300
                                                hover:shadow
                                                focus:bg-white
                                                disabled:cursor-not-allowed
                                                disabled:opacity-70
                                                ${
                                                errors.email
                                                    ? `
                                                            border-red-400
                                                            hover:border-red-400
                                                            focus:border-red-500
                                                            focus:ring-4
                                                            focus:ring-red-500/10
                                                        `
                                                    : `
                                                            border-slate-200
                                                            focus:border-sky-500
                                                            focus:ring-4
                                                            focus:ring-sky-500/10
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
                                                z-10
                                                h-[18px]
                                                w-[18px]
                                                -translate-y-1/2
                                                transition-all
                                                duration-200
                                                ${
                                                errors.email
                                                    ? 'text-red-400'
                                                    : `
                                                            text-slate-400
                                                            peer-focus:scale-105
                                                            peer-focus:text-sky-500
                                                        `
                                            }
                                            `}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    {/* RESERVED ERROR SPACE */}
                                    <div
                                        className="
                                            mt-1.5
                                            min-h-[18px]
                                        "
                                    >
                                        {errors.email && (
                                            <p
                                                id="email-error"
                                                role="alert"
                                                className="
                                                    text-[12px]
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

                                {/* =========================================
                                    PASSWORD
                                ========================================= */}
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
                                                shrink-0
                                                text-[13px]
                                                font-medium
                                                text-slate-600
                                            "
                                        >
                                            Password
                                        </label>

                                        <button
                                            type="button"
                                            disabled={isLoading}
                                            className="
                                                shrink-0
                                                rounded-sm
                                                text-[12px]
                                                font-medium
                                                text-sky-600
                                                transition-colors
                                                duration-200
                                                hover:text-sky-700
                                                hover:underline
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-sky-500
                                                focus-visible:ring-offset-2
                                                disabled:cursor-not-allowed
                                                disabled:opacity-60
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
                                            aria-invalid={!!errors.password}
                                            aria-describedby={
                                                errors.password
                                                    ? 'password-error'
                                                    : undefined
                                            }
                                            className={`
                                                peer
                                                h-[50px]
                                                w-full
                                                rounded-xl
                                                border
                                                bg-white/90
                                                pl-11
                                                pr-12
                                                text-[14px]
                                                text-slate-700
                                                shadow-sm
                                                outline-none
                                                transition-all
                                                duration-200
                                                placeholder:text-slate-400
                                                hover:border-slate-300
                                                hover:shadow
                                                focus:bg-white
                                                disabled:cursor-not-allowed
                                                disabled:opacity-70
                                                ${
                                                errors.password
                                                    ? `
                                                            border-red-400
                                                            hover:border-red-400
                                                            focus:border-red-500
                                                            focus:ring-4
                                                            focus:ring-red-500/10
                                                        `
                                                    : `
                                                            border-slate-200
                                                            focus:border-sky-500
                                                            focus:ring-4
                                                            focus:ring-sky-500/10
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
                                                z-10
                                                h-[18px]
                                                w-[18px]
                                                -translate-y-1/2
                                                transition-all
                                                duration-200
                                                ${
                                                errors.password
                                                    ? 'text-red-400'
                                                    : `
                                                            text-slate-400
                                                            peer-focus:scale-105
                                                            peer-focus:text-sky-500
                                                        `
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
                                                    (prev) => !prev
                                                )
                                            }
                                            aria-label={
                                                showPassword
                                                    ? 'Hide password'
                                                    : 'Show password'
                                            }
                                            aria-pressed={showPassword}
                                            className="
                                                absolute
                                                right-3
                                                top-1/2
                                                z-10
                                                flex
                                                h-9
                                                w-9
                                                -translate-y-1/2
                                                items-center
                                                justify-center
                                                rounded-lg
                                                text-slate-400
                                                transition-all
                                                duration-200
                                                hover:bg-slate-100
                                                hover:text-slate-600
                                                active:scale-95
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-sky-500
                                                focus-visible:ring-offset-1
                                                disabled:cursor-not-allowed
                                                disabled:opacity-50
                                            "
                                        >
                                            {showPassword ? (
                                                <EyeOff
                                                    className="
                                                        h-[18px]
                                                        w-[18px]
                                                    "
                                                    strokeWidth={1.8}
                                                    aria-hidden="true"
                                                />
                                            ) : (
                                                <Eye
                                                    className="
                                                        h-[18px]
                                                        w-[18px]
                                                    "
                                                    strokeWidth={1.8}
                                                    aria-hidden="true"
                                                />
                                            )}
                                        </button>
                                    </div>

                                    {/* RESERVED ERROR SPACE */}
                                    <div
                                        className="
                                            mt-1.5
                                            min-h-[18px]
                                        "
                                    >
                                        {errors.password && (
                                            <p
                                                id="password-error"
                                                role="alert"
                                                className="
                                                    text-[12px]
                                                    font-medium
                                                    leading-[18px]
                                                    text-red-500
                                                "
                                            >
                                                {errors.password.message}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* =============================================
                                REMEMBER ME
                            ============================================= */}
                            <div
                                className="
                                    mt-4
                                    flex
                                    items-center
                                    gap-2.5
                                "
                            >
                                <input
                                    {...register('rememberMe')}
                                    id="rememberMe"
                                    type="checkbox"
                                    disabled={isLoading}
                                    className="
                                        h-[17px]
                                        w-[17px]
                                        shrink-0
                                        cursor-pointer
                                        rounded-[5px]
                                        border-slate-300
                                        text-sky-500
                                        transition-all
                                        duration-200
                                        focus:ring-2
                                        focus:ring-sky-500/20
                                        focus:ring-offset-1
                                        disabled:cursor-not-allowed
                                        disabled:opacity-60
                                    "
                                />

                                <label
                                    htmlFor="rememberMe"
                                    className="
                                        cursor-pointer
                                        select-none
                                        text-[12px]
                                        text-slate-500
                                        transition-colors
                                        duration-200
                                        hover:text-slate-700
                                        sm:text-[13px]
                                    "
                                >
                                    Remember me on this device
                                </label>
                            </div>

                            {/* =============================================
                                SIGN IN BUTTON
                            ============================================= */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                aria-disabled={isLoading}
                                aria-busy={isLoading}
                                className="
                                    group
                                    mt-6
                                    flex
                                    h-[52px]
                                    w-full
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    bg-gradient-to-r
                                    from-sky-500
                                    to-sky-600
                                    text-[14px]
                                    font-semibold
                                    text-white
                                    shadow-md
                                    shadow-sky-500/20
                                    transition-all
                                    duration-200
                                    hover:-translate-y-0.5
                                    hover:from-sky-600
                                    hover:to-sky-700
                                    hover:shadow-lg
                                    hover:shadow-sky-500/25
                                    active:translate-y-0
                                    active:scale-[0.99]
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-sky-500
                                    focus-visible:ring-offset-2
                                    disabled:cursor-not-allowed
                                    disabled:transform-none
                                    disabled:opacity-70
                                    disabled:hover:shadow-md
                                    sm:mt-7
                                    sm:h-[54px]
                                    motion-reduce:transform-none
                                "
                            >
                                {isLoading ? (
                                    <>
                                        <span
                                            className="
                                                h-5
                                                w-5
                                                animate-spin
                                                rounded-full
                                                border-2
                                                border-white/30
                                                border-t-white
                                                motion-reduce:animate-none
                                            "
                                            aria-hidden="true"
                                        />

                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Sign in</span>

                                        <span
                                            className="
                                                ml-1
                                                flex
                                                h-8
                                                w-8
                                                items-center
                                                justify-center
                                                rounded-full
                                                bg-white/15
                                                transition-all
                                                duration-200
                                                group-hover:translate-x-0.5
                                                group-hover:bg-white/20
                                                motion-reduce:transform-none
                                            "
                                        >
                                            <ArrowRight
                                                className="
                                                    h-[17px]
                                                    w-[17px]
                                                "
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </>
                                )}
                            </button>

                            {/* SCREEN READER LOGIN STATUS */}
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
                            HELP FOOTER
                        ================================================= */}
                        <div
                            className="
                                mt-6
                                w-full
                                border-t
                                border-slate-200/70
                                pt-4
                                text-center
                                sm:mt-7
                                sm:pt-5
                            "
                        >
                            <p
                                className="
                                    text-[12px]
                                    text-slate-400
                                "
                            >
                                Need help signing in?
                            </p>

                            <p
                                className="
                                    mt-1.5
                                    text-[12px]
                                    font-medium
                                    text-slate-500
                                    sm:text-[13px]
                                "
                            >
                                Contact your clinic administrator.
                            </p>
                        </div>

                        {/* COPYRIGHT */}
                        <p
                            className="
                                mt-4
                                pb-1
                                text-[11px]
                                tracking-[0.01em]
                                text-slate-300
                                sm:mt-5
                                sm:text-[12px]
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