import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Smartphone,
  Tablet,
  Laptop,
  Gamepad2,
  Clock,
  MapPin,
  MessageCircle,
  CheckCircle,
  Settings,
  ArrowLeft
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const deviceTypes = [
  {
    id: 'phone',
    name: 'Phone',
    icon: Smartphone,
    question: 'What kind of phone is it?',
    brands: ['iPhone', 'Samsung Galaxy', 'Google Pixel', 'Other Device']
  },
  {
    id: 'tablet',
    name: 'Tablet',
    icon: Tablet,
    question: 'What kind of tablet is it?',
    brands: ['iPad', 'Samsung Galaxy Tab', 'Microsoft Surface', 'Other Device']
  },
  {
    id: 'computer',
    name: 'Computer',
    icon: Laptop,
    question: 'What kind of computer is it?',
    brands: ['MacBook', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Other Device']
  },
  {
    id: 'game-console',
    name: 'Game Console',
    icon: Gamepad2,
    question: 'What kind of game console is it?',
    brands: ['PlayStation', 'Xbox', 'Nintendo Switch', 'Other Device']
  },
  {
    id: 'something-else',
    name: 'Something else',
    icon: Settings,
    question: 'What device do you need help with?',
    brands: ['Other Device']
  }
];



export default function Booking() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [step, setStep] = useState<'device' | 'brand'>('device');

  const selectedDeviceType = deviceTypes.find(d => d.id === selectedDevice);

  const handleDeviceSelect = (deviceId: string) => {
    setSelectedDevice(deviceId);
    setSelectedBrand('');
    setStep('brand');
  };

  const handleBack = () => {
    setStep('device');
    setSelectedDevice(null);
    setSelectedBrand('');
  };

  const handleContinue = () => {
    // Handle continue logic
    console.log('Continue with:', selectedDevice, selectedBrand);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with logo */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="text-xl font-bold text-gray-900">
            downtownmobile
            <div className="text-xs text-gray-500 font-normal">by downtown mobile</div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-12">
          {/* Main Content */}
          <div className="flex-1">
            {step === 'device' && (
              <>
                <div className="mb-12">
                  <h1 className="text-4xl font-normal text-gray-900 mb-4">
                    What can we help you with today?
                  </h1>
                  <p className="text-gray-600">
                    Get a free consultation and fast repair.
                  </p>
                </div>

                {/* Device Selection Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {deviceTypes.slice(0, 4).map((device) => {
                    const Icon = device.icon;

                    return (
                      <Card
                        key={device.id}
                        className="p-8 cursor-pointer transition-all border-2 border-gray-200 hover:border-gray-300"
                        onClick={() => handleDeviceSelect(device.id)}
                      >
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-6">
                            <Icon className="h-16 w-16 text-gray-600" />
                          </div>
                          <h3 className="text-xl font-medium text-gray-900">{device.name}</h3>
                        </div>
                      </Card>
                    );
                  })}

                  {/* Something else card */}
                  <Card
                    className="p-8 cursor-pointer transition-all border-2 border-gray-200 hover:border-gray-300"
                    onClick={() => handleDeviceSelect('something-else')}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-6">
                        <Settings className="h-16 w-16 text-gray-600" />
                      </div>
                      <h3 className="text-xl font-medium text-gray-900">Something else</h3>
                    </div>
                  </Card>
                </div>
              </>
            )}

            {step === 'brand' && selectedDeviceType && (
              <>
                <div className="mb-12">
                  <h1 className="text-4xl font-normal text-gray-900 mb-4">
                    {selectedDeviceType.question}
                  </h1>
                  <p className="text-gray-600">
                    You're in good hands—we do 50,000 repairs every month.
                  </p>
                </div>

                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Brand
                    </label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger className="w-full h-12 border-2 border-gray-300">
                        <SelectValue placeholder="Select a brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedDeviceType.brands.map((brand) => (
                          <SelectItem key={brand} value={brand}>
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="text-sm text-gray-600">
                    Is this device covered by a protection plan?{' '}
                    <button className="text-blue-600 underline">
                      Start a claim
                    </button>{' '}
                    for the best price.
                  </div>

                  <div className="text-sm text-gray-600">
                    Have questions?{' '}
                    <button className="text-blue-600 underline">
                      Learn more.
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-12">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    className="flex items-center"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>

                  <Button
                    onClick={handleContinue}
                    disabled={!selectedBrand}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8"
                  >
                    Continue
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="w-80 space-y-8">
            {/* Summary */}
            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-6">Summary</h2>

              <div className="flex items-start mb-6">
                <div className="w-16 h-16 bg-gray-100 rounded-lg mr-4 flex items-center justify-center">
                  {selectedDeviceType ? (
                    <selectedDeviceType.icon className="h-8 w-8 text-gray-600" />
                  ) : (
                    <Settings className="h-8 w-8 text-gray-600" />
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Device repair</h3>
                  <p className="text-sm text-gray-600">
                    {selectedDeviceType ? selectedDeviceType.name : 'Other Device'}
                  </p>
                  {step === 'brand' && selectedBrand && (
                    <p className="text-xs text-gray-500 mt-1">{selectedBrand}</p>
                  )}
                  {step === 'brand' && (
                    <button className="text-xs text-blue-600 underline mt-1">
                      Change
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Visit details */}
            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-6">Visit details</h2>

              <div className="space-y-4">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-3" />
                  <span>Store location</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-5 w-5 mr-3" />
                  <span>Date and time</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MessageCircle className="h-5 w-5 mr-3" />
                  <span>Contact details</span>
                </div>
              </div>
            </div>

            {/* About our repairs */}
            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-6">About our repairs</h2>

              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">1-year limited warranty</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Fast turnaround</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Free diagnostics</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Low price guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
