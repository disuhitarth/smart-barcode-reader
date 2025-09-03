'use client'

import { useState } from 'react'
import { Brain, ChevronDown, ChevronRight, Loader2, Lightbulb } from 'lucide-react'
import { ScanResult } from '@/types'

interface AIInsightsProps {
  scanResult: ScanResult
  insights: any
  loading: boolean
}

export function AIInsights({ scanResult, insights, loading }: AIInsightsProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  if (loading) {
    return (
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <Brain className="w-4 h-4" />
            AI Insights
          </h3>
        </div>
        
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Analyzing code...</span>
          </div>
        </div>
      </div>
    )
  }

  if (!insights) {
    return (
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <Brain className="w-4 h-4" />
            AI Insights
          </h3>
        </div>
        
        <div className="text-center py-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            AI analysis not available
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
      >
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <Brain className="w-4 h-4" />
          AI Insights
        </h3>
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="px-4 pb-4">
          {/* Main Interpretation */}
          {insights.interpretation && (
            <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-purple-800 dark:text-purple-300 mb-1">
                    Interpretation
                  </p>
                  <p className="text-sm text-purple-700 dark:text-purple-400">
                    {insights.interpretation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Content Type */}
          {insights.type && (
            <div className="mb-3">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Content Type
              </span>
              <div className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  insights.type === 'url' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                  insights.type === 'product' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                  insights.type === 'phone' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' :
                  insights.type === 'email' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                }`}>
                  {insights.type.toUpperCase()}
                </span>
              </div>
            </div>
          )}

          {/* URL Information */}
          {insights.urlInfo && (
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">
                Website Information
              </h4>
              <div className="space-y-2">
                {insights.urlInfo.title && (
                  <div>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Title:</span>
                    <p className="text-sm text-blue-700 dark:text-blue-300">{insights.urlInfo.title}</p>
                  </div>
                )}
                {insights.urlInfo.description && (
                  <div>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Description:</span>
                    <p className="text-sm text-blue-700 dark:text-blue-300">{insights.urlInfo.description}</p>
                  </div>
                )}
                <div>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Domain:</span>
                  <p className="text-sm text-blue-700 dark:text-blue-300">{insights.urlInfo.domain}</p>
                </div>
                <div>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Security:</span>
                  <span className={`ml-1 text-xs px-1.5 py-0.5 rounded ${
                    insights.urlInfo.isSecure 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {insights.urlInfo.isSecure ? 'Secure (HTTPS)' : 'Not Secure (HTTP)'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Suggestions */}
          {insights.suggestions && insights.suggestions.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Suggestions
              </h4>
              <ul className="space-y-1">
                {insights.suggestions.map((suggestion: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {suggestion}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Confidence Score */}
          {insights.confidence !== undefined && (
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-400">AI Confidence</span>
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {Math.round(insights.confidence)}%
                </span>
              </div>
              <div className="mt-1 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                <div
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${insights.confidence}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}