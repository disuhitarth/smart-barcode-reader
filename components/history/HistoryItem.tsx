'use client'

import { ExternalLink, Trash2, Copy, Package, Globe } from 'lucide-react'
import { ScanResult } from '@/types'

interface HistoryItemProps {
  item: ScanResult
  onSelect: () => void
  onDelete: () => void
}

export function HistoryItem({ item, onSelect, onDelete }: HistoryItemProps) {
  const formatTimestamp = (date?: Date) => {
    if (!date) return ''
    
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    
    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    if (minutes > 0) return `${minutes}m ago`
    return 'Just now'
  }

  const getContentType = (data: string) => {
    try {
      new URL(data)
      return 'url'
    } catch {
      if (/^\d{12,14}$/.test(data)) return 'product'
      if (data.includes('@')) return 'email'
      if (/^[\d\s\-\+\(\)]+$/.test(data)) return 'phone'
      return 'text'
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'url':
        return <Globe className="w-4 h-4" />
      case 'product':
        return <Package className="w-4 h-4" />
      default:
        return <Copy className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'url':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
      case 'product':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      case 'email':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
      case 'phone':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }

  const contentType = getContentType(item.data)
  const isURL = contentType === 'url'

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(item.data)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isURL) {
      window.open(item.data, '_blank')
    } else {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(item.data)}`
      window.open(searchUrl, '_blank')
    }
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete()
  }

  return (
    <div
      onClick={onSelect}
      className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
    >
      <div className="flex items-start gap-3">
        {/* Icon and Type */}
        <div className="flex-shrink-0 mt-1">
          <div className={`p-2 rounded-lg ${getTypeColor(contentType)}`}>
            {getIcon(contentType)}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Data and Format */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {item.data.length > 50 ? `${item.data.substring(0, 50)}...` : item.data}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                  {item.format}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatTimestamp(item.timestamp)}
                </span>
              </div>
            </div>

            {/* Confidence indicator */}
            {item.confidence && (
              <div className="flex-shrink-0">
                <div className="w-12 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                  <div
                    className="bg-primary-600 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${item.confidence}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 block text-center">
                  {Math.round(item.confidence)}%
                </span>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopy}
              className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
              title="Copy"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            
            <button
              onClick={handleOpen}
              className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
              title={isURL ? 'Open URL' : 'Search online'}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            
            <button
              onClick={handleDelete}
              className="p-1.5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors ml-auto"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}