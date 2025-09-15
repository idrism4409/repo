import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Smartphone,
  Tablet,
  Laptop,
  Gamepad2,
  Settings,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';

const categories = [
  { id: 'smartphones', name: 'Smartphones', icon: Smartphone },
  { id: 'tablets', name: 'Tablets', icon: Tablet },
  { id: 'computers', name: 'Computers', icon: Laptop },
  { id: 'smartwatches', name: 'Smartwatches', icon: Settings },
  { id: 'game-consoles', name: 'Game Consoles', icon: Gamepad2 },
  { id: 'something-else', name: 'Something else', icon: Settings },
];

const linksByCategory: Record<string, { label: string; url: string }[]> = {
  smartphones: [
    { label: 'iPhone 17 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-17-pro-max' },
    { label: 'iPhone 17 Pro', url: 'https://www.turlockphonerepair.com/iphone-17-pro' },
    { label: 'iPhone 17 Air', url: 'https://www.turlockphonerepair.com/iphone-17-air' },
    { label: 'iPhone 17', url: 'https://www.turlockphonerepair.com/iphone-17' },
    { label: 'iPhone 16 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-16-pro-max' },
    { label: 'iPhone 16 Pro', url: 'https://www.turlockphonerepair.com/iphone-16-pro' },
    { label: 'iPhone 16 Plus', url: 'https://www.turlockphonerepair.com/iphone-16-plus' },
    { label: 'iPhone 16e', url: 'https://www.turlockphonerepair.com/iphone-16e' },
    { label: 'iPhone 16', url: 'https://www.turlockphonerepair.com/iphone-16' },
    { label: 'iPhone 15 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-15-pro-max' },
    { label: 'iPhone 15 Pro', url: 'https://www.turlockphonerepair.com/iphone-15-pro' },
    { label: 'iPhone 15 Plus', url: 'https://www.turlockphonerepair.com/iphone-15-plus' },
    { label: 'iPhone 15', url: 'https://www.turlockphonerepair.com/iphone-15' },
    { label: 'iPhone 14 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-14-pro-max' },
    { label: 'iPhone 14 Pro', url: 'https://www.turlockphonerepair.com/iphone-14-pro' },
    { label: 'iPhone 14 Plus', url: 'https://www.turlockphonerepair.com/iphone-14-plus' },
    { label: 'iPhone 14', url: 'https://www.turlockphonerepair.com/iphone-14' },
    { label: 'iPhone 13 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-13-pro-max' },
    { label: 'iPhone 13 Pro', url: 'https://www.turlockphonerepair.com/iphone-13-pro' },
    { label: 'iPhone 13 mini', url: 'https://www.turlockphonerepair.com/iphone-13-mini' },
    { label: 'iPhone 13', url: 'https://www.turlockphonerepair.com/iphone-13' },
    { label: 'iPhone 12 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-12-pro-max' },
    { label: 'iPhone 12 Pro', url: 'https://www.turlockphonerepair.com/iphone-12-pro' },
    { label: 'iPhone 12 mini', url: 'https://www.turlockphonerepair.com/iphone-12-mini' },
    { label: 'iPhone 12', url: 'https://www.turlockphonerepair.com/iphone-12' },
    { label: 'iPhone 11 Pro Max', url: 'https://www.turlockphonerepair.com/iphone-11-pro-max' },
    { label: 'iPhone 11 Pro', url: 'https://www.turlockphonerepair.com/iphone-11-pro' },
    { label: 'iPhone 11', url: 'https://www.turlockphonerepair.com/iphone-11' },
    { label: 'iPhone XS Max', url: 'https://www.turlockphonerepair.com/iphone-xs-max' },
    { label: 'iPhone XS', url: 'https://www.turlockphonerepair.com/iphone-xs' },
    { label: 'iPhone XR', url: 'https://www.turlockphonerepair.com/iphone-xr' },
    { label: 'iPhone X', url: 'https://www.turlockphonerepair.com/iphone-x' },
    { label: 'iPhone 8 Plus', url: 'https://www.turlockphonerepair.com/iphone-8-plus' },
    { label: 'iPhone 8', url: 'https://www.turlockphonerepair.com/iphone-8' },
    { label: 'iPhone 7 Plus', url: 'https://www.turlockphonerepair.com/iphone-7-plus' },
    { label: 'iPhone 7', url: 'https://www.turlockphonerepair.com/iphone-7' },
    { label: 'iPhone SE', url: 'https://www.turlockphonerepair.com/iphone-se' },

    { label: 'Galaxy S25 Ultra', url: 'https://www.turlockphonerepair.com/galaxy-s25-ultra' },
    { label: 'Galaxy S25+', url: 'https://www.turlockphonerepair.com/galaxy-s25-1' },
    { label: 'Galaxy S25', url: 'https://www.turlockphonerepair.com/galaxy-s25' },
    { label: 'Galaxy S24 Ultra', url: 'https://www.turlockphonerepair.com/galaxy-s24-ultra' },
    { label: 'Galaxy S24+', url: 'https://www.turlockphonerepair.com/galaxy-s24-1' },
    { label: 'Galaxy S24', url: 'https://www.turlockphonerepair.com/galaxy-s24' },
    { label: 'Galaxy S23 Ultra', url: 'https://www.turlockphonerepair.com/galaxy-s23-ultra' },
    { label: 'Galaxy S23+', url: 'https://www.turlockphonerepair.com/galaxy-s23-1' },
    { label: 'Galaxy S23 FE', url: 'https://www.turlockphonerepair.com/galaxy-s23-fe' },
    { label: 'Galaxy S23', url: 'https://www.turlockphonerepair.com/galaxy-s23' },
    { label: 'Galaxy S22 Ultra', url: 'https://www.turlockphonerepair.com/galaxy-s22-ultra' },
    { label: 'Galaxy S22+', url: 'https://www.turlockphonerepair.com/galaxy-s22-1' },
    { label: 'Galaxy S22', url: 'https://www.turlockphonerepair.com/galaxy-s22' },
    { label: 'Galaxy S21 Ultra', url: 'https://www.turlockphonerepair.com/galaxy-s21-ultra' },
    { label: 'Galaxy S21+', url: 'https://www.turlockphonerepair.com/galaxy-s21-1' },
    { label: 'Galaxy S21 FE', url: 'https://www.turlockphonerepair.com/galaxy-s21-fe' },
    { label: 'Galaxy S21', url: 'https://www.turlockphonerepair.com/galaxy-s21' },
    { label: 'Galaxy S20 Ultra', url: 'https://www.turlockphonerepair.com/galaxy-s20-ultra' },
    { label: 'Galaxy S20+', url: 'https://www.turlockphonerepair.com/galaxy-s20-1' },
    { label: 'Galaxy S20 FE', url: 'https://www.turlockphonerepair.com/galaxy-s20-fe' },
    { label: 'Galaxy S20', url: 'https://www.turlockphonerepair.com/galaxy-s20' },
    { label: 'Galaxy S10 5G', url: 'https://www.turlockphonerepair.com/galaxy-s10-5g' },
    { label: 'Galaxy S10 Lite', url: 'https://www.turlockphonerepair.com/galaxy-s10-lite' },
    { label: 'Galaxy S10+', url: 'https://www.turlockphonerepair.com/galaxy-s10-1' },
    { label: 'Galaxy S10e', url: 'https://www.turlockphonerepair.com/galaxy-s10e' },
    { label: 'Galaxy S10', url: 'https://www.turlockphonerepair.com/galaxy-s10' },
    { label: 'Galaxy S9+', url: 'https://www.turlockphonerepair.com/galaxy-s9-1' },
    { label: 'Galaxy S9', url: 'https://www.turlockphonerepair.com/galaxy-s9' },
    { label: 'Galaxy S8+', url: 'https://www.turlockphonerepair.com/galaxy-s8-1' },
    { label: 'Galaxy S8 Active', url: 'https://www.turlockphonerepair.com/galaxy-s8-active' },
    { label: 'Galaxy S8', url: 'https://www.turlockphonerepair.com/galaxy-s8' },
    { label: 'Galaxy S7 Edge', url: 'https://www.turlockphonerepair.com/galaxy-s7-edge' },
    { label: 'Galaxy S7 Active', url: 'https://www.turlockphonerepair.com/galaxy-s7-active' },
    { label: 'Galaxy S7', url: 'https://www.turlockphonerepair.com/galaxy-s7' },

    { label: 'LG', url: 'https://www.turlockphonerepair.com/lg' },
    { label: 'Motorola', url: 'https://www.turlockphonerepair.com/motorola' },
    { label: 'Google Pixel', url: 'https://www.turlockphonerepair.com/google-pixel' },
    { label: 'Other Samsung Series', url: 'https://www.turlockphonerepair.com/other-samsung-series' },

    { label: 'iPhone Template', url: 'https://www.turlockphonerepair.com/iphone-template' },
    { label: 'Samsung Galaxy Template', url: 'https://www.turlockphonerepair.com/samsung-galaxy-template' },
  ],
  tablets: [
    { label: 'Samsung Tablets', url: 'https://www.turlockphonerepair.com/samsung-tablets' },
    { label: 'iPads', url: 'https://www.turlockphonerepair.com/ipads' },
    { label: 'Other Tablets', url: 'https://www.turlockphonerepair.com/other-tablets' },
  ],
  computers: [
    { label: 'Apple MacBook', url: 'https://www.turlockphonerepair.com/apple-macbook' },
    { label: 'Mac', url: 'https://www.turlockphonerepair.com/mac' },
    { label: 'Windows Laptops', url: 'https://www.turlockphonerepair.com/windows-laptops' },
    { label: 'Windows Desktops', url: 'https://www.turlockphonerepair.com/windows-desktops' },
  ],
  smartwatches: [
    { label: 'Apple Watch', url: 'https://www.turlockphonerepair.com/apple-watch' },
    { label: 'Galaxy Watch', url: 'https://www.turlockphonerepair.com/galaxy-watch' },
    { label: 'Other Watches', url: 'https://www.turlockphonerepair.com/other-watches' },
  ],
  'game-consoles': [
    { label: 'Xbox One', url: 'https://www.turlockphonerepair.com/xbox-one' },
    { label: 'PlayStation', url: 'https://www.turlockphonerepair.com/playstation' },
    { label: 'Switch', url: 'https://www.turlockphonerepair.com/switch' },
    { label: 'Handheld Console', url: 'https://www.turlockphonerepair.com/handheld-console' },
  ],
  'something-else': [
    { label: 'Something Else', url: 'https://www.turlockphonerepair.com/something-else' },
  ],
};

const generalLinks: { label: string; url: string }[] = [
  { label: 'Home', url: 'https://www.turlockphonerepair.com/home' },
  { label: 'Privacy Policy', url: 'https://www.turlockphonerepair.com/privacy-policy' },
  { label: 'Terms and Conditions', url: 'https://www.turlockphonerepair.com/terms-and-conditions' },
  { label: 'Book a repair', url: 'https://www.turlockphonerepair.com/book-a-repair' },
  { label: 'Contact Us', url: 'https://www.turlockphonerepair.com/contact-us' },
];

function getDeviceImage(deviceId: string) {
  switch (deviceId) {
    case 'smartphones':
      return 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-finish-select-202409-6-1inch-ultramarine?wid=5120&hei=2880&fmt=webp&qlt=90&.v=UXp1U3VDY3IyR1hNdHZwdFdOLzg1V0tFK1lhSCtYSGRqMUdhR284NTN4L28rSU1jVGx4VGxCNEFSdVNXdG1RdzJrQmVLSXFrTCsvY1VvVmRlZkVnMzJKTG1lVWJJT2RXQWE0Mm9rU1V0V0NOVEI2WUFiV1p0R3VzVkZnZjd6c0c0RzhwM3RLeUk1S0YzTkJVVmF2Ly9R&traceId=1';
    case 'tablets':
      return 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-finish-select-202503-blue-wifi?wid=5120&hei=2880&fmt=webp&qlt=90&.v=aHYyeWZ6TVBzTWw5WlZ2bFJCZno2dUprQ2lFRFY2NHBMdklFNCtsRUpxdHo1QU1NN1Joc1lXTnJyWnJEa0pOUEV3R3N1dkR3VXNqQzh1ekVsNVFSZS91a3lsQ09CVWVjVitjcnlkd0krSUllVXBOU3ZhZ1lLbGEvNlBDdU16aXk&traceId=1';
    case 'computers':
      return 'https://i5.walmartimages.com/seo/HP-27-Full-HD-Touch-Screen-All-in-One-with-Adjustable-Height-Intel-Core-Ultra-7-16GB-Memory-1TB-SSD-Shell-White_f805f0d8-bf0a-4bad-a3fd-22a616f8cf7a.15b576713714e43bb5f7bced2d768d45.webp?odnHeight=640&odnWidth=640&odnBg=FFFFFF';
    case 'smartwatches':
      return 'https://target.scene7.com/is/image/Target/GUEST_fcb553f3-24d8-4e3b-9c21-a30c03c681a7?wid=800&hei=800&qlt=80&fmt=pjpeg';
    case 'game-consoles':
      return 'https://i.guim.co.uk/img/media/f58aa676496e9eaba611000477f28d0232fd91eb/0_165_3378_2027/master/3378.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=c48d69de6062bdf393f5af91dfb76225';
    default:
      return 'https://images.pexels.com/photos/25626519/pexels-photo-25626519.jpeg';
  }
}

export default function Booking() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const selectedLinks = selectedCategory ? linksByCategory[selectedCategory] ?? [] : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with logo */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
            Downtown Mobile
            <div className="text-xs sm:text-sm lg:text-base text-gray-500 font-normal">Tech Repair, Done with Precision.</div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          {selectedCategory === null ? (
            <>
              <div className="mb-8 sm:mb-12">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal text-gray-900 mb-4">
                  What device are you looking to fix?
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                  Get a free consultation and fast repair.
                </p>
              </div>

              {/* Category Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {categories.map((cat) => (
                  <Card
                    key={cat.id}
                    className="p-2 sm:p-3 cursor-pointer transition-all border-2 border-gray-200 hover:border-gray-300"
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-2 sm:mb-3">
                        <img
                          src={getDeviceImage(cat.id)}
                          alt={cat.name}
                          className="h-20 w-20 sm:h-24 sm:w-24 object-cover rounded-lg shadow-sm"
                        />
                      </div>
                      <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">{cat.name}</h3>
                    </div>
                  </Card>
                ))}
              </div>

              {/* General links */}
              <div className="mt-10 sm:mt-12">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Quick links</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {generalLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-md border-2 border-gray-200 bg-white px-4 py-3 text-sm sm:text-base hover:border-gray-300"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6 sm:mb-8 flex items-center justify-between">
                <Button variant="ghost" onClick={() => setSelectedCategory(null)} className="flex items-center">
                  <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  <span className="text-sm sm:text-base lg:text-lg">Back</span>
                </Button>
                <div className="text-base sm:text-lg lg:text-xl font-medium capitalize">{selectedCategory.replace('-', ' ')}</div>
              </div>

              <div className="space-y-3">
                {selectedLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border-2 border-gray-200 bg-white px-4 py-3 hover:border-gray-300"
                  >
                    <span className="text-sm sm:text-base">{link.label}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ))}

                {selectedLinks.length === 0 && (
                  <div className="text-sm text-gray-600">No links available for this category.</div>
                )}
              </div>
            </>
          )}

          <div className="text-sm sm:text-base lg:text-lg text-gray-600 mt-10">
            Have questions?{' '}
            <a
              href="https://www.turlockphonerepair.com/contact-us"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800 transition-colors"
            >
              Contact us.
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
