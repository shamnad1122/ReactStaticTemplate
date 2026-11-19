import { LocaleProvider } from '@/app/LocaleProvider.tsx'
import { AppRouter } from '@/app/router.tsx'

export default function App() {
  return (
    <LocaleProvider>
      <AppRouter />
    </LocaleProvider>
  )
}
