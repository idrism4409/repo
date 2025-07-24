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
  Wrench
} from 'lucide-react';

const deviceTypes = [
  {
    id: 'phone',
    name: 'Phone',
    icon: Smartphone,
    description: 'iPhone, Samsung, Google Pixel',
    popular: true
  },
  {
    id: 'tablet',
    name: 'Tablet',
    icon: Tablet,
    description: 'iPad, Samsung Tab, Surface'
  },
  {
    id: 'laptop',
    name: 'Laptop',
    icon: Laptop,
    description: 'MacBook, Windows, Chromebook'
  },
  {
    id: 'console',
    name: 'Game Console',
    icon: Gamepad2,
    description: 'PlayStation, Xbox, Nintendo Switch'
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
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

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

            {/* Device Selection Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {deviceTypes.map((device) => {
                const Icon = device.icon;
                const isSelected = selectedDevice === device.id;
                
                return (
                  <Card 
                    key={device.id}
                    className={`relative p-6 cursor-pointer transition-all hover:shadow-lg ${
                      isSelected 
                        ? 'ring-2 ring-primary border-primary bg-primary/5' 
                        : 'hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedDevice(device.id)}
                  >
                    {device.popular && (
                      <Badge className="absolute -top-2 right-4 bg-orange-500 hover:bg-orange-600">
                        Popular
                      </Badge>
                    )}
                    <div className="flex flex-col items-center text-center">
                      <div className={`mb-4 p-3 rounded-lg ${
                        isSelected ? 'bg-primary text-white' : 'bg-muted'
                      }`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{device.name}</h3>
                      <p className="text-sm text-muted-foreground">{device.description}</p>
                    </div>
                  </Card>
                );
              })}
            </div>

            {selectedDevice && (
              <Card className="p-6 border-2 border-primary/20 bg-primary/5">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Device Selected
                </h3>
                <p className="text-muted-foreground mb-4">
                  Great choice! Our technicians specialize in {deviceTypes.find(d => d.id === selectedDevice)?.name.toLowerCase()} repairs.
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
                <div className="flex items-center text-sm">
                  <Wrench className="h-4 w-4 text-primary mr-3" />
                  <span className="text-muted-foreground">Service:</span>
                  <span className="ml-2 font-medium">Device Repair</span>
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
