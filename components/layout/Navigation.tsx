'use client'

import { Scan, History, FileText } from 'lucide-react'

interface NavigationProps {
  activeView: 'scanner' | 'history'
  onViewChange: (view: 'scanner' | 'history') => void
  scanCount: number
}

export function Navigation({ activeView, onViewChange, scanCount }: NavigationProps) {
  const navItems = [
    {
      id: 'scanner' as const,
      icon: Scan,
      label: 'Scanner',
      badge: null
    },
    {
      id: 'history' as const,
      icon: History,
      label: 'History',
      badge: scanCount > 0 ? scanCount : null
    }
  ]

  return (
    <nav className="safe-area-inset-bottom bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="flex">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-2 transition-colors ${
                isActive
                  ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge && (
                  <span className="absolute -top-2 -right-2 min-w-[1.25rem] h-5 flex items-center justify-center bg-red-500 text-white text-xs font-medium rounded-full px-1">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium mt-1">
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}