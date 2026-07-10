import { createContext, useCallback, useState, type ReactNode } from 'react'
import { IconeAlerte, IconeValider } from '../composants/ui/Icones'

export type TypeNotification = 'succes' | 'erreur' | 'info'

interface Notification {
  id: number
  message: string
  type: TypeNotification
  sortant: boolean
}

interface ContexteNotificationsValeur {
  notifier: (message: string, type?: TypeNotification) => void
}

export const ContexteNotifications = createContext<ContexteNotificationsValeur | null>(null)

let prochainId = 0

const stylesParType: Record<TypeNotification, string> = {
  succes: 'border-success bg-success/10 text-success',
  erreur: 'border-danger bg-danger/10 text-danger',
  info: 'border-accent bg-accent/10 text-accent',
}

export function FournisseurNotifications({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const notifier = useCallback((message: string, type: TypeNotification = 'succes') => {
    const id = prochainId++
    setNotifications((precedent) => [...precedent, { id, message, type, sortant: false }])

    setTimeout(() => {
      setNotifications((precedent) => precedent.map((n) => (n.id === id ? { ...n, sortant: true } : n)))
      setTimeout(() => {
        setNotifications((precedent) => precedent.filter((n) => n.id !== id))
      }, 300)
    }, 3200)
  }, [])

  return (
    <ContexteNotifications.Provider value={{ notifier }}>
      {children}

      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 px-4 sm:items-end sm:px-6">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`pointer-events-auto flex w-full max-w-sm animate-notif-in items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium shadow-lg transition-all duration-300 ${
              notification.sortant ? '-translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
            } ${stylesParType[notification.type]}`}
          >
            {notification.type === 'erreur' ? (
              <IconeAlerte className="h-4 w-4 shrink-0" />
            ) : (
              <IconeValider className="h-4 w-4 shrink-0" />
            )}
            {notification.message}
          </div>
        ))}
      </div>
    </ContexteNotifications.Provider>
  )
}
