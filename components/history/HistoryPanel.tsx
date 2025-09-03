'use client'

import { useState } from 'react'
import { Search, Download, Trash2, Calendar, Filter } from 'lucide-react'
import { ScanResult } from '@/types'
import { HistoryItem } from './HistoryItem'

interface HistoryPanelProps {
  history: ScanResult[]
  onSelectScan: (scan: ScanResult) => void
  onDeleteScan: (id: string) => void
  onClearHistory: () => void
}

export function HistoryPanel({
  history,
  onSelectScan,
  onDeleteScan,
  onClearHistory
}: HistoryPanelProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest')

  // Filter and sort history
  const filteredHistory = history
    .filter((item) => {
      if (searchQuery && !item.data.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      if (filterType !== 'all' && item.format !== filterType) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      const timeA = a.timestamp?.getTime() || 0
      const timeB = b.timestamp?.getTime() || 0
      return sortBy === 'newest' ? timeB - timeA : timeA - timeB
    })

  // Get unique formats for filter
  const formats = Array.from(new Set(history.map(item => item.format)))

  const handleExport = () => {
    const dataStr = JSON.stringify(history, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = `barcode-history-${new Date().toISOString().split('T')[0]}.json`
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  if (history.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-white dark:bg-gray-800">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            No Scan History
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Your scanned codes will appear here
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Scan History
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Export history"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={onClearHistory}
              className="p-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              title="Clear all history"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search scanned codes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All formats</option>
            {formats.map(format => (
              <option key={format} value={format}>{format}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest')}
            className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {/* Results count */}
        <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          {filteredHistory.length} of {history.length} items
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto">
        {filteredHistory.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Filter className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No items match your search
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredHistory.map((item) => (
              <HistoryItem
                key={item.id}
                item={item}
                onSelect={() => onSelectScan(item)}
                onDelete={() => item.id && onDeleteScan(item.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}