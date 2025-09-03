'use client'

import { useRef, useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import jsQR from 'jsqr'
// import Quagga from 'quagga' // Removed for initial setup
import { Camera, CameraOff, RotateCcw, Zap, ZapOff } from 'lucide-react'
import { ScanResult } from '@/types'

interface CameraViewProps {
  isScanning: boolean
  onScanSuccess: (result: ScanResult) => void
  onError: (error: string) => void
}

export function CameraView({ isScanning, onScanSuccess, onError }: CameraViewProps) {
  const webcamRef = useRef<Webcam>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment')
  const [hasFlash, setHasFlash] = useState(false)
  const [flashEnabled, setFlashEnabled] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  // Initialize Quagga for 1D barcode scanning - disabled for initial setup
  // useEffect(() => {
  //   if (isScanning && webcamRef.current?.video) {
  //     initQuagga()
  //   }
  //   return () => {
  //     if (Quagga.initialized) {
  //       Quagga.stop()
  //     }
  //   }
  // }, [isScanning, facingMode])

  // QR code scanning loop
  useEffect(() => {
    let intervalId: NodeJS.Timeout

    if (isScanning && !isProcessing) {
      intervalId = setInterval(() => {
        captureAndScan()
      }, 500) // Scan every 500ms
    }

    return () => {
      if (intervalId) clearInterval(intervalId)
    }
  }, [isScanning, isProcessing])

  // Disabled Quagga for initial setup - will focus on QR codes first
  // const initQuagga = () => {
  //   const video = webcamRef.current?.video
  //   if (!video) return
  //   // Quagga initialization code here
  // }

  const captureAndScan = async () => {
    if (!webcamRef.current || !canvasRef.current || isProcessing) return

    setIsProcessing(true)

    try {
      const video = webcamRef.current.video
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')

      if (!video || !context) return

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0, canvas.width, canvas.height)

      const imageData = context.getImageData(0, 0, canvas.width, canvas.height)
      const qrCode = jsQR(imageData.data, imageData.width, imageData.height)

      if (qrCode) {
        handleScanResult({
          data: qrCode.data,
          format: 'QR_CODE',
          confidence: 100,
          boundingBox: {
            x: qrCode.location.topLeftCorner.x,
            y: qrCode.location.topLeftCorner.y,
            width: qrCode.location.bottomRightCorner.x - qrCode.location.topLeftCorner.x,
            height: qrCode.location.bottomRightCorner.y - qrCode.location.topLeftCorner.y
          }
        })
      }
    } catch (error) {
      console.error('Scan error:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleScanResult = (result: Omit<ScanResult, 'timestamp'>) => {
    if (result.data && result.data.length > 0) {
      onScanSuccess({
        ...result,
        timestamp: new Date()
      })
    }
  }

  const toggleCamera = () => {
    setFacingMode(current => current === 'user' ? 'environment' : 'user')
  }

  const toggleFlash = () => {
    if (hasFlash) {
      setFlashEnabled(!flashEnabled)
      // Note: Flash control via WebRTC is limited in browsers
      // This would need native implementation or WebRTC constraints
    }
  }

  const handleUserMediaError = (error: string | DOMException) => {
    console.error('Camera access error:', error)
    setCameraError(typeof error === 'string' ? error : error.message)
    onError(typeof error === 'string' ? error : error.message)
  }

  if (cameraError) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
        <div className="text-center p-8">
          <CameraOff className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Camera Access Required
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Please allow camera access to scan barcodes
          </p>
          <button
            onClick={() => {
              setCameraError(null)
              window.location.reload()
            }}
            className="btn btn-primary btn-md"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 relative bg-black">
      {/* Camera Stream */}
      <Webcam
        ref={webcamRef}
        audio={false}
        width="100%"
        height="100%"
        videoConstraints={{
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }}
        onUserMediaError={handleUserMediaError}
      />

      {/* Hidden canvas for image processing */}
      <canvas
        ref={canvasRef}
        style={{ display: 'none' }}
      />

      {/* Scanning Overlay */}
      {isScanning && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Scan area frame */}
          <div className="absolute inset-4 border-2 border-white/50 rounded-lg">
            <div className="absolute inset-0">
              {/* Corner indicators */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-primary-500" />
              <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-primary-500" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-primary-500" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-primary-500" />
              
              {/* Scanning line animation */}
              <div className="absolute inset-x-0 top-0 h-0.5 bg-primary-500 scan-line" />
            </div>
          </div>
          
          {/* Instruction text */}
          <div className="absolute bottom-20 left-0 right-0 text-center">
            <div className="bg-black/50 text-white px-4 py-2 rounded-full inline-block">
              {isProcessing ? 'Processing...' : 'Point camera at barcode or QR code'}
            </div>
          </div>
        </div>
      )}

      {/* Camera Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button
          onClick={toggleCamera}
          className="p-3 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
          title="Switch Camera"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        
        {hasFlash && (
          <button
            onClick={toggleFlash}
            className={`p-3 rounded-full transition-colors ${
              flashEnabled
                ? 'bg-yellow-500 text-black'
                : 'bg-black/50 text-white hover:bg-black/70'
            }`}
            title="Toggle Flash"
          >
            {flashEnabled ? (
              <Zap className="w-5 h-5" />
            ) : (
              <ZapOff className="w-5 h-5" />
            )}
          </button>
        )}
      </div>

      {/* Camera status indicator */}
      <div className="absolute top-4 left-4">
        <div className="flex items-center gap-2 bg-black/50 text-white px-3 py-2 rounded-full">
          <Camera className="w-4 h-4" />
          <span className="text-sm">
            {isScanning ? 'Scanning...' : 'Ready'}
          </span>
        </div>
      </div>
    </div>
  )
}