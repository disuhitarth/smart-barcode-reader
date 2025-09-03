// Core types for the barcode scanner application

export interface ScanResult {
  id?: string
  data: string
  format: string
  timestamp?: Date
  confidence?: number
  boundingBox?: BoundingBox
  aiInsights?: AIInsights
  metadata?: ScanMetadata
}

export interface BoundingBox {
  x: number
  y: number
  width: number
  height: number
}

export interface AIInsights {
  interpretation: string
  type: 'url' | 'product' | 'text' | 'phone' | 'email' | 'unknown'
  confidence: number
  productInfo?: ProductInfo
  urlInfo?: URLInfo
  suggestions?: string[]
}

export interface ProductInfo {
  name?: string
  brand?: string
  description?: string
  price?: string
  image?: string
  category?: string
  upc?: string
}

export interface URLInfo {
  title?: string
  description?: string
  domain: string
  favicon?: string
  isSecure: boolean
}

export interface ScanMetadata {
  deviceType: 'mobile' | 'desktop'
  cameraType: 'front' | 'back' | 'webcam'
  resolution: string
  location?: GeolocationCoordinates
  userAgent: string
}

export interface CameraDevice {
  deviceId: string
  label: string
  kind: MediaDeviceKind
}

export interface ScannerConfig {
  enableAI: boolean
  autoSave: boolean
  soundEnabled: boolean
  vibrationEnabled: boolean
  preferredCamera: 'front' | 'back' | 'auto'
  scanDelay: number
}

export interface HistoryFilter {
  dateRange?: {
    start: Date
    end: Date
  }
  format?: string
  type?: string
  searchQuery?: string
}

export interface ExportOptions {
  format: 'csv' | 'json' | 'pdf'
  includeAI: boolean
  includeMetadata: boolean
  dateRange?: {
    start: Date
    end: Date
  }
}

// UI State Types
export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
}

export interface ModalState {
  isOpen: boolean
  type?: 'settings' | 'export' | 'manual-entry' | 'scan-details'
  data?: any
}

// API Types
export interface APIResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ScanRequest {
  image: string // base64 encoded image
  format?: string
  enableAI?: boolean
}

export interface AIRequest {
  code: string
  format: string
  context?: string
}

// Store Types
export interface ScannerStore {
  // Camera state
  isScanning: boolean
  cameraDevice: CameraDevice | null
  cameraPermission: 'granted' | 'denied' | 'prompt'
  availableDevices: CameraDevice[]
  
  // Scan results
  currentScan: ScanResult | null
  detectedCodes: ScanResult[]
  
  // History
  scanHistory: ScanResult[]
  historyFilters: HistoryFilter
  
  // UI state
  isLoading: boolean
  activeModal: ModalState
  toasts: ToastMessage[]
  config: ScannerConfig
  
  // Actions
  setScanResult: (result: ScanResult | null) => void
  addToHistory: (scan: ScanResult) => void
  updateConfig: (config: Partial<ScannerConfig>) => void
  showToast: (toast: Omit<ToastMessage, 'id'>) => void
  dismissToast: (id: string) => void
}