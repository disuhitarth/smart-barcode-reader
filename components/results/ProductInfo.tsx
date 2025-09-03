'use client'

import { Package, Tag, DollarSign, Building } from 'lucide-react'
import { ProductInfo as ProductInfoType } from '@/types'

interface ProductInfoProps {
  productInfo: ProductInfoType
}

export function ProductInfo({ productInfo }: ProductInfoProps) {
  if (!productInfo || (!productInfo.name && !productInfo.brand && !productInfo.description)) {
    return null
  }

  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-3">
        <Package className="w-4 h-4" />
        Product Information
      </h3>

      <div className="space-y-4">
        {/* Product Image */}
        {productInfo.image && (
          <div className="flex justify-center">
            <img
              src={productInfo.image}
              alt={productInfo.name || 'Product'}
              className="w-24 h-24 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        )}

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-3">
          {/* Name */}
          {productInfo.name && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-start gap-2">
                <Tag className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-green-700 dark:text-green-300 mb-1">
                    Product Name
                  </p>
                  <p className="text-sm text-green-800 dark:text-green-200 font-medium">
                    {productInfo.name}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Brand */}
          {productInfo.brand && (
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start gap-2">
                <Building className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-1">
                    Brand
                  </p>
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    {productInfo.brand}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Price */}
          {productInfo.price && (
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="flex items-start gap-2">
                <DollarSign className="w-4 h-4 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-orange-700 dark:text-orange-300 mb-1">
                    Price
                  </p>
                  <p className="text-sm text-orange-800 dark:text-orange-200 font-semibold">
                    {productInfo.price}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Category */}
          {productInfo.category && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">Category:</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                {productInfo.category}
              </span>
            </div>
          )}

          {/* UPC */}
          {productInfo.upc && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">UPC:</span>
              <span className="text-xs font-mono text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                {productInfo.upc}
              </span>
            </div>
          )}
        </div>

        {/* Description */}
        {productInfo.description && (
          <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {productInfo.description}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}