import React, { useState } from 'react';
import { PlayerInfo } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface PlayerInfoFormProps {
  onValidate: (playerInfo: PlayerInfo) => void;
  isLoading?: boolean;
  error?: string;
  initialData?: Partial<PlayerInfo>;
}

const SERVERS = [
  { id: 'server1', name: 'Server 1 - Asia' },
  { id: 'server2', name: 'Server 2 - Europe' },
  { id: 'server3', name: 'Server 3 - America' },
  { id: 'server4', name: 'Server 4 - Global' },
];

export const PlayerInfoForm: React.FC<PlayerInfoFormProps> = ({
  onValidate,
  isLoading = false,
  error,
  initialData,
}) => {
  const [uid, setUid] = useState(initialData?.uid || '');
  const [playerId, setPlayerId] = useState(initialData?.playerId || '');
  const [server, setServer] = useState(initialData?.server || '');
  const [nickname, setNickname] = useState(initialData?.nickname || '');
  const [validationError, setValidationError] = useState('');

  const handleValidate = () => {
    setValidationError('');

    // Validation
    if (!uid.trim()) {
      setValidationError('โปรดกรอก UID');
      return;
    }
    if (!playerId.trim()) {
      setValidationError('โปรดกรอก Player ID');
      return;
    }
    if (!server) {
      setValidationError('โปรดเลือก Server');
      return;
    }

    // Mock validation - in real app, call API
    const mockNickname = `Player_${playerId.slice(-4)}`;

    onValidate({
      uid: uid.trim(),
      playerId: playerId.trim(),
      server,
      nickname: mockNickname,
      isValidated: true,
    });
  };

  const isFormValid = uid.trim() && playerId.trim() && server;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">ข้อมูลผู้เล่น</CardTitle>
        <CardDescription>
          กรุณากรอกข้อมูลของคุณและเลือก Server เพื่อตรวจสอบความถูกต้อง
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Error Alert */}
        {(validationError || error) && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{validationError || error}</AlertDescription>
          </Alert>
        )}

        {/* Input Fields */}
        <div className="space-y-4">
          {/* UID Input */}
          <div className="space-y-2">
            <Label htmlFor="uid" className="text-base font-semibold">
              UID
            </Label>
            <Input
              id="uid"
              placeholder="กรอก UID ของคุณ"
              value={uid}
              onChange={(e) => setUid(e.target.value)}
              disabled={isLoading}
              className="h-10 text-base"
            />
            <p className="text-xs text-gray-500">
              UID คือรหัสประจำตัวเฉพาะของผู้เล่น
            </p>
          </div>

          {/* Player ID Input */}
          <div className="space-y-2">
            <Label htmlFor="playerId" className="text-base font-semibold">
              Player ID
            </Label>
            <Input
              id="playerId"
              placeholder="กรอก Player ID ของคุณ"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
              disabled={isLoading}
              className="h-10 text-base"
            />
            <p className="text-xs text-gray-500">
              Player ID ที่ใช้เข้าเล่นเกม
            </p>
          </div>

          {/* Server Selection */}
          <div className="space-y-2">
            <Label htmlFor="server" className="text-base font-semibold">
              Server
            </Label>
            <Select value={server} onValueChange={setServer} disabled={isLoading}>
              <SelectTrigger id="server" className="h-10 text-base">
                <SelectValue placeholder="เลือก Server" />
              </SelectTrigger>
              <SelectContent>
                {SERVERS.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">
              เลือก Server ที่คุณเล่นอยู่
            </p>
          </div>
        </div>

        {/* Validation Display */}
        {nickname && (
          <div className="rounded-lg bg-blue-50 p-4 border border-blue-200">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900">
                  ชื่อตัวละคร
                </p>
                <p className="text-lg font-bold text-blue-700 mt-1">
                  {nickname}
                </p>
                <p className="text-xs text-blue-600 mt-2">
                  โปรดตรวจสอบความถูกต้องก่อนดำเนินการต่อ
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Validate Button */}
        <Button
          onClick={handleValidate}
          disabled={!isFormValid || isLoading}
          className="w-full h-11 text-base font-semibold"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              กำลังตรวจสอบ...
            </>
          ) : (
            'ตรวจสอบข้อมูล'
          )}
        </Button>
      </CardContent>
    </Card>
  );
};
