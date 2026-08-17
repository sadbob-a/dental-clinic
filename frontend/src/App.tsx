import { Toaster }       from 'sonner'
import AppRouter         from '@/routes/index'
import QueryProvider     from '@/providers/QueryProvider'

export default function App() {
    return (
        <QueryProvider>
            <AppRouter />
            <Toaster position="top-right" richColors closeButton />
        </QueryProvider>
    )
}