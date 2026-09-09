import {
    useEffect,
    useRef,
    useState,
    type ElementType,
} from 'react';

import {
    ChevronDown,
    LogOut,
    User,
} from 'lucide-react';

import {
    useNavigate,
} from 'react-router-dom';

import { toast } from 'sonner';

import { useAuthStore } from '@/store/authStore';
import { tokenService } from '@/services/token.service';
import { authApi } from '@/features/auth/api/authApi';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';

// =========================================================
// HELPERS
// =========================================================

function getInitials(fullName?: string | null) {
    return (
        fullName
            ?.split(' ')
            .filter(Boolean)
            .map((name) => name[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'U'
    );
}

function getRoleLabel(role?: string | null) {
    return (
        {
            ADMIN: 'Administrator',
            RECEPTIONIST: 'Receptionist',
            DENTIST: 'Dentist',
        }[role ?? ''] ?? 'User'
    );
}

// =========================================================
// PROFILE
// =========================================================

export default function Profile() {
    const navigate = useNavigate();

    const {
        user,
        clearAuth,
    } = useAuthStore();

    // =====================================================
    // STATE
    // =====================================================

    const [dropdownOpen, setDropdownOpen] =
        useState(false);

    const [isLoggingOut, setIsLoggingOut] =
        useState(false);

    // =====================================================
    // REFS
    // =====================================================

    const profileRef =
        useRef<HTMLDivElement>(null);

    // =====================================================
    // USER DATA
    // =====================================================

    const initials = getInitials(
        user?.fullName
    );

    const roleLabel = getRoleLabel(
        user?.role
    );

    // =========================================================
    // CLOSE DROPDOWN WHEN CLICKING OUTSIDE
    // =========================================================

    useEffect(() => {
        function handleClick(event: MouseEvent) {
            const target =
                event.target as Node;

            if (
                profileRef.current &&
                !profileRef.current.contains(target)
            ) {
                setDropdownOpen(false);
            }
        }

        document.addEventListener(
            'mousedown',
            handleClick
        );

        return () => {
            document.removeEventListener(
                'mousedown',
                handleClick
            );
        };
    }, []);

    // =========================================================
    // ESCAPE KEY
    // =========================================================

    useEffect(() => {
        if (!dropdownOpen) {
            return;
        }

        function handleKeyDown(
            event: KeyboardEvent
        ) {
            if (event.key === 'Escape') {
                setDropdownOpen(false);
            }
        }

        document.addEventListener(
            'keydown',
            handleKeyDown
        );

        return () => {
            document.removeEventListener(
                'keydown',
                handleKeyDown
            );
        };
    }, [dropdownOpen]);

    // =========================================================
    // MY PROFILE
    // =========================================================

    const handleProfile = () => {
        setDropdownOpen(false);

        navigate(
            ROUTES.SETTINGS
        );
    };

    // =========================================================
    // LOGOUT
    // =========================================================

    const handleLogout = async () => {
        setIsLoggingOut(true);
        setDropdownOpen(false);

        try {
            const refreshToken =
                tokenService.getRefreshToken();

            if (refreshToken) {
                await authApi.logout(
                    refreshToken
                );
            }
        } catch {
            // Continue logout even if
            // server-side logout fails.
        } finally {
            tokenService.clearTokens();
            clearAuth();

            toast.success(
                'Logged out successfully'
            );

            setIsLoggingOut(false);

            navigate(
                ROUTES.LOGIN,
                {
                    replace: true,
                }
            );
        }
    };

    // =========================================================
    // RENDER
    // =========================================================

    return (
        <div
            ref={profileRef}
            className="relative"
        >
            {/* =================================================
                PROFILE TRIGGER
            ================================================= */}

            <button
                type="button"
                onClick={() => {
                    setDropdownOpen(
                        (prev) => !prev
                    );
                }}
                aria-label="Open user menu"
                aria-haspopup="menu"
                aria-expanded={
                    dropdownOpen
                }
                className="
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    p-1
                    transition-all
                    duration-150
                    hover:bg-slate-50
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-sky-500/40
                    focus-visible:ring-offset-1
                    active:scale-[0.98]
                    sm:px-1.5
                    sm:py-1
                "
            >
                {/* =================================================
                    AVATAR
                ================================================= */}

                <div
                    className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-gradient-to-br
                        from-sky-400
                        to-sky-600
                        text-[10px]
                        font-bold
                        text-white
                        shadow-sm
                        shadow-sky-500/15
                    "
                >
                    {initials}
                </div>

                {/* =================================================
                    USER INFORMATION

                    Hidden on smaller screens.
                ================================================= */}

                <div
                    className="
                        hidden
                        min-w-0
                        text-left
                        md:block
                    "
                >
                    <p
                        className="
                            max-w-[140px]
                            truncate
                            text-[12px]
                            font-semibold
                            leading-tight
                            text-slate-800
                        "
                    >
                        {user?.fullName ??
                            'User'}
                    </p>

                    <p
                        className="
                            mt-0.5
                            text-[10px]
                            leading-tight
                            text-slate-400
                        "
                    >
                        {roleLabel}
                    </p>
                </div>

                {/* =================================================
                    CHEVRON
                ================================================= */}

                <ChevronDown
                    className={cn(
                        `
                            hidden
                            h-3.5
                            w-3.5
                            text-slate-400
                            transition-transform
                            duration-150
                            md:block
                        `,
                        dropdownOpen &&
                        'rotate-180'
                    )}
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            </button>

            {/* =================================================
                USER DROPDOWN
            ================================================= */}

            {dropdownOpen && (
                <div
                    role="menu"
                    aria-label="User menu"
                    className="
                        absolute
                        right-0
                        top-full
                        z-50
                        mt-2
                        w-[260px]
                        overflow-hidden
                        rounded-2xl
                        border
                        border-slate-200/80
                        bg-white
                        p-1.5
                        shadow-xl
                        shadow-slate-900/10
                        animate-fade-in
                    "
                >
                    {/* =================================================
                        PROFILE HEADER
                    ================================================= */}

                    <div
                        className="
                            border-b
                            border-slate-100
                            px-3
                            py-3
                        "
                    >
                        <div
                            className="
                                flex
                                items-center
                                gap-3
                            "
                        >
                            {/* Avatar */}

                            <div
                                className="
                                    flex
                                    h-10
                                    w-10
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-gradient-to-br
                                    from-sky-400
                                    to-sky-600
                                    text-[11px]
                                    font-bold
                                    text-white
                                    shadow-sm
                                    shadow-sky-500/10
                                "
                            >
                                {initials}
                            </div>

                            {/* Name + Email */}

                            <div
                                className="
                                    min-w-0
                                    flex-1
                                "
                            >
                                <p
                                    className="
                                        truncate
                                        text-[13px]
                                        font-semibold
                                        text-slate-800
                                    "
                                >
                                    {user?.fullName ??
                                        'User'}
                                </p>

                                <p
                                    className="
                                        mt-0.5
                                        truncate
                                        text-[11px]
                                        text-slate-400
                                    "
                                >
                                    {user?.email ??
                                        ''}
                                </p>
                            </div>
                        </div>

                        {/* =================================================
                            ROLE + ONLINE STATUS
                        ================================================= */}

                        <div
                            className="
                                mt-3
                                flex
                                items-center
                                gap-2
                            "
                        >
                            {/* Role */}

                            <span
                                className="
                                    inline-flex
                                    items-center
                                    rounded-full
                                    bg-sky-50
                                    px-2.5
                                    py-1
                                    text-[10px]
                                    font-semibold
                                    text-sky-600
                                "
                            >
                                {roleLabel}
                            </span>

                            {/* Online */}

                            <span
                                className="
                                    inline-flex
                                    items-center
                                    gap-1
                                    text-[10px]
                                    font-medium
                                    text-emerald-600
                                "
                            >
                                <span
                                    className="
                                        h-1.5
                                        w-1.5
                                        rounded-full
                                        bg-emerald-500
                                    "
                                />

                                Online
                            </span>
                        </div>
                    </div>

                    {/* =================================================
                        MENU ITEMS
                    ================================================= */}

                    <div className="pt-1">
                        {/* My Profile */}

                        <ProfileMenuItem
                            icon={User}
                            label="My Profile"
                            onClick={
                                handleProfile
                            }
                        />

                        {/* Divider */}

                        <div
                            className="
                                my-1.5
                                border-t
                                border-slate-100
                            "
                        />

                        {/* =================================================
                            LOGOUT
                        ================================================= */}

                        <button
                            type="button"
                            role="menuitem"
                            onClick={
                                handleLogout
                            }
                            disabled={
                                isLoggingOut
                            }
                            className="
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-xl
                                px-3
                                py-2.5
                                text-left
                                text-[12px]
                                font-medium
                                text-red-500
                                transition-all
                                duration-150
                                hover:bg-red-50
                                hover:text-red-600
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-red-400/40
                                active:scale-[0.99]
                                disabled:cursor-not-allowed
                                disabled:opacity-60
                            "
                        >
                            <LogOut
                                className="h-4 w-4"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />

                            <span>
                                {isLoggingOut
                                    ? 'Logging out...'
                                    : 'Logout'}
                            </span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// =========================================================
// PROFILE MENU ITEM
// =========================================================

function ProfileMenuItem({
                             icon: Icon,
                             label,
                             onClick,
                         }: {
    icon: ElementType;
    label: string;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            role="menuitem"
            onClick={onClick}
            className="
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                px-3
                py-2.5
                text-left
                text-[12px]
                font-medium
                text-slate-600
                transition-all
                duration-150
                hover:bg-slate-50
                hover:text-slate-800
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-sky-500/30
                active:scale-[0.99]
            "
        >
            <Icon
                className="
                    h-4
                    w-4
                    shrink-0
                    text-slate-400
                    transition-colors
                    duration-150
                "
                strokeWidth={1.8}
                aria-hidden="true"
            />

            <span>{label}</span>
        </button>
    );
}