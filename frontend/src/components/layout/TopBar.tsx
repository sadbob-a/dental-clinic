import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type ElementType,
} from 'react';

import {
    Search,
    Bell,
    ChevronDown,
    User,
    Settings,
    LogOut,
    Menu,
    Command,
    CalendarDays,
    CircleCheck,
    Info,
    X,
} from 'lucide-react';

import {
    useNavigate,
    useLocation,
} from 'react-router-dom';

import { toast } from 'sonner';

import { useAuthStore } from '@/store/authStore';
import { tokenService } from '@/services/token.service';
import { authApi } from '@/features/auth/api/authApi';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';

// =========================================================
// PROPS
// =========================================================

interface TopBarProps {
    onOpenMobileSidebar: () => void;
}

// =========================================================
// PAGE TITLE MAP
// =========================================================

const pageTitleMap: Record<string, string> = {
    [ROUTES.DASHBOARD]: 'Dashboard',
    [ROUTES.APPOINTMENTS]: 'Appointments',
    [ROUTES.PATIENTS]: 'Patients',
    [ROUTES.TREATMENTS]: 'Treatments',
    [ROUTES.BILLING]: 'Billing',
    [ROUTES.REPORTS]: 'Reports',
    [ROUTES.USERS]: 'Staff Management',
    [ROUTES.AUDIT]: 'Audit Logs',
    [ROUTES.SETTINGS]: 'Settings',
};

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
// TOP BAR
// =========================================================

export default function TopBar({
                                   onOpenMobileSidebar,
                               }: TopBarProps) {
    const navigate = useNavigate();
    const location = useLocation();

    const { user, clearAuth } = useAuthStore();

    // =====================================================
    // STATE
    // =====================================================

    const [dropdownOpen, setDropdownOpen] =
        useState(false);

    const [notificationsOpen, setNotificationsOpen] =
        useState(false);

    const [searchOpen, setSearchOpen] =
        useState(false);

    const [searchQuery, setSearchQuery] =
        useState('');

    const [isLoggingOut, setIsLoggingOut] =
        useState(false);

    // =====================================================
    // REFS
    // =====================================================

    const dropdownRef =
        useRef<HTMLDivElement>(null);

    const notificationsRef =
        useRef<HTMLDivElement>(null);

    const searchInputRef =
        useRef<HTMLInputElement>(null);

    const searchModalRef =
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

    // =====================================================
    // CURRENT PAGE
    // =====================================================

    const currentPageTitle =
        pageTitleMap[location.pathname] ||
        'DentaFlow';

    // =========================================================
    // CLOSE POPOVERS WHEN CLICKING OUTSIDE
    // =========================================================

    useEffect(() => {
        function handleClick(event: MouseEvent) {
            const target =
                event.target as Node;

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(target)
            ) {
                setDropdownOpen(false);
            }

            if (
                notificationsRef.current &&
                !notificationsRef.current.contains(target)
            ) {
                setNotificationsOpen(false);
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
    // KEYBOARD SHORTCUTS
    // CMD / CTRL + K
    // ESCAPE
    // =========================================================

    useEffect(() => {
        function handleKeyDown(
            event: KeyboardEvent
        ) {
            const isSearchShortcut =
                (event.metaKey ||
                    event.ctrlKey) &&
                event.key.toLowerCase() === 'k';

            if (isSearchShortcut) {
                event.preventDefault();

                setSearchOpen(true);

                window.setTimeout(() => {
                    searchInputRef.current?.focus();
                }, 0);
            }

            if (event.key === 'Escape') {
                setSearchOpen(false);
                setDropdownOpen(false);
                setNotificationsOpen(false);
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
    }, []);

    // =========================================================
    // SEARCH DIALOG
    //
    // Focus trap + body scroll lock
    // =========================================================

    useEffect(() => {
        if (!searchOpen) {
            return;
        }

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        const modal =
            searchModalRef.current;

        const focusableElements =
            modal?.querySelectorAll<HTMLElement>(
                'button, input, [href], select, textarea, [tabindex]:not([tabindex="-1"])'
            );

        const firstElement =
            focusableElements?.[0];

        const lastElement =
            focusableElements?.[
            focusableElements.length - 1
                ];

        const handleKeyDown = (
            event: KeyboardEvent
        ) => {
            if (event.key !== 'Tab') {
                return;
            }

            if (
                !focusableElements ||
                focusableElements.length === 0
            ) {
                return;
            }

            if (event.shiftKey) {
                if (
                    document.activeElement ===
                    firstElement
                ) {
                    event.preventDefault();
                    lastElement?.focus();
                }
            } else {
                if (
                    document.activeElement ===
                    lastElement
                ) {
                    event.preventDefault();
                    firstElement?.focus();
                }
            }
        };

        document.addEventListener(
            'keydown',
            handleKeyDown
        );

        window.setTimeout(() => {
            searchInputRef.current?.focus();
        }, 0);

        return () => {
            document.body.style.overflow =
                previousOverflow;

            document.removeEventListener(
                'keydown',
                handleKeyDown
            );
        };
    }, [searchOpen]);

    // =========================================================
    // OPEN SEARCH
    // =========================================================

    const openSearch = useCallback(() => {
        setDropdownOpen(false);
        setNotificationsOpen(false);
        setSearchOpen(true);

        window.setTimeout(() => {
            searchInputRef.current?.focus();
        }, 0);
    }, []);

    // =========================================================
    // CLOSE SEARCH
    // =========================================================

    const closeSearch = useCallback(() => {
        setSearchOpen(false);
        setSearchQuery('');
    }, []);

    // =========================================================
    // SEARCH
    // =========================================================

    const handleSearch = useCallback(
        (query: string) => {
            const trimmedQuery =
                query.trim();

            if (!trimmedQuery) {
                return;
            }

            console.log(
                'Searching for:',
                trimmedQuery
            );

            toast.info(
                `Search results for "${trimmedQuery}" (coming soon)`
            );
        },
        []
    );

    // =========================================================
    // SEARCH SUBMIT
    // =========================================================

    const handleSearchSubmit = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        handleSearch(searchQuery);
    };

    // =========================================================
    // QUICK SEARCH ACTION
    // =========================================================

    const handleQuickSearch = (
        value: string
    ) => {
        setSearchQuery(value);

        handleSearch(value);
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
        <>
            {/* =====================================================
                TOP BAR
            ===================================================== */}

            <header
                className="
                    relative
                    z-30
                    flex
                    h-16
                    shrink-0
                    items-center
                    border-b
                    border-slate-200/80
                    bg-white
                    px-3
                    shadow-[0_1px_3px_rgba(15,23,42,0.03)]
                    sm:px-5
                    lg:px-6
                    xl:px-7
                "
            >
                {/* =================================================
                    LEFT SIDE
                ================================================= */}

                <div
                    className="
                        flex
                        min-w-0
                        shrink-0
                        items-center
                        gap-2
                    "
                >
                    {/* ---------------------------------------------
                        MOBILE MENU
                    --------------------------------------------- */}

                    <button
                        type="button"
                        onClick={
                            onOpenMobileSidebar
                        }
                        aria-label="Open navigation"
                        className="
                            flex
                            h-9
                            w-9
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            text-slate-500
                            transition-all
                            duration-150
                            hover:bg-slate-50
                            hover:text-slate-700
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-sky-500/40
                            focus-visible:ring-offset-1
                            active:scale-95
                            lg:hidden
                        "
                    >
                        <Menu
                            className="h-5 w-5"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                    </button>

                    {/* ---------------------------------------------
                        PAGE TITLE

                        Secondary "Manage your practice"
                        text removed intentionally.
                    --------------------------------------------- */}

                    <div
                        className="
                            hidden
                            min-w-0
                            md:block
                        "
                    >
                        <p
                            className="
                                truncate
                                text-[13px]
                                font-semibold
                                leading-none
                                tracking-[-0.01em]
                                text-slate-800
                            "
                        >
                            {currentPageTitle}
                        </p>
                    </div>
                </div>

                {/* =================================================
                    DESKTOP SEARCH

                    TRUE CENTERED SEARCH
                ================================================= */}

                <div
                    className="
                        absolute
                        left-1/2
                        hidden
                        -translate-x-1/2
                        lg:block
                    "
                >
                    <button
                        type="button"
                        onClick={openSearch}
                        aria-label="Search patients, appointments, and treatments"
                        className="
                            group
                            flex
                            h-10
                            w-[360px]
                            items-center
                            gap-3
                            rounded-xl
                            border
                            border-slate-200/80
                            bg-slate-50/80
                            px-3.5
                            text-left
                            transition-all
                            duration-150
                            hover:border-slate-300
                            hover:bg-white
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-sky-500/30
                            focus-visible:ring-offset-1
                            xl:w-[430px]
                        "
                    >
                        {/* Search icon */}

                        <Search
                            className="
                                h-[17px]
                                w-[17px]
                                shrink-0
                                text-slate-400
                                transition-colors
                                duration-150
                                group-hover:text-slate-500
                            "
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />

                        {/* Placeholder */}

                        <span
                            className="
                                min-w-0
                                flex-1
                                truncate
                                whitespace-nowrap
                                text-left
                                text-[13px]
                                font-normal
                                leading-none
                                tracking-normal
                                text-slate-400
                            "
                        >
                            Search patients, appointments...
                        </span>

                        {/* Keyboard shortcut */}

                        <kbd
                            className="
                                hidden
                                shrink-0
                                items-center
                                gap-0.5
                                rounded-md
                                border
                                border-slate-200
                                bg-white
                                px-1.5
                                py-1
                                text-[10px]
                                font-medium
                                leading-none
                                text-slate-400
                                shadow-sm
                                xl:inline-flex
                            "
                        >
                            <Command
                                className="h-2.5 w-2.5"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />

                            <span>K</span>
                        </kbd>
                    </button>
                </div>

                {/* =================================================
                    RIGHT SIDE
                ================================================= */}

                <div
                    className="
                        ml-auto
                        flex
                        shrink-0
                        items-center
                        gap-1
                    "
                >
                    {/* =================================================
                        MOBILE / TABLET SEARCH
                    ================================================= */}

                    <button
                        type="button"
                        onClick={openSearch}
                        aria-label="Search"
                        className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-xl
                            text-slate-500
                            transition-all
                            duration-150
                            hover:bg-slate-50
                            hover:text-slate-700
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-sky-500/40
                            focus-visible:ring-offset-1
                            active:scale-95
                            lg:hidden
                        "
                    >
                        <Search
                            className="h-[18px] w-[18px]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                    </button>

                    {/* =================================================
                        NOTIFICATIONS
                    ================================================= */}

                    <div
                        ref={notificationsRef}
                        className="relative"
                    >
                        <button
                            type="button"
                            onClick={() => {
                                setNotificationsOpen(
                                    (prev) => !prev
                                );

                                setDropdownOpen(false);
                            }}
                            aria-label="Notifications"
                            aria-haspopup="dialog"
                            aria-expanded={
                                notificationsOpen
                            }
                            className="
                                relative
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-xl
                                text-slate-500
                                transition-all
                                duration-150
                                hover:bg-slate-50
                                hover:text-slate-700
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-sky-500/40
                                focus-visible:ring-offset-1
                                active:scale-95
                            "
                        >
                            <Bell
                                className="h-[18px] w-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />

                            {/* Unread badge */}

                            <span
                                className="
                                    absolute
                                    right-1
                                    top-1
                                    flex
                                    h-3.5
                                    min-w-3.5
                                    items-center
                                    justify-center
                                    rounded-full
                                    border-2
                                    border-white
                                    bg-red-500
                                    px-0.5
                                    text-[7px]
                                    font-bold
                                    leading-none
                                    text-white
                                "
                            >
                                3
                            </span>
                        </button>

                        {/* =================================================
                            NOTIFICATION POPOVER
                        ================================================= */}

                        {notificationsOpen && (
                            <div
                                role="dialog"
                                aria-label="Notifications"
                                className="
                                    absolute
                                    right-0
                                    top-full
                                    z-50
                                    mt-2
                                    w-[340px]
                                    max-w-[calc(100vw-24px)]
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-slate-200/80
                                    bg-white
                                    shadow-xl
                                    shadow-slate-900/10
                                    animate-fade-in
                                "
                            >
                                {/* Header */}

                                <div
                                    className="
                                        flex
                                        items-center
                                        justify-between
                                        border-b
                                        border-slate-100
                                        px-4
                                        py-3.5
                                    "
                                >
                                    <div>
                                        <h3
                                            className="
                                                text-[13px]
                                                font-semibold
                                                text-slate-800
                                            "
                                        >
                                            Notifications
                                        </h3>

                                        <p
                                            className="
                                                mt-0.5
                                                text-[11px]
                                                text-slate-400
                                            "
                                        >
                                            You have 3 unread
                                            notifications
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        className="
                                            text-[11px]
                                            font-medium
                                            text-sky-600
                                            transition-colors
                                            hover:text-sky-700
                                            focus-visible:outline-none
                                            focus-visible:underline
                                        "
                                        onClick={() =>
                                            toast.info(
                                                'Mark all as read (coming soon)'
                                            )
                                        }
                                    >
                                        Mark all read
                                    </button>
                                </div>

                                {/* Notification list */}

                                <div
                                    className="
                                        max-h-[360px]
                                        overflow-y-auto
                                    "
                                >
                                    <NotificationItem
                                        icon={CalendarDays}
                                        title="Upcoming appointments"
                                        description="You have 3 appointments scheduled for the next hour."
                                        time="5 min ago"
                                    />

                                    <NotificationItem
                                        icon={CircleCheck}
                                        title="Payment received"
                                        description="Invoice #1042 has been successfully paid."
                                        time="18 min ago"
                                    />

                                    <NotificationItem
                                        icon={Info}
                                        title="System update"
                                        description="Your clinic data synchronization completed."
                                        time="42 min ago"
                                    />
                                </div>

                                {/* Footer */}

                                <div
                                    className="
                                        border-t
                                        border-slate-100
                                        p-2
                                    "
                                >
                                    <button
                                        type="button"
                                        className="
                                            w-full
                                            rounded-xl
                                            px-3
                                            py-2
                                            text-center
                                            text-[12px]
                                            font-medium
                                            text-slate-500
                                            transition-colors
                                            hover:bg-slate-50
                                            hover:text-slate-700
                                            focus-visible:outline-none
                                            focus-visible:ring-2
                                            focus-visible:ring-sky-500/30
                                        "
                                        onClick={() =>
                                            toast.info(
                                                'View all notifications (coming soon)'
                                            )
                                        }
                                    >
                                        View all notifications
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* =================================================
                        DIVIDER
                    ================================================= */}

                    <div
                        className="
                            mx-1
                            hidden
                            h-6
                            w-px
                            bg-slate-200
                            sm:block
                        "
                        aria-hidden="true"
                    />

                    {/* =================================================
                        USER MENU
                    ================================================= */}

                    <div
                        ref={dropdownRef}
                        className="relative"
                    >
                        <button
                            type="button"
                            onClick={() => {
                                setDropdownOpen(
                                    (prev) => !prev
                                );

                                setNotificationsOpen(
                                    false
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
                            {/* Avatar */}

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

                            {/* User information */}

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

                            {/* Chevron */}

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
                                {/* Profile header */}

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
                                            "
                                        >
                                            {initials}
                                        </div>

                                        <div
                                            className="
                                                min-w-0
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

                                    {/* Role + status */}

                                    <div
                                        className="
                                            mt-3
                                            flex
                                            items-center
                                            gap-2
                                        "
                                    >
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

                                {/* Menu items */}

                                <div className="pt-1">
                                    <UserMenuItem
                                        icon={User}
                                        label="My Profile"
                                        onClick={() => {
                                            navigate(
                                                ROUTES.SETTINGS
                                            );

                                            setDropdownOpen(
                                                false
                                            );
                                        }}
                                    />

                                    <UserMenuItem
                                        icon={Settings}
                                        label="Settings"
                                        onClick={() => {
                                            navigate(
                                                ROUTES.SETTINGS
                                            );

                                            setDropdownOpen(
                                                false
                                            );
                                        }}
                                    />

                                    <div
                                        className="
                                            my-1.5
                                            border-t
                                            border-slate-100
                                        "
                                    />

                                    {/* Logout */}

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
                                            transition-colors
                                            hover:bg-red-50
                                            focus-visible:outline-none
                                            focus-visible:ring-2
                                            focus-visible:ring-red-400/40
                                            disabled:cursor-not-allowed
                                            disabled:opacity-60
                                        "
                                    >
                                        <LogOut
                                            className="h-4 w-4"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />

                                        {isLoggingOut
                                            ? 'Logging out...'
                                            : 'Logout'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* =========================================================
                SEARCH DIALOG
            ========================================================= */}

            {searchOpen && (
                <div
                    className="
                        fixed
                        inset-0
                        z-[100]
                        flex
                        items-start
                        justify-center
                        bg-slate-950/20
                        px-4
                        pt-[8vh]
                        backdrop-blur-[3px]
                        sm:pt-[10vh]
                    "
                    onMouseDown={(event) => {
                        if (
                            event.target ===
                            event.currentTarget
                        ) {
                            closeSearch();
                        }
                    }}
                >
                    <div
                        ref={searchModalRef}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Search"
                        className="
                            w-full
                            max-w-[640px]
                            overflow-hidden
                            rounded-2xl
                            border
                            border-slate-200/90
                            bg-white
                            shadow-2xl
                            shadow-slate-900/15
                            animate-fade-in
                        "
                    >
                        {/* =================================================
                            SEARCH FORM
                        ================================================= */}

                        <form
                            onSubmit={
                                handleSearchSubmit
                            }
                            className="
                                border-b
                                border-slate-100
                            "
                        >
                            <div
                                className="
                                    flex
                                    h-14
                                    w-full
                                    items-center
                                    gap-3
                                    px-4
                                "
                            >
                                {/* Search icon */}

                                <Search
                                    className="
                                        h-5
                                        w-5
                                        shrink-0
                                        text-slate-400
                                    "
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />

                                {/* =================================================
                                    SEARCH INPUT

                                    Important:
                                    - tracking-normal
                                    - whitespace-nowrap
                                    - text-left
                                    - no justify-between
                                    - no extra letter spacing
                                ================================================= */}

                                <input
                                    ref={
                                        searchInputRef
                                    }
                                    type="text"
                                    value={
                                        searchQuery
                                    }
                                    onChange={(event) =>
                                        setSearchQuery(
                                            event.target
                                                .value
                                        )
                                    }
                                    placeholder="Search patients, appointments, treatments..."
                                    autoComplete="off"
                                    spellCheck={false}
                                    className="
                                        min-w-0
                                        flex-1
                                        border-0
                                        bg-transparent
                                        p-0
                                        text-sm
                                        font-medium
                                        leading-6
                                        tracking-normal
                                        text-slate-900
                                        outline-none
                                        placeholder:whitespace-nowrap
                                        placeholder:font-normal
                                        placeholder:tracking-normal
                                        placeholder:text-slate-400
                                        focus:outline-none
                                        focus:ring-0
                                    "
                                />

                                {/* Clear query */}

                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSearchQuery(
                                                ''
                                            )
                                        }
                                        aria-label="Clear search"
                                        className="
                                            flex
                                            h-7
                                            w-7
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-lg
                                            text-slate-400
                                            transition-colors
                                            hover:bg-slate-50
                                            hover:text-slate-600
                                            focus-visible:outline-none
                                            focus-visible:ring-2
                                            focus-visible:ring-sky-500/30
                                        "
                                    >
                                        <X
                                            className="h-4 w-4"
                                            strokeWidth={
                                                1.8
                                            }
                                            aria-hidden="true"
                                        />
                                    </button>
                                )}

                                {/* Close */}

                                <button
                                    type="button"
                                    onClick={
                                        closeSearch
                                    }
                                    aria-label="Close search"
                                    className="
                                        flex
                                        h-8
                                        w-8
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-lg
                                        text-slate-400
                                        transition-colors
                                        hover:bg-slate-50
                                        hover:text-slate-600
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-sky-500/30
                                    "
                                >
                                    <X
                                        className="h-4 w-4"
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>
                        </form>

                        {/* =================================================
                            QUICK ACTIONS
                        ================================================= */}

                        <div className="p-2">
                            <div
                                className="
                                    px-3
                                    py-2
                                    text-[10px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.12em]
                                    text-slate-400
                                "
                            >
                                Quick actions
                            </div>

                            <SearchAction
                                icon={User}
                                label="Search patients"
                                onClick={() =>
                                    handleQuickSearch(
                                        'patients'
                                    )
                                }
                            />

                            <SearchAction
                                icon={CalendarDays}
                                label="Find appointments"
                                onClick={() =>
                                    handleQuickSearch(
                                        'appointments'
                                    )
                                }
                            />

                            <SearchAction
                                icon={Settings}
                                label="Open settings"
                                onClick={() => {
                                    navigate(
                                        ROUTES.SETTINGS
                                    );

                                    closeSearch();
                                }}
                            />
                        </div>

                        {/* =================================================
                            SEARCH FOOTER
                        ================================================= */}

                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                border-t
                                border-slate-100
                                px-4
                                py-2.5
                            "
                        >
                            <p
                                className="
                                    text-[10px]
                                    text-slate-400
                                "
                            >
                                Search patients,
                                appointments, and
                                treatments
                            </p>

                            <span
                                className="
                                    hidden
                                    items-center
                                    gap-1
                                    text-[10px]
                                    text-slate-400
                                    sm:flex
                                "
                            >
                                Press

                                <kbd
                                    className="
                                        rounded
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        px-1.5
                                        py-0.5
                                        font-medium
                                        text-slate-500
                                    "
                                >
                                    Esc
                                </kbd>

                                to close
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

// =========================================================
// NOTIFICATION ITEM
// =========================================================

function NotificationItem({
                              icon: Icon,
                              title,
                              description,
                              time,
                          }: {
    icon: ElementType;
    title: string;
    description: string;
    time: string;
}) {
    return (
        <button
            type="button"
            className="
                flex
                w-full
                gap-3
                border-b
                border-slate-50
                px-4
                py-3.5
                text-left
                transition-colors
                hover:bg-slate-50
                focus-visible:outline-none
                focus-visible:bg-slate-50
                focus-visible:ring-2
                focus-visible:ring-inset
                focus-visible:ring-sky-500/20
            "
        >
            {/* Icon */}

            <div
                className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-sky-50
                    text-sky-500
                "
            >
                <Icon
                    className="h-4 w-4"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            </div>

            {/* Content */}

            <div className="min-w-0 flex-1">
                <p
                    className="
                        text-[12px]
                        font-semibold
                        text-slate-700
                    "
                >
                    {title}
                </p>

                <p
                    className="
                        mt-0.5
                        text-[11px]
                        leading-5
                        text-slate-400
                    "
                >
                    {description}
                </p>

                <p
                    className="
                        mt-1
                        text-[10px]
                        text-slate-300
                    "
                >
                    {time}
                </p>
            </div>
        </button>
    );
}

// =========================================================
// USER MENU ITEM
// =========================================================

function UserMenuItem({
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
                transition-colors
                hover:bg-slate-50
                hover:text-slate-800
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-sky-500/30
            "
        >
            <Icon
                className="
                    h-4
                    w-4
                    shrink-0
                    text-slate-400
                "
                strokeWidth={1.8}
                aria-hidden="true"
            />

            <span>{label}</span>
        </button>
    );
}

// =========================================================
// SEARCH ACTION
// =========================================================

function SearchAction({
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
            "
        >
            <div
                className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-50
                    text-slate-400
                "
            >
                <Icon
                    className="h-4 w-4"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            </div>

            <span>{label}</span>
        </button>
    );
}