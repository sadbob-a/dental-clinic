import { useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import {
    ChevronLeft,
    ChevronRight,
    X,
} from 'lucide-react';

import { useAuthStore } from '@/store/authStore';

import {
    bottomNavItems,
    canAccessNavItem,
    navigationGroups,
    type NavItem,
    type UserRole,
} from '@/config/navigation';

import { cn } from '@/lib/utils';

// =========================================================
// PROPS
// =========================================================

interface SidebarProps {
    collapsed: boolean;
    mobileOpen: boolean;
    onToggle: () => void;
    onClose: () => void;
}

// =========================================================
// BRAND MARK
// =========================================================

function DentaFlowMark() {
    return (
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
                shadow-sm
                shadow-sky-500/20
            "
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[21px] w-[21px]"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    d="
                        M12 2.25
                        C9.55 2.25 7.65 3.65 6.15 5.15
                        C4.55 6.75 3.25 8.15 3.25 10.45
                        C3.25 13.8 5.05 15.95 6.05 17.95
                        C7 19.85 7.05 21.75 8.55 21.75
                        C10.05 21.75 10.2 19.85 12 19.85
                        C13.8 19.85 13.95 21.75 15.45 21.75
                        C16.95 21.75 17 19.85 17.95 17.95
                        C18.95 15.95 20.75 13.8 20.75 10.45
                        C20.75 8.15 19.45 6.75 17.85 5.15
                        C16.35 3.65 14.45 2.25 12 2.25Z
                    "
                    fill="white"
                />

                <path
                    d="
                        M9.2 9.4
                        C10.05 8.55 10.95 8.1 12 8.1
                        C13.05 8.1 13.95 8.55 14.8 9.4
                    "
                    stroke="#0EA5E9"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                />

                <path
                    d="
                        M9.6 11.5
                        C10.35 12.2 11.15 12.55 12 12.55
                        C12.85 12.55 13.65 12.2 14.4 11.5
                    "
                    stroke="#0EA5E9"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}

// =========================================================
// SIDEBAR NAV ITEM
// =========================================================

interface SidebarNavItemProps {
    item: NavItem;
    collapsed: boolean;
    onNavigate: () => void;
}

function SidebarNavItem({
                            item,
                            collapsed,
                            onNavigate,
                        }: SidebarNavItemProps) {
    const [showTooltip, setShowTooltip] = useState(false);

    const [tooltipPosition, setTooltipPosition] =
        useState({
            left: 0,
            top: 0,
        });

    // =====================================================
    // DISABLED ITEM
    // =====================================================

    if (item.disabled) {
        return (
            <div
                title={collapsed ? item.label : undefined}
                aria-disabled="true"
                className={cn(
                    `
                        flex
                        min-h-[42px]
                        w-full
                        items-center
                        gap-3
                        rounded-xl
                        px-3
                        py-2.5
                        text-[13px]
                        font-medium
                        text-slate-300
                        cursor-not-allowed
                    `,
                    collapsed && 'justify-center px-2'
                )}
            >
                <span
                    className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                    "
                >
                    <item.icon
                        className="
                            h-[18px]
                            w-[18px]
                            text-slate-300
                        "
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                </span>

                {!collapsed && (
                    <span className="min-w-0 truncate leading-none">
                        {item.label}
                    </span>
                )}
            </div>
        );
    }

    // =====================================================
    // NORMAL ITEM
    // =====================================================

    return (
        <div
            className="relative"
            onMouseEnter={(event) => {
                if (!collapsed) {
                    return;
                }

                const rect =
                    event.currentTarget.getBoundingClientRect();

                setTooltipPosition({
                    left: rect.right + 12,
                    top: rect.top + rect.height / 2,
                });

                setShowTooltip(true);
            }}
            onMouseLeave={() => {
                setShowTooltip(false);
            }}
        >
            <NavLink
                to={item.href}
                onClick={onNavigate}
                end={item.exact}
                className={({ isActive }) =>
                    cn(
                        `
                            group
                            relative
                            flex
                            min-h-[42px]
                            w-full
                            items-center
                            gap-3
                            rounded-xl
                            border
                            px-3
                            py-2.5
                            text-[13px]
                            font-medium
                            transition-all
                            duration-150
                            ease-out
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-sky-500/40
                            focus-visible:ring-offset-1
                        `,

                        // -------------------------------------------------
                        // COLLAPSED
                        // -------------------------------------------------

                        collapsed && [
                            'justify-center',
                            'px-2',
                        ],

                        // -------------------------------------------------
                        // ACTIVE / INACTIVE
                        // -------------------------------------------------

                        isActive
                            ? [
                                'border-sky-100/80',
                                'bg-sky-50/80',
                                'text-sky-700',
                                'shadow-[0_1px_2px_rgba(14,165,233,0.04)]',
                            ]
                            : [
                                'border-transparent',
                                'text-slate-500',
                                'hover:border-slate-100',
                                'hover:bg-slate-50',
                                'hover:text-slate-800',
                            ]
                    )
                }
            >
                {({ isActive }) => (
                    <>
                        {/* =================================================
                            ACTIVE LEFT INDICATOR
                        ================================================= */}

                        {!collapsed && isActive && (
                            <span
                                className="
                                    absolute
                                    left-1.5
                                    top-1/2
                                    h-5
                                    w-0.5
                                    -translate-y-1/2
                                    rounded-full
                                    bg-sky-500
                                "
                                aria-hidden="true"
                            />
                        )}

                        {/* =================================================
                            ICON CONTAINER
                        ================================================= */}

                        <span
                            className={cn(
                                `
                                    relative
                                    z-10
                                    flex
                                    h-8
                                    w-8
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-lg
                                    transition-all
                                    duration-150
                                `,

                                isActive
                                    ? `
                                        bg-sky-100/80
                                        text-sky-600
                                    `
                                    : `
                                        bg-transparent
                                        text-slate-400
                                        group-hover:bg-slate-100
                                        group-hover:text-slate-600
                                    `
                            )}
                        >
                            <item.icon
                                className="h-[18px] w-[18px]"
                                strokeWidth={isActive ? 2 : 1.8}
                                aria-hidden="true"
                            />
                        </span>

                        {/* =================================================
                            LABEL
                        ================================================= */}

                        {!collapsed && (
                            <span
                                className="
                                    relative
                                    z-10
                                    min-w-0
                                    flex-1
                                    truncate
                                    leading-none
                                "
                            >
                                {item.label}
                            </span>
                        )}

                        {/* =================================================
                            BADGE
                        ================================================= */}

                        {!collapsed && item.badge !== undefined && (
                            <span
                                className="
                                    relative
                                    z-10
                                    ml-auto
                                    inline-flex
                                    min-w-5
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    border-sky-100
                                    bg-sky-50
                                    px-1.5
                                    py-0.5
                                    text-[10px]
                                    font-semibold
                                    leading-none
                                    text-sky-700
                                "
                            >
                                {item.badge}
                            </span>
                        )}
                    </>
                )}
            </NavLink>

            {/* =========================================================
                COLLAPSED TOOLTIP
            ========================================================= */}

            {collapsed &&
                showTooltip &&
                createPortal(
                    <div
                        role="tooltip"
                        className="
                pointer-events-none
                fixed
                z-[9999]
                -translate-y-1/2
                whitespace-nowrap
                rounded-lg
                border
                border-sky-100
                bg-white
                px-3
                py-1.5
                text-[12px]
                font-medium
                text-slate-700
                shadow-lg
                shadow-slate-900/10
                animate-fade-in
            "
                        style={{
                            left: `${tooltipPosition.left}px`,
                            top: `${tooltipPosition.top}px`,
                        }}
                    >
                        {item.label}

                        <span
                            className="
                    absolute
                    -left-1.5
                    top-1/2
                    h-0
                    w-0
                    -translate-y-1/2
                    border-y-4
                    border-r-4
                    border-y-transparent
                    border-r-white
                "
                            aria-hidden="true"
                        />
                    </div>,
                    document.body
                )}
        </div>
    );
}

// =========================================================
// SIDEBAR
// =========================================================

export default function Sidebar({
                                    collapsed,
                                    mobileOpen,
                                    onToggle,
                                    onClose,
                                }: SidebarProps) {
    const { user } = useAuthStore();

    // =====================================================
    // NAVIGATION HANDLER
    // =====================================================

    const handleNavigation = () => {
        if (mobileOpen) {
            onClose();
        }
    };

    // =====================================================
    // USER ROLE
    // =====================================================

    const userRole = user?.role as UserRole | null;

    // =====================================================
    // BOTTOM NAVIGATION
    // =====================================================

    const visibleBottomItems = bottomNavItems.filter((item) =>
        canAccessNavItem(item, userRole)
    );

    return (
        <aside
            className={cn(
                `
                    relative
                    flex
                    h-full
                    shrink-0
                    flex-col
                    overflow-visible
                    border-r
                    border-slate-200/70
                    bg-white/95
                    shadow-[1px_0_3px_rgba(15,23,42,0.02)]
                    backdrop-blur-xl
                    transition-[width]
                    duration-300
                    ease-in-out
                `,

                // =========================================================
                // STACKING CONTEXT
                //
                // IMPORTANT:
                // The Sidebar must sit above the TopBar so the collapse
                // button can extend into the TopBar area.
                // =========================================================

                mobileOpen
                    ? 'z-[80]'
                    : 'z-[60]',

                // =========================================================
                // DESKTOP WIDTH
                // =========================================================

                collapsed
                    ? 'w-[72px]'
                    : 'w-[248px]',

                // =========================================================
                // MOBILE DRAWER
                // =========================================================

                mobileOpen && 'w-full'
            )}
        >
            {/* =========================================================
                HEADER / BRAND
            ========================================================= */}

            <div
                className={cn(
                    `
                        flex
                        h-16
                        shrink-0
                        items-center
                        border-b
                        border-slate-100/90
                    `,

                    collapsed
                        ? 'justify-center px-3'
                        : 'justify-between px-4'
                )}
            >
                {/* =====================================================
                    BRAND
                ===================================================== */}

                <div
                    className={cn(
                        `
                            flex
                            min-w-0
                            items-center
                        `,

                        collapsed
                            ? 'justify-center'
                            : 'gap-3'
                    )}
                >
                    <DentaFlowMark />

                    {!collapsed && (
                        <div className="min-w-0 overflow-hidden">
                            <div
                                className="
                                    truncate
                                    text-[15px]
                                    font-bold
                                    leading-none
                                    tracking-[-0.025em]
                                    text-slate-900
                                "
                            >
                                Denta
                                <span className="text-sky-500">
                                    Flow
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* =====================================================
                    MOBILE CLOSE BUTTON
                ===================================================== */}

                {mobileOpen && (
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close navigation"
                        className="
                            flex
                            h-9
                            w-9
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            border
                            border-transparent
                            text-slate-400
                            transition-all
                            duration-150
                            hover:border-slate-200
                            hover:bg-slate-50
                            hover:text-slate-700
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-sky-500/40
                            focus-visible:ring-offset-1
                            active:scale-95
                        "
                    >
                        <X
                            className="h-5 w-5"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                    </button>
                )}
            </div>

            {/* =========================================================
                DESKTOP COLLAPSE / EXPAND BUTTON

                The button intentionally crosses the sidebar boundary.

                Sidebar:
                    overflow-visible

                Sidebar stacking:
                    z-[60]

                Button:
                    z-[70]

                This prevents the TopBar from covering the button.
            ========================================================= */}

            {!mobileOpen && (
                <button
                    type="button"
                    onClick={onToggle}
                    aria-label={
                        collapsed
                            ? 'Expand sidebar'
                            : 'Collapse sidebar'
                    }
                    title={
                        collapsed
                            ? 'Expand sidebar'
                            : 'Collapse sidebar'
                    }
                    className="
                        absolute
                        -right-3.5
                        top-[51px]
                        z-[70]
                        hidden
                        h-7
                        w-7
                        items-center
                        justify-center
                        rounded-lg
                        border
                        border-slate-200
                        bg-white
                        text-slate-400
                        shadow-sm
                        shadow-slate-900/5
                        transition-all
                        duration-150
                        hover:border-sky-200
                        hover:bg-sky-50
                        hover:text-sky-600
                        hover:shadow-md
                        hover:shadow-sky-500/10
                        active:scale-95
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-sky-500/40
                        focus-visible:ring-offset-2
                        lg:flex
                    "
                >
                    {collapsed ? (
                        <ChevronRight
                            className="h-3.5 w-3.5"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    ) : (
                        <ChevronLeft
                            className="h-3.5 w-3.5"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    )}
                </button>
            )}

            {/* =========================================================
                MAIN NAVIGATION

                The navigation owns scrolling.

                This is important because the sidebar itself must remain
                overflow-visible for the collapse button and tooltips.
            ========================================================= */}

            <nav
                className="
                    min-h-0
                    flex-1
                    overflow-x-hidden
                    overflow-y-auto
                    px-3
                    py-5
                "
                aria-label="Main navigation"
            >
                <div className="flex flex-col gap-6">
                    {navigationGroups.map((group) => {
                        const visibleItems = group.items.filter(
                            (item) =>
                                canAccessNavItem(
                                    item,
                                    userRole
                                )
                        );

                        if (visibleItems.length === 0) {
                            return null;
                        }

                        return (
                            <div
                                key={group.id}
                                className="
                                    flex
                                    flex-col
                                    gap-1
                                "
                            >
                                {/* =========================================
                                    GROUP LABEL
                                ========================================= */}

                                {!collapsed && group.label && (
                                    <div
                                        className="
                                            mb-1.5
                                            px-3
                                            text-[10px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.13em]
                                            text-slate-400
                                        "
                                    >
                                        {group.label}
                                    </div>
                                )}

                                {/* =========================================
                                    GROUP ITEMS
                                ========================================= */}

                                {visibleItems.map((item) => (
                                    <SidebarNavItem
                                        key={item.href}
                                        item={item}
                                        collapsed={collapsed}
                                        onNavigate={handleNavigation}
                                    />
                                ))}
                            </div>
                        );
                    })}
                </div>
            </nav>

            {/* =========================================================
                BOTTOM NAVIGATION
                Usually Settings
            ========================================================= */}

            {visibleBottomItems.length > 0 && (
                <div
                    className="
                        shrink-0
                        border-t
                        border-slate-100/90
                        bg-white/95
                        px-3
                        py-3
                    "
                >
                    <div className="flex flex-col gap-1">
                        {visibleBottomItems.map((item) => (
                            <SidebarNavItem
                                key={item.href}
                                item={item}
                                collapsed={collapsed}
                                onNavigate={handleNavigation}
                            />
                        ))}
                    </div>
                </div>
            )}
        </aside>
    );
}