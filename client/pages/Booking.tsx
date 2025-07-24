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
    brands: {
      'iPhone': ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15', 'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14', 'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini', 'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini', 'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11', 'iPhone XR', 'iPhone XS Max', 'iPhone XS', 'iPhone X', 'iPhone 8 Plus', 'iPhone 8', 'iPhone 7 Plus', 'iPhone 7', 'iPhone SE (3rd gen)', 'iPhone SE (2nd gen)', 'Other iPhone'],
      'Samsung Galaxy': ['Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25', 'Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23', 'Galaxy S23 FE', 'Galaxy S22 Ultra', 'Galaxy S22+', 'Galaxy S22', 'Galaxy S21 Ultra', 'Galaxy S21+', 'Galaxy S21', 'Galaxy S21 FE', 'Galaxy S20 Ultra', 'Galaxy S20+', 'Galaxy S20', 'Galaxy S20 FE', 'Galaxy Note 20 Ultra', 'Galaxy Note 20', 'Other Samsung'],
      'Google Pixel': ['Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 8a', 'Pixel 8 Pro', 'Pixel 8', 'Pixel 7a', 'Pixel 7 Pro', 'Pixel 7', 'Pixel 6a', 'Pixel 6 Pro', 'Pixel 6', 'Pixel 5a', 'Pixel 5', 'Pixel 4a', 'Pixel 4 XL', 'Pixel 4', 'Other Pixel'],
      'Other Device': ['Other Phone Model']
    }
  },
  {
    id: 'tablet',
    name: 'Tablet',
    icon: Tablet,
    question: 'What kind of tablet is it?',
    brands: {
      'iPad': ['iPad Pro 12.9"', 'iPad Pro 11"', 'iPad Air', 'iPad (10th gen)', 'iPad (9th gen)', 'iPad mini', 'Other iPad'],
      'Samsung Galaxy Tab': ['Galaxy Tab S9 Ultra', 'Galaxy Tab S9+', 'Galaxy Tab S9', 'Galaxy Tab S8 Ultra', 'Galaxy Tab S8+', 'Galaxy Tab S8', 'Galaxy Tab A8', 'Other Samsung Tab'],
      'Microsoft Surface': ['Surface Pro 9', 'Surface Pro 8', 'Surface Go 3', 'Surface Laptop Studio', 'Other Surface'],
      'Other Device': ['Other Tablet Model']
    }
  },
  {
    id: 'computer',
    name: 'Computer',
    icon: Laptop,
    question: 'What kind of computer is it?',
    brands: {
      'MacBook': ['MacBook Pro 16"', 'MacBook Pro 14"', 'MacBook Pro 13"', 'MacBook Air 15"', 'MacBook Air 13"', 'Other MacBook'],
      'Dell': ['XPS 13', 'XPS 15', 'XPS 17', 'Inspiron 15', 'Inspiron 14', 'Latitude', 'Other Dell'],
      'HP': ['Spectre x360', 'Envy 13', 'Envy 15', 'Pavilion 15', 'EliteBook', 'Other HP'],
      'Lenovo': ['ThinkPad X1', 'ThinkPad T14', 'ThinkPad E15', 'IdeaPad 3', 'Yoga 7i', 'Other Lenovo'],
      'ASUS': ['ZenBook 14', 'ZenBook 13', 'VivoBook 15', 'ROG Zephyrus', 'TUF Gaming', 'Other ASUS'],
      'Other Device': ['Other Computer Model']
    }
  },
  {
    id: 'game-console',
    name: 'Game Console',
    icon: Gamepad2,
    question: 'What kind of game console is it?',
    brands: {
      'PlayStation': ['PlayStation 5', 'PlayStation 5 Digital', 'PlayStation 4 Pro', 'PlayStation 4', 'PlayStation 3', 'Other PlayStation'],
      'Xbox': ['Xbox Series X', 'Xbox Series S', 'Xbox One X', 'Xbox One S', 'Xbox One', 'Xbox 360', 'Other Xbox'],
      'Nintendo Switch': ['Nintendo Switch OLED', 'Nintendo Switch', 'Nintendo Switch Lite', 'Other Nintendo'],
      'Other Device': ['Other Console Model']
    }
  },
  {
    id: 'something-else',
    name: 'Something else',
    icon: Settings,
    question: 'What device do you need help with?',
    brands: {
      'Other Device': ['Other Device Model']
    }
  }
];



export default function Booking() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [step, setStep] = useState<'device' | 'brand'>('device');

  const selectedDeviceType = deviceTypes.find(d => d.id === selectedDevice);
  const availableModels = selectedDeviceType && selectedBrand ? selectedDeviceType.brands[selectedBrand as keyof typeof selectedDeviceType.brands] || [] : [];

  const handleDeviceSelect = (deviceId: string) => {
    setSelectedDevice(deviceId);
    setSelectedBrand('');
    setSelectedModel('');
    setStep('brand');
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    setSelectedModel('');
  };

  const handleBack = () => {
    setStep('device');
    setSelectedDevice(null);
    setSelectedBrand('');
    setSelectedModel('');
  };

  const handleContinue = () => {
    // Handle continue logic
    console.log('Continue with:', selectedDevice, selectedBrand, selectedModel);
  };

  const canContinue = selectedBrand && selectedModel;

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
                    <Select value={selectedBrand} onValueChange={handleBrandChange}>
                      <SelectTrigger className="w-full h-12 border-2 border-gray-300">
                        <SelectValue placeholder="Select a brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(selectedDeviceType.brands).map((brand) => (
                          <SelectItem key={brand} value={brand}>
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedBrand && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Model
                      </label>
                      <Select value={selectedModel} onValueChange={setSelectedModel}>
                        <SelectTrigger className="w-full h-12 border-2 border-gray-300">
                          <SelectValue placeholder="Select a model" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableModels.map((model) => (
                            <SelectItem key={model} value={model}>
                              {model}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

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
                    disabled={!canContinue}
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
                    <>
                      <p className="text-xs text-gray-500 mt-1">{selectedBrand}</p>
                      {selectedModel && (
                        <p className="text-xs text-gray-500">{selectedModel}</p>
                      )}
                    </>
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
