'use client'

import { useState, useEffect } from 'react'
import { CameraView } from '@/components/scanner/CameraView'
import { ResultPanel } from '@/components/results/ResultPanel'
import { HistoryPanel } from '@/components/history/HistoryPanel'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { ScanResult } from '@/types'

export default function Home() {
  const [currentScan, setCurrentScan] = useState<ScanResult | null>(null)
  const [isScanning, setIsScanning] = useState(true)
  const [activeView, setActiveView] = useState<'scanner' | 'history'>('scanner')
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([])

  // Handle successful scan
  const handleScanSuccess = (result: ScanResult) => {
    setCurrentScan(result)
    setIsScanning(false)
    
    // Add to history
    const newHistoryItem = {
      ...result,
      id: Date.now().toString(),
      timestamp: new Date(),
    }
    setScanHistory(prev => [newHistoryItem, ...prev])
  }

  // Start new scan
  const handleNewScan = () => {
    setCurrentScan(null)
    setIsScanning(true)
  }

  // Clear current scan
  const handleClearScan = () => {
    setCurrentScan(null)
  }

  // Save scan to history
  const handleSaveScan = (scan: ScanResult) => {
    const historyItem = {
      ...scan,
      id: Date.now().toString(),
      timestamp: new Date(),
    }
    setScanHistory(prev => {
      const exists = prev.find(item => item.data === scan.data)
      if (exists) return prev
      return [historyItem, ...prev]
    })
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeView === 'scanner' ? (
          <div className="flex-1 flex flex-col lg:flex-row">
            {/* Camera Section */}
            <div className="flex-1 flex flex-col">
              <CameraView
                isScanning={isScanning}
                onScanSuccess={handleScanSuccess}
                onError={(error) => console.error('Scan error:', error)}
              />
            </div>

            {/* Results Section */}
            <div className="lg:w-96 lg:border-l border-gray-200 dark:border-gray-700">
              <ResultPanel
                scanResult={currentScan}
                onNewScan={handleNewScan}
                onClearScan={handleClearScan}
                onSaveScan={handleSaveScan}
              />
            </div>
          </div>
        ) : (
          <HistoryPanel
            history={scanHistory}
            onSelectScan={(scan) => {
              setCurrentScan(scan)
              setActiveView('scanner')
            }}
            onDeleteScan={(id) => {
              setScanHistory(prev => prev.filter(item => item.id !== id))
            }}
            onClearHistory={() => setScanHistory([])}
          />
        )}
      </main>

      <Navigation
        activeView={activeView}
        onViewChange={setActiveView}
        scanCount={scanHistory.length}
      />
    </div>
  )
}