import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Smartphone,
  Tablet,
  Laptop,
  Gamepad2,
  Clock,
  MapPin,
  Phone,
  CheckCircle,
  Wrench,
  Watch,
  Monitor,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

const deviceTypes = [
  {
    id: 'smartphones',
    name: 'Smartphones',
    icon: Smartphone,
    description: 'iPhone, Samsung Galaxy, Google Pixel, Motorola',
    popular: true,
    brands: [
      {
        id: 'apple',
        name: 'Apple (iPhone)',
        models: [
          'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 16e',
          'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15',
          'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14',
          'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini',
          'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini',
          'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11',
          'iPhone XR', 'iPhone XS Max', 'iPhone XS', 'iPhone X',
          'iPhone 8 Plus', 'iPhone 8', 'iPhone 7 Plus', 'iPhone 7',
          'iPhone SE (3rd gen)', 'iPhone SE (2nd gen)', 'iPhone SE (1st gen)'
        ]
      },
      {
        id: 'samsung',
        name: 'Samsung Galaxy',
        models: [
          'Galaxy S25', 'Galaxy S25+', 'Galaxy S25 Ultra',
          'Galaxy S24', 'Galaxy S24+', 'Galaxy S24 Ultra',
          'Galaxy S23', 'Galaxy S23+', 'Galaxy S23 Ultra', 'Galaxy S23 FE',
          'Galaxy S22', 'Galaxy S22+', 'Galaxy S22 Ultra',
          'Galaxy S21', 'Galaxy S21+', 'Galaxy S21 Ultra', 'Galaxy S21 FE',
          'Galaxy S20', 'Galaxy S20+', 'Galaxy S20 Ultra', 'Galaxy S20 FE',
          'Galaxy S10', 'Galaxy S10+', 'Galaxy S10e', 'Galaxy S10 5G', 'Galaxy S10 Lite',
          'Galaxy S9', 'Galaxy S9+', 'Galaxy S8', 'Galaxy S8+', 'Galaxy S8 Active',
          'Galaxy S7', 'Galaxy S7 Edge', 'Galaxy S7 Active'
        ]
      },
      {
        id: 'google',
        name: 'Google Pixel',
        models: ['All Pixel Models']
      },
      {
        id: 'motorola',
        name: 'Motorola',
        models: ['All Motorola Models']
      }
    ]
  },
  {
    id: 'tablets',
    name: 'Tablets',
    icon: Tablet,
    description: 'iPad, Samsung Galaxy Tab, Surface',
    brands: [
      {
        id: 'apple',
        name: 'Apple iPad',
        models: ['iPad', 'iPad Pro', 'iPad Mini', 'iPad Air']
      },
      {
        id: 'samsung',
        name: 'Samsung',
        models: ['Galaxy Tab Series']
      }
    ]
  },
  {
    id: 'computers',
    name: 'Computers',
    icon: Laptop,
    description: 'MacBook, Windows Laptops, iMac, Custom PCs',
    brands: [
      {
        id: 'apple-laptops',
        name: 'Apple MacBook',
        models: ['MacBook', 'MacBook Air', 'MacBook Pro']
      },
      {
        id: 'windows-laptops',
        name: 'Windows Laptops',
        models: ['Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Microsoft', 'MSI', 'Razer']
      },
      {
        id: 'apple-desktops',
        name: 'Apple Desktop',
        models: ['iMac', 'Mac Mini', 'Mac Studio']
      },
      {
        id: 'windows-desktops',
        name: 'Windows Desktop',
        models: ['Dell (Alienware)', 'HP (OMEN)', 'ASUS (ROG)', 'Acer', 'Custom Builds']
      }
    ]
  },
  {
    id: 'smartwatches',
    name: 'Smartwatches',
    icon: Watch,
    description: 'Apple Watch, Samsung Galaxy Watch',
    brands: [
      {
        id: 'apple',
        name: 'Apple',
        models: ['Apple Watch (All Series)']
      },
      {
        id: 'samsung',
        name: 'Samsung',
        models: ['Galaxy Watch']
      }
    ]
  },
  {
    id: 'consoles',
    name: 'Game Consoles',
    icon: Gamepad2,
    description: 'PlayStation, Xbox, Nintendo Switch',
    brands: [
      {
        id: 'playstation',
        name: 'PlayStation',
        models: ['PlayStation 5', 'PlayStation 4', 'PlayStation 3']
      },
      {
        id: 'xbox',
        name: 'Xbox',
        models: ['Xbox Series X', 'Xbox Series S', 'Xbox One', 'Xbox 360']
      },
      {
        id: 'nintendo',
        name: 'Nintendo',
        models: ['Switch', 'Switch Lite', 'Switch 2']
      }
    ]
  }
];

const repairBenefits = [
  '90-day warranty on all repairs',
  'Same-day service available',
  'Free diagnostics',
  'Certified technicians',
  'Genuine parts guarantee'
];

export default function Booking() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [step, setStep] = useState<'category' | 'brand' | 'model'>('category');

  const selectedCategoryData = deviceTypes.find(d => d.id === selectedCategory);
  const selectedBrandData = selectedCategoryData?.brands.find(b => b.id === selectedBrand);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedBrand(null);
    setSelectedModel(null);
    setStep('brand');
  };

  const handleBrandSelect = (brandId: string) => {
    setSelectedBrand(brandId);
    setSelectedModel(null);
    setStep('model');
  };

  const handleModelSelect = (model: string) => {
    setSelectedModel(model);
  };

  const handleBack = () => {
    if (step === 'model') {
      setStep('brand');
      setSelectedModel(null);
    } else if (step === 'brand') {
      setStep('category');
      setSelectedBrand(null);
      setSelectedCategory(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Downtown Mobile</h1>
                <p className="text-sm text-muted-foreground">Phone Repair Experts</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                What device needs repair today?
              </h2>
              <p className="text-lg text-muted-foreground">
                Get expert repair service with fast turnaround and warranty protection.
              </p>
            </div>

            {/* Navigation Breadcrumb */}
            {step !== 'category' && (
              <div className="flex items-center space-x-2 mb-6">
                <Button variant="ghost" size="sm" onClick={handleBack}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <span className="text-sm text-muted-foreground">
                  {selectedCategoryData?.name}
                  {selectedBrandData && (
                    <>
                      <ChevronRight className="h-4 w-4 inline mx-1" />
                      {selectedBrandData.name}
                    </>
                  )}
                </span>
              </div>
            )}

            {/* Category Selection */}
            {step === 'category' && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {deviceTypes.map((device) => {
                  const Icon = device.icon;

                  return (
                    <Card
                      key={device.id}
                      className="relative p-6 cursor-pointer transition-all hover:shadow-lg hover:border-primary/50"
                      onClick={() => handleCategorySelect(device.id)}
                    >
                      {device.popular && (
                        <Badge className="absolute -top-2 right-4 bg-orange-500 hover:bg-orange-600">
                          Popular
                        </Badge>
                      )}
                      <div className="flex flex-col items-center text-center">
                        <div className="mb-4 p-3 rounded-lg bg-muted">
                          <Icon className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{device.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{device.description}</p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          Select <ChevronRight className="h-4 w-4 ml-1" />
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Brand Selection */}
            {step === 'brand' && selectedCategoryData && (
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {selectedCategoryData.brands.map((brand) => (
                  <Card
                    key={brand.id}
                    className="p-6 cursor-pointer transition-all hover:shadow-lg hover:border-primary/50"
                    onClick={() => handleBrandSelect(brand.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold mb-2">{brand.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {brand.models.length} models available
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-primary" />
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Model Selection */}
            {step === 'model' && selectedBrandData && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Select Your {selectedBrandData.name} Model</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
                  {selectedBrandData.models.map((model) => (
                    <Card
                      key={model}
                      className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                        selectedModel === model
                          ? 'ring-2 ring-primary border-primary bg-primary/5'
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => handleModelSelect(model)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{model}</span>
                        {selectedModel === model && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Confirmation */}
            {selectedModel && (
              <Card className="p-6 border-2 border-primary/20 bg-primary/5">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Device Selected
                </h3>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-1">Selected Device:</p>
                  <p className="font-medium">{selectedBrandData?.name} - {selectedModel}</p>
                </div>
                <p className="text-muted-foreground mb-4">
                  Perfect! Our certified technicians specialize in {selectedCategoryData?.name.toLowerCase()} repairs and have extensive experience with {selectedBrandData?.name} devices.
                </p>
                <Button className="w-full sm:w-auto" size="lg">
                  Continue to Appointment Details
                </Button>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Summary Card */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>
              <div className="space-y-4">
                <div className="flex items-start text-sm">
                  <Wrench className="h-4 w-4 text-primary mr-3 mt-0.5" />
                  <div className="flex-1">
                    <span className="text-muted-foreground">Device:</span>
                    <div className="ml-2 font-medium">
                      {selectedModel ? (
                        <div>
                          <div>{selectedBrandData?.name}</div>
                          <div className="text-xs text-muted-foreground">{selectedModel}</div>
                        </div>
                      ) : (
                        'To be selected'
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 text-primary mr-3" />
                  <span className="text-muted-foreground">Location:</span>
                  <span className="ml-2 font-medium">Downtown Location</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="h-4 w-4 text-primary mr-3" />
                  <span className="text-muted-foreground">Timing:</span>
                  <span className="ml-2 font-medium">To be selected</span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Diagnostic Fee</span>
                  <span className="text-green-600 font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Repair Cost</span>
                  <span>After diagnosis</span>
                </div>
              </div>
            </Card>

            {/* Benefits Card */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Why Choose Us?</h3>
              <div className="space-y-3">
                {repairBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Contact Card */}
            <Card className="p-6 bg-primary text-white">
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-sm opacity-90 mb-4">
                Call us for immediate assistance or urgent repairs.
              </p>
              <Button variant="secondary" className="w-full">
                <Phone className="h-4 w-4 mr-2" />
                (555) 123-REPAIR
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
