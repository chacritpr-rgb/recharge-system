import React from 'react';
import { Package } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Check, Zap, Gift } from 'lucide-react';
import { cn } from '../lib/utils';

interface PackageCardProps {
  package: Package;
  isSelected: boolean;
  onSelect: (pkg: Package) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  package: pkg,
  isSelected,
  onSelect,
}) => {
  return (
    <Card
      onClick={() => onSelect(pkg)}
      className={cn(
        'relative cursor-pointer transition-all duration-200 overflow-hidden',
        'hover:shadow-lg hover:scale-105',
        isSelected
          ? 'ring-2 ring-blue-500 shadow-lg scale-105'
          : 'hover:shadow-md'
      )}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-0 right-0 bg-blue-500 text-white p-2 rounded-bl-lg">
          <Check className="h-5 w-5" />
        </div>
      )}

      {/* Badge Container */}
      {(pkg.badge || pkg.discount || pkg.points) && (
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {pkg.badge && (
            <Badge
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold"
              variant="default"
            >
              <Zap className="h-3 w-3 mr-1" />
              {pkg.badge}
            </Badge>
          )}
          {pkg.discount && (
            <Badge
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold"
              variant="default"
            >
              -{pkg.discount}%
            </Badge>
          )}
          {pkg.points && (
            <Badge
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold"
              variant="default"
            >
              <Gift className="h-3 w-3 mr-1" />
              +{pkg.points} แต้ม
            </Badge>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Package Name and Amount */}
        <div>
          <h3 className="text-lg font-bold text-gray-900">{pkg.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{pkg.description}</p>
        </div>

        {/* Amount Display */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            จำนวนที่ได้รับ
          </p>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {pkg.amount.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">{pkg.currency}</p>
        </div>

        {/* Price Display */}
        <div className="border-t pt-4">
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            ราคา
          </p>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            ฿{pkg.price.toLocaleString('th-TH', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {/* Benefits Summary */}
        {(pkg.discount || pkg.points) && (
          <div className="bg-green-50 rounded-lg p-3 border border-green-200">
            <p className="text-xs font-semibold text-green-900 mb-2">
              สิทธิประโยชน์
            </p>
            <ul className="space-y-1">
              {pkg.discount && (
                <li className="text-sm text-green-700 flex items-center">
                  <span className="inline-block w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></span>
                  ประหยัด ฿
                  {((pkg.price * pkg.discount) / 100).toLocaleString('th-TH', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </li>
              )}
              {pkg.points && (
                <li className="text-sm text-green-700 flex items-center">
                  <span className="inline-block w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></span>
                  รับแต้มพิเศษ {pkg.points} แต้ม
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
};
