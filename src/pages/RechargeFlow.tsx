import React, { useState } from 'react';
import { PlayerInfo, Package, RechargeSession } from '../types';
import { PlayerInfoForm } from '../components/PlayerInfoForm';
import { PackageSelection } from '../components/PackageSelection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

// Mock package data
const MOCK_PACKAGES: Package[] = [
  {
    id: 'pkg-1',
    name: 'Starter Pack',
    amount: 100,
    currency: 'Diamond',
    price: 49,
    description: 'เหมาะสำหรับผู้เริ่มต้น',
  },
  {
    id: 'pkg-2',
    name: 'Popular Pack',
    amount: 500,
    currency: 'Diamond',
    price: 199,
    discount: 10,
    points: 50,
    badge: 'ยอดนิยม',
    description: 'ราคาดีที่สุด',
  },
  {
    id: 'pkg-3',
    name: 'Premium Pack',
    amount: 1000,
    currency: 'Diamond',
    price: 349,
    discount: 15,
    points: 150,
    badge: 'ประหยัด',
    description: 'สำหรับผู้เล่นจริง',
  },
  {
    id: 'pkg-4',
    name: 'Ultimate Pack',
    amount: 2500,
    currency: 'Diamond',
    price: 799,
    discount: 20,
    points: 500,
    badge: 'ท็อป',
    description: 'ประหยัดสูงสุด',
  },
  {
    id: 'pkg-5',
    name: 'Gold Bundle',
    amount: 5000,
    currency: 'Gold',
    price: 1299,
    discount: 25,
    points: 1000,
    badge: 'ท็อป',
    description: 'ชุดทองคำ',
  },
  {
    id: 'pkg-6',
    name: 'Legendary Pack',
    amount: 10000,
    currency: 'Gold',
    price: 2299,
    discount: 30,
    points: 2000,
    badge: 'ท็อป',
    description: 'ชุดตำนาน',
  },
];

type Step = 'player-info' | 'package-selection' | 'summary';

interface RechargeFlowState extends RechargeSession {
  currentStep: Step;
}

export const RechargeFlow: React.FC = () => {
  const [state, setState] = useState<RechargeFlowState>({
    playerInfo: {
      uid: '',
      playerId: '',
      server: '',
      nickname: '',
      isValidated: false,
    },
    selectedPackage: null,
    status: 'idle',
    currentStep: 'player-info',
  });

  const handlePlayerInfoValidate = (playerInfo: PlayerInfo) => {
    setState((prev) => ({
      ...prev,
      playerInfo,
      currentStep: 'package-selection',
      status: 'idle',
    }));
  };

  const handlePackageSelect = (pkg: Package) => {
    setState((prev) => ({
      ...prev,
      selectedPackage: pkg,
    }));
  };

  const handleProceedToSummary = () => {
    setState((prev) => ({
      ...prev,
      currentStep: 'summary',
    }));
  };

  const handleConfirmPayment = () => {
    setState((prev) => ({
      ...prev,
      status: 'processing',
    }));

    // Simulate payment processing
    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        status: 'completed',
      }));
    }, 2000);
  };

  const handleReset = () => {
    setState({
      playerInfo: {
        uid: '',
        playerId: '',
        server: '',
        nickname: '',
        isValidated: false,
      },
      selectedPackage: null,
      status: 'idle',
      currentStep: 'player-info',
    });
  };

  const handleBackToPackages = () => {
    setState((prev) => ({
      ...prev,
      currentStep: 'package-selection',
    }));
  };

  const handleBackToPlayerInfo = () => {
    setState((prev) => ({
      ...prev,
      currentStep: 'player-info',
      playerInfo: {
        ...prev.playerInfo,
        isValidated: false,
      },
    }));
  };

  // Step indicator
  const steps: { id: Step; label: string; completed: boolean }[] = [
    {
      id: 'player-info',
      label: 'ข้อมูลผู้เล่น',
      completed: state.playerInfo.isValidated,
    },
    {
      id: 'package-selection',
      label: 'เลือกแพ็กเกจ',
      completed: state.selectedPackage !== null,
    },
    {
      id: 'summary',
      label: 'สรุปและชำระเงิน',
      completed: state.status === 'completed',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            เติมเงินเข้าบัญชี
          </h1>
          <p className="text-gray-600 text-lg">
            ประสบการณ์การเติมเงินที่ลื่นไหลและปลอดภัย
          </p>
        </div>

        {/* Step Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div
                  className={cn(
                    'flex flex-col items-center',
                    state.currentStep === step.id && 'opacity-100',
                    state.currentStep !== step.id && 'opacity-50'
                  )}
                >
                  <div
                    className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2 transition-all',
                      step.completed
                        ? 'bg-green-500 text-white'
                        : state.currentStep === step.id
                          ? 'bg-blue-500 text-white ring-4 ring-blue-200'
                          : 'bg-gray-200 text-gray-600'
                    )}
                  >
                    {step.completed ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center">
                    {step.label}
                  </span>
                </div>

                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'flex-1 h-1 mx-4 rounded transition-all',
                      step.completed ? 'bg-green-500' : 'bg-gray-200'
                    )}
                  ></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Form */}
          <div className="lg:col-span-2">
            {state.currentStep === 'player-info' && (
              <PlayerInfoForm
                onValidate={handlePlayerInfoValidate}
                isLoading={state.status === 'validating'}
                initialData={state.playerInfo}
              />
            )}

            {state.currentStep === 'package-selection' && (
              <div className="space-y-6">
                <PackageSelection
                  packages={MOCK_PACKAGES}
                  onSelect={handlePackageSelect}
                  selectedPackage={state.selectedPackage}
                  onProceed={handleProceedToSummary}
                />
                <Button
                  variant="outline"
                  onClick={handleBackToPlayerInfo}
                  className="w-full"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  ย้อนกลับไปแก้ไขข้อมูล
                </Button>
              </div>
            )}

            {state.currentStep === 'summary' && (
              <Card className="border-2 border-green-200">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                  <CardTitle className="text-2xl">สรุปการเติมเงิน</CardTitle>
                  <CardDescription>
                    โปรดตรวจสอบข้อมูลก่อนชำระเงิน
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  {/* Player Info Summary */}
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      ข้อมูลผู้เล่น
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-600 uppercase">UID</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                          {state.playerInfo.uid}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase">
                          Player ID
                        </p>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                          {state.playerInfo.playerId}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase">Server</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                          {state.playerInfo.server}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase">
                          ชื่อตัวละคร
                        </p>
                        <p className="text-lg font-bold text-blue-600 mt-1">
                          {state.playerInfo.nickname}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Package Summary */}
                  {state.selectedPackage && (
                    <div className="bg-blue-50 rounded-lg p-4 space-y-3 border border-blue-200">
                      <h3 className="font-semibold text-gray-900 mb-4">
                        แพ็กเกจที่เลือก
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">แพ็กเกจ</span>
                          <span className="font-bold text-gray-900">
                            {state.selectedPackage.name}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">จำนวน</span>
                          <span className="font-bold text-blue-600 text-lg">
                            {state.selectedPackage.amount.toLocaleString()}{' '}
                            {state.selectedPackage.currency}
                          </span>
                        </div>
                        {state.selectedPackage.discount && (
                          <div className="flex justify-between items-center text-green-600">
                            <span>ส่วนลด</span>
                            <span className="font-bold">
                              -{state.selectedPackage.discount}%
                            </span>
                          </div>
                        )}
                        {state.selectedPackage.points && (
                          <div className="flex justify-between items-center text-green-600">
                            <span>แต้มโบนัส</span>
                            <span className="font-bold">
                              +{state.selectedPackage.points} แต้ม
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Total Price */}
                  {state.selectedPackage && (
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-6 text-white">
                      <p className="text-sm font-semibold opacity-90 mb-2">
                        ราคารวม
                      </p>
                      <p className="text-4xl font-bold">
                        ฿
                        {state.selectedPackage.price.toLocaleString('th-TH', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={handleBackToPackages}
                      disabled={state.status === 'processing'}
                      className="flex-1"
                    >
                      ย้อนกลับ
                    </Button>
                    <Button
                      onClick={handleConfirmPayment}
                      disabled={state.status === 'processing'}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      {state.status === 'processing'
                        ? 'กำลังประมวลผล...'
                        : 'ยืนยันและชำระเงิน'}
                    </Button>
                  </div>

                  {/* Success Message */}
                  {state.status === 'completed' && (
                    <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center space-y-4">
                      <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto" />
                      <div>
                        <h4 className="text-lg font-bold text-green-900 mb-1">
                          ชำระเงินสำเร็จ!
                        </h4>
                        <p className="text-green-700">
                          เงินของคุณจะเข้าบัญชีในอีกสักครู่
                        </p>
                      </div>
                      <Button
                        onClick={handleReset}
                        className="w-full bg-green-600 hover:bg-green-700"
                      >
                        เติมเงินอีกครั้ง
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Info Card */}
          <div>
            <Card className="sticky top-8 bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
              <CardHeader>
                <CardTitle className="text-lg">ข้อมูลการเติมเงิน</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Current Step Info */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">ขั้นตอนปัจจุบัน</h4>
                  <div className="bg-white rounded p-3 border border-indigo-200">
                    <p className="text-sm text-gray-600">
                      {state.currentStep === 'player-info'
                        ? 'กรุณากรอกข้อมูลผู้เล่นและตรวจสอบความถูกต้อง'
                        : state.currentStep === 'package-selection'
                          ? 'เลือกแพ็กเกจที่เหมาะสมกับคุณ'
                          : 'ตรวจสอบข้อมูลและชำระเงิน'}
                    </p>
                  </div>
                </div>

                {/* Player Info Display */}
                {state.playerInfo.isValidated && (
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">ข้อมูลผู้เล่น</h4>
                    <div className="bg-white rounded p-3 space-y-2 border border-green-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">ชื่อตัวละคร</span>
                        <Badge className="bg-green-100 text-green-800">
                          {state.playerInfo.nickname}
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-500">
                        <p>UID: {state.playerInfo.uid}</p>
                        <p>Server: {state.playerInfo.server}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Package Info Display */}
                {state.selectedPackage && (
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">
                      แพ็กเกจที่เลือก
                    </h4>
                    <div className="bg-white rounded p-3 space-y-2 border border-blue-200">
                      <p className="font-bold text-gray-900">
                        {state.selectedPackage.name}
                      </p>
                      <div className="text-sm space-y-1">
                        <p className="text-gray-600">
                          จำนวน:{' '}
                          <span className="font-bold text-blue-600">
                            {state.selectedPackage.amount.toLocaleString()}
                          </span>
                        </p>
                        <p className="text-gray-600">
                          ราคา:{' '}
                          <span className="font-bold text-gray-900">
                            ฿
                            {state.selectedPackage.price.toLocaleString('th-TH', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Benefits Info */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">
                    ข้อมูลเพิ่มเติม
                  </h4>
                  <div className="bg-white rounded p-3 space-y-2 text-sm text-gray-600 border border-amber-200">
                    <p>✓ การเติมเงินปลอดภัยและเข้ารหัส</p>
                    <p>✓ ไม่มีค่าธรรมเนียมแอบแฝง</p>
                    <p>✓ ได้รับเงินทันที</p>
                    <p>✓ ทีมสนับสนุน 24/7</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
