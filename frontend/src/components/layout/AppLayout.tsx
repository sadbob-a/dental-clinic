import {
    useEffect,
    useState,
} from 'react'

import {
    Outlet,
} from 'react-router-dom'

import Sidebar from './Sidebar'
import TopBar from './TopBar'


export default function AppLayout() {
    const [sidebarCollapsed, setSidebarCollapsed] =
        useState(false)

    const [mobileSidebarOpen, setMobileSidebarOpen] =
        useState(false)


    /*
     * Close the mobile drawer whenever the viewport
     * reaches the desktop breakpoint.
     */
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            '(min-width: 1024px)'
        )

        const handleChange = (
            event: MediaQueryListEvent
        ) => {
            if (event.matches) {
                setMobileSidebarOpen(false)
            }
        }

        mediaQuery.addEventListener(
            'change',
            handleChange
        )

        return () => {
            mediaQuery.removeEventListener(
                'change',
                handleChange
            )
        }
    }, [])


    /*
     * Prevent the page behind the mobile drawer
     * from scrolling while navigation is open.
     */
    useEffect(() => {
        if (!mobileSidebarOpen) {
            return
        }

        const previousOverflow =
            document.body.style.overflow

        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow =
                previousOverflow
        }
    }, [mobileSidebarOpen])


    /*
     * Escape closes the mobile navigation drawer.
     */
    useEffect(() => {
        if (!mobileSidebarOpen) {
            return
        }

        const handleKeyDown = (
            event: KeyboardEvent
        ) => {
            if (event.key === 'Escape') {
                setMobileSidebarOpen(false)
            }
        }

        document.addEventListener(
            'keydown',
            handleKeyDown
        )

        return () => {
            document.removeEventListener(
                'keydown',
                handleKeyDown
            )
        }
    }, [mobileSidebarOpen])


    /*
     * Prevent the mobile drawer from remaining open
     * when navigating/resizing into desktop layout.
     */
    useEffect(() => {
        if (!mobileSidebarOpen) {
            return
        }

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setMobileSidebarOpen(false)
            }
        }

        window.addEventListener(
            'resize',
            handleResize
        )

        return () => {
            window.removeEventListener(
                'resize',
                handleResize
            )
        }
    }, [mobileSidebarOpen])


    return (
        <div
            className="
                app-shell
                isolate
                flex
                h-dvh
                w-full
                overflow-hidden
                text-slate-900
            "
        >
            {/* =====================================================
                DESKTOP SIDEBAR

                The Sidebar itself controls its 248px / 72px
                desktop width and keeps its collapse button
                visible outside its own boundary.
            ===================================================== */}

            <div
                className="
                    relative
                    z-30
                    hidden
                    h-full
                    shrink-0
                    lg:flex
                "
            >
                <Sidebar
                    collapsed={sidebarCollapsed}
                    mobileOpen={false}
                    onToggle={() =>
                        setSidebarCollapsed(
                            (previous) => !previous
                        )
                    }
                    onClose={() =>
                        setMobileSidebarOpen(false)
                    }
                />
            </div>


            {/* =====================================================
                MOBILE NAVIGATION
            ===================================================== */}

            {mobileSidebarOpen && (
                <>
                    {/* -------------------------------------------------
                        BACKDROP
                    ------------------------------------------------- */}

                    <button
                        type="button"
                        aria-label="Close navigation"
                        onClick={() =>
                            setMobileSidebarOpen(false)
                        }
                        className="
                            fixed
                            inset-0
                            z-40
                            cursor-default
                            border-0
                            bg-slate-950/25
                            p-0
                            backdrop-blur-[2px]
                            lg:hidden
                        "
                    />

                    {/* -------------------------------------------------
                        MOBILE DRAWER

                        The drawer is intentionally independent of
                        the desktop flex layout.
                    ------------------------------------------------- */}

                    <div
                        className="
                            fixed
                            inset-y-0
                            left-0
                            z-50
                            h-dvh
                            w-[280px]
                            max-w-[85vw]
                            lg:hidden
                            animate-mobile-drawer-in
                        "
                    >
                        <Sidebar
                            collapsed={false}
                            mobileOpen={true}
                            onToggle={() =>
                                setMobileSidebarOpen(
                                    false
                                )
                            }
                            onClose={() =>
                                setMobileSidebarOpen(
                                    false
                                )
                            }
                        />
                    </div>
                </>
            )}


            {/* =====================================================
                MAIN APPLICATION AREA

                This area owns the TopBar and page scrolling.
                The Sidebar never participates in page scrolling.
            ===================================================== */}

            <div
                className="
                    relative
                    z-0
                    flex
                    min-w-0
                    flex-1
                    flex-col
                    overflow-hidden
                    bg-slate-50
                "
            >
                {/* =================================================
                    TOP BAR

                    Fixed inside the application shell.
                    It does not scroll with page content.
                ================================================= */}

                <div
                    className="
                        relative
                        z-20
                        shrink-0
                    "
                >
                    <TopBar
                        onOpenMobileSidebar={() =>
                            setMobileSidebarOpen(true)
                        }
                    />
                </div>


                {/* =================================================
                    PAGE SCROLL CONTAINER

                    Only this region scrolls vertically.
                ================================================= */}

                <main
                    className="
                        min-h-0
                        min-w-0
                        flex-1
                        overflow-x-hidden
                        overflow-y-auto
                        overscroll-contain
                        bg-slate-50
                    "
                >
                    <div
                        className="
                            mx-auto
                            w-full
                            max-w-[1600px]
                            px-4
                            py-5
                            sm:px-6
                            sm:py-6
                            lg:px-8
                            lg:py-7
                            xl:px-10
                        "
                    >
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}