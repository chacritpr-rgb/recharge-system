import React, { useState } from 'react';
import { Package } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { PackageCard } from './PackageCard';
import { AlertCircle, ShoppingCart } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface PackageSelectionProps {
  packages: Package[];
  onSelect: (pkg: Package) => void;
  selectedPackage: Package | null;
  isLoading?: boolean;
  onProceed?: () => void;
}

export const PackageSelection: React.FC<PackageSelectionProps> = ({
  packages,
  onSelect,
  selectedPackage,
  isLoading = false,
  onProceed,
}) => {
  const [showSummary, setShowSummary] = useState(false);

  const handleProceed = () => {
    if (selectedPackage) {
      setShowSummary(true);
      onProceed?.();
    }
  };

  const handleConfirm = () => {
    // Here you would typically proceed to payment
    console.log('Proceeding with package:', selectedPackage);
  };

  return (
    <div className="w-full space-y-6">
      {/* Main Selection Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">เลือกแพ็กเกจ</CardTitle>
          <CardDescription>
            เลือกแพ็กเกจที่เหมาะสมกับคุณ เพื่อเติมเงินเข้าบัญชี
          </CardDescription>
        </CardHeader>
        <CardContent>
          {packages.length === 0 ? (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                ไม่มีแพ็กเกจที่พร้อมใช้งาน
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {packages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  package={pkg}
                  isSelected={selectedPackage?.id === pkg.id}
                  onSelect={onSelect}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Card */}
      {selectedPackage && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              สรุปการเติมเงิน
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Selected Package Info */}
            <div className="bg-white rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">แพ็กเกจที่เลือก</span>
                <span className="text-lg font-bold text-gray-900">
                  {selectedPackage.name}
                </span>
              </div>

              <div className="border-t pt-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">จำนวน</span>
                  <span className="text-lg font-bold text-blue-600">
                    {selectedPackage.amount.toLocaleString()} {selectedPackage.currency}
                  </span>
                </div>

                {selectedPackage.discount && (
                  <div className="flex justify-between items-center mb-2 text-green-600">
                    <span className="text-sm">ส่วนลด ({selectedPackage.discount}%)</span>
                    <span className="text-sm font-bold">
                      -฿
                      {((selectedPackage.price * selectedPackage.discount) / 100).toLocaleString(
                        'th-TH',
                        {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }
                      )}
                    </span>
                  </div>
                )}

                {selectedPackage.points && (
                  <div className="flex justify-between items-center mb-2 text-green-600">
                    <span className="text-sm">แต้มโบนัส</span>
                    <span className="text-sm font-bold">
                      +{selectedPackage.points} แต้ม
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t pt-3 bg-blue-50 rounded p-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">ราคารวม</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ฿
                    {selectedPackage.price.toLocaleString('th-TH', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setShowSummary(false)}
                disabled={isLoading}
                className="flex-1"
              >
                ย้อนกลับ
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={isLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                ดำเนินการชำระเงิน
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Proceed Button */}
      {!showSummary && selectedPackage && (
        <Button
          onClick={handleProceed}
          disabled={isLoading}
          className="w-full h-12 text-base font-semibold bg-green-600 hover:bg-green-700"
        >
          ถัดไป: ตรวจสอบข้อมูล
        </Button>
      )}
    </div>
  );
};
