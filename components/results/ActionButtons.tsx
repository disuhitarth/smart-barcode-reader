'use client'

import { Copy, Search, Save, ExternalLink, Check } from 'lucide-react'
import { ScanResult } from '@/types'

interface ActionButtonsProps {
  scanResult: ScanResult
  onCopy: () => void
  onSearch: () => void
  onSave: () => void
  copySuccess: boolean
}

export function ActionButtons({
  scanResult,
  onCopy,
  onSearch,
  onSave,
  copySuccess
}: ActionButtonsProps) {
  const isURL = (text: string): boolean => {
    try {
      new URL(text)
      return true
    } catch {
      return text.startsWith('http://') || text.startsWith('https://')
    }
  }

  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
        Quick Actions
      </h3>
      
      <div className="grid grid-cols-1 gap-2">
        {/* Copy Button */}
        <button
          onClick={onCopy}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all duration-200 ${
            copySuccess
              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400'
              : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
          }`}
        >
          {copySuccess ? (
            <>
              <Check className="w-4 h-4" />
              <span className="text-sm font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="text-sm font-medium">Copy to Clipboard</span>
            </>
          )}
        </button>

        {/* Search/Open Button */}
        <button
          onClick={onSearch}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
        >
          {isURL(scanResult.data) ? (
            <>
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm font-medium">Open URL</span>
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              <span className="text-sm font-medium">Search Online</span>
            </>
          )}
        </button>

        {/* Save Button */}
        <button
          onClick={onSave}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span className="text-sm font-medium">Save to History</span>
        </button>
      </div>

      {/* Quick Info */}
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
          <div>
            <p className="text-sm text-blue-800 dark:text-blue-300 font-medium">
              Quick Tip
            </p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
              {isURL(scanResult.data)
                ? 'Click "Open URL" to visit this website directly'
                : 'Use "Search Online" to find more information about this code'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}