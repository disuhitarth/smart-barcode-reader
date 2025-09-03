'use client'

import { useState, useEffect } from 'react'
import { Copy, Search, Save, X, RotateCcw, ExternalLink } from 'lucide-react'
import { ScanResult } from '@/types'
import { ActionButtons } from './ActionButtons'
import { AIInsights } from './AIInsights'
import { ProductInfo } from './ProductInfo'

interface ResultPanelProps {
  scanResult: ScanResult | null
  onNewScan: () => void
  onClearScan: () => void
  onSaveScan: (scan: ScanResult) => void
}

export function ResultPanel({ scanResult, onNewScan, onClearScan, onSaveScan }: ResultPanelProps) {
  const [copySuccess, setCopySuccess] = useState(false)
  const [aiInsights, setAiInsights] = useState<any>(null)
  const [loadingAI, setLoadingAI] = useState(false)

  // Reset copy success state when scan changes
  useEffect(() => {
    setCopySuccess(false)
    setAiInsights(null)
  }, [scanResult])

  // Fetch AI insights when scan result changes
  useEffect(() => {
    if (scanResult?.data && !aiInsights) {
      fetchAIInsights(scanResult)
    }
  }, [scanResult])

  const fetchAIInsights = async (scan: ScanResult) => {
    setLoadingAI(true)
    try {
      // Simulate AI API call - replace with actual API
      const response = await fetch('/api/v1/ai/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: scan.data,
          format: scan.format
        })
      })
      
      if (response.ok) {
        const insights = await response.json()
        setAiInsights(insights)
      }
    } catch (error) {
      console.error('Failed to fetch AI insights:', error)
    } finally {
      setLoadingAI(false)
    }
  }

  const handleCopyToClipboard = async () => {
    if (!scanResult?.data) return

    try {
      await navigator.clipboard.writeText(scanResult.data)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleSearchOnline = () => {
    if (!scanResult?.data) return

    const searchUrl = isURL(scanResult.data)
      ? scanResult.data
      : `https://www.google.com/search?q=${encodeURIComponent(scanResult.data)}`
    
    window.open(searchUrl, '_blank')
  }

  const handleSave = () => {
    if (scanResult) {
      onSaveScan(scanResult)
    }
  }

  const isURL = (text: string): boolean => {
    try {
      new URL(text)
      return true
    } catch {
      return text.startsWith('http://') || text.startsWith('https://')
    }
  }

  const getDataType = (data: string): string => {
    if (isURL(data)) return 'URL'
    if (/^\d{12,14}$/.test(data)) return 'UPC/EAN'
    if (/^[\d\s\-\+\(\)]+$/.test(data)) return 'Phone'
    if (data.includes('@')) return 'Email'
    return 'Text'
  }

  if (!scanResult) {
    return (
      <div className="h-full flex items-center justify-center p-6 bg-white dark:bg-gray-800">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Ready to Scan
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Point your camera at a barcode or QR code to get started
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Scan Result
        </h2>
        <button
          onClick={onClearScan}
          className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title="Clear result"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scroll container */}
      <div className="flex-1 overflow-y-auto">
        {/* Scan Details */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Content
              </label>
              <div className="mt-1 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border">
                <p className="text-sm text-gray-900 dark:text-gray-100 font-mono break-all">
                  {scanResult.data}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Format
                </label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">
                  {scanResult.format}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Type
                </label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">
                  {getDataType(scanResult.data)}
                </p>
              </div>
            </div>

            {scanResult.confidence && (
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Confidence
                </label>
                <div className="mt-1">
                  <div className="bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${scanResult.confidence}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {Math.round(scanResult.confidence)}%
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <ActionButtons
          scanResult={scanResult}
          onCopy={handleCopyToClipboard}
          onSearch={handleSearchOnline}
          onSave={handleSave}
          copySuccess={copySuccess}
        />

        {/* AI Insights */}
        <AIInsights
          scanResult={scanResult}
          insights={aiInsights}
          loading={loadingAI}
        />

        {/* Product Info (if applicable) */}
        {aiInsights?.productInfo && (
          <ProductInfo productInfo={aiInsights.productInfo} />
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <button
            onClick={onNewScan}
            className="flex-1 btn btn-primary btn-md"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Scan Again
          </button>
        </div>
      </div>
    </div>
  )
}