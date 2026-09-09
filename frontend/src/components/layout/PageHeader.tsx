import type { ReactNode } from 'react'

import {
    ChevronRight,
} from 'lucide-react'

import {
    cn,
} from '@/lib/utils'


// =========================================================
// PROPS
// =========================================================

interface PageHeaderProps {
    title: string
    description?: string
    breadcrumbs?: string[]
    actions?: ReactNode
    className?: string
}


// =========================================================
// PAGE HEADER
// =========================================================

export default function PageHeader({
                                       title,
                                       description,
                                       breadcrumbs = [],
                                       actions,
                                       className,
                                   }: PageHeaderProps) {
    return (
        <header
            className={cn(
                `
                    mb-6
                    w-full
                    min-w-0
                `,
                className
            )}
        >
            {/* =================================================
                BREADCRUMBS
            ================================================= */}

            {breadcrumbs.length > 0 && (
                <nav
                    aria-label="Breadcrumb"
                    className="
                        mb-2.5
                        flex
                        min-w-0
                        max-w-full
                        items-center
                        overflow-hidden
                    "
                >
                    <ol
                        className="
                            flex
                            min-w-0
                            max-w-full
                            items-center
                            gap-1
                            overflow-hidden
                        "
                    >
                        {breadcrumbs.map(
                            (
                                breadcrumb,
                                index
                            ) => {
                                const isLast =
                                    index ===
                                    breadcrumbs.length - 1

                                return (
                                    <li
                                        key={`${breadcrumb}-${index}`}
                                        className="
                                            flex
                                            min-w-0
                                            shrink
                                            items-center
                                            gap-1
                                        "
                                    >
                                        {index > 0 && (
                                            <ChevronRight
                                                className="
                                                    h-3
                                                    w-3
                                                    shrink-0
                                                    text-slate-300
                                                "
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                        )}

                                        <span
                                            aria-current={
                                                isLast
                                                    ? 'page'
                                                    : undefined
                                            }
                                            className={cn(
                                                `
                                                    block
                                                    max-w-[180px]
                                                    truncate
                                                    text-[11px]
                                                    font-medium
                                                    leading-4
                                                `,
                                                isLast
                                                    ? `
                                                        text-slate-500
                                                    `
                                                    : `
                                                        text-slate-400
                                                    `
                                            )}
                                        >
                                            {breadcrumb}
                                        </span>
                                    </li>
                                )
                            }
                        )}
                    </ol>
                </nav>
            )}


            {/* =================================================
                TITLE + ACTIONS
            ================================================= */}

            <div
                className="
                    flex
                    min-w-0
                    flex-col
                    gap-4
                    sm:flex-row
                    sm:items-end
                    sm:justify-between
                "
            >
                {/* =================================================
                    TITLE AREA
                ================================================= */}

                <div
                    className="
                        min-w-0
                        flex-1
                    "
                >
                    <h1
                        className="
                            max-w-full
                            truncate
                            text-[22px]
                            font-bold
                            leading-tight
                            tracking-[-0.025em]
                            text-slate-900
                            sm:text-[24px]
                            lg:text-[25px]
                        "
                    >
                        {title}
                    </h1>

                    {description && (
                        <p
                            className="
                                mt-1.5
                                max-w-2xl
                                text-[13px]
                                leading-5
                                text-slate-500
                                sm:text-sm
                                sm:leading-5
                            "
                        >
                            {description}
                        </p>
                    )}
                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                {actions && (
                    <div
                        className="
                            flex
                            w-full
                            min-w-0
                            shrink-0
                            flex-wrap
                            items-center
                            gap-2
                            sm:w-auto
                            sm:max-w-[50%]
                            sm:justify-end
                        "
                    >
                        {actions}
                    </div>
                )}
            </div>
        </header>
    )
}