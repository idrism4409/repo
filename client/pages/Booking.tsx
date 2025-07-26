import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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

// Hierarchical device structure based on inventory document
const deviceHierarchy = {
  'smartphones': {
    name: 'Smartphones',
    icon: Smartphone,
    question: 'What kind of smartphone is it?',
    children: {
      'apple': {
        name: 'Apple (iPhone)',
        children: {
          'iphone-16-series': {
            name: 'iPhone 16 Series',
            children: {
              'iphone-16-pro-max': { name: 'iPhone 16 Pro Max', final: true },
              'iphone-16-pro': { name: 'iPhone 16 Pro', final: true },
              'iphone-16-plus': { name: 'iPhone 16 Plus', final: true },
              'iphone-16': { name: 'iPhone 16', final: true },
              'iphone-16e': { name: 'iPhone 16e', final: true }
            }
          },
          'iphone-15-series': {
            name: 'iPhone 15 Series',
            children: {
              'iphone-15-pro-max': { name: 'iPhone 15 Pro Max', final: true },
              'iphone-15-pro': { name: 'iPhone 15 Pro', final: true },
              'iphone-15-plus': { name: 'iPhone 15 Plus', final: true },
              'iphone-15': { name: 'iPhone 15', final: true }
            }
          },
          'iphone-14-series': {
            name: 'iPhone 14 Series',
            children: {
              'iphone-14-pro-max': { name: 'iPhone 14 Pro Max', final: true },
              'iphone-14-pro': { name: 'iPhone 14 Pro', final: true },
              'iphone-14-plus': { name: 'iPhone 14 Plus', final: true },
              'iphone-14': { name: 'iPhone 14', final: true }
            }
          },
          'iphone-13-series': {
            name: 'iPhone 13 Series',
            children: {
              'iphone-13-pro-max': { name: 'iPhone 13 Pro Max', final: true },
              'iphone-13-pro': { name: 'iPhone 13 Pro', final: true },
              'iphone-13': { name: 'iPhone 13', final: true },
              'iphone-13-mini': { name: 'iPhone 13 mini', final: true }
            }
          },
          'iphone-12-series': {
            name: 'iPhone 12 Series',
            children: {
              'iphone-12-pro-max': { name: 'iPhone 12 Pro Max', final: true },
              'iphone-12-pro': { name: 'iPhone 12 Pro', final: true },
              'iphone-12': { name: 'iPhone 12', final: true },
              'iphone-12-mini': { name: 'iPhone 12 mini', final: true }
            }
          },
          'iphone-11-series': {
            name: 'iPhone 11 Series',
            children: {
              'iphone-11-pro-max': { name: 'iPhone 11 Pro Max', final: true },
              'iphone-11-pro': { name: 'iPhone 11 Pro', final: true },
              'iphone-11': { name: 'iPhone 11', final: true }
            }
          },
          'iphone-x-xr-xs-series': {
            name: 'iPhone X / XR / XS Series',
            children: {
              'iphone-xr': { name: 'iPhone XR', final: true },
              'iphone-xs-max': { name: 'iPhone XS Max', final: true },
              'iphone-xs': { name: 'iPhone XS', final: true },
              'iphone-x': { name: 'iPhone X', final: true }
            }
          },
          'iphone-8-series': {
            name: 'iPhone 8 Series',
            children: {
              'iphone-8-plus': { name: 'iPhone 8 Plus', final: true },
              'iphone-8': { name: 'iPhone 8', final: true }
            }
          },
          'iphone-7-series': {
            name: 'iPhone 7 Series',
            children: {
              'iphone-7-plus': { name: 'iPhone 7 Plus', final: true },
              'iphone-7': { name: 'iPhone 7', final: true }
            }
          },
          'iphone-se-series': {
            name: 'iPhone SE Series',
            children: {
              'iphone-se-3rd': { name: 'iPhone SE (3rd gen)', final: true },
              'iphone-se-2nd': { name: 'iPhone SE (2nd gen)', final: true },
              'iphone-se-1st': { name: 'iPhone SE (1st gen)', final: true }
            }
          }
        }
      },
      'samsung': {
        name: 'Samsung (Galaxy S Series)',
        children: {
          'galaxy-s25-series': {
            name: 'Galaxy S25 Series',
            children: {
              'galaxy-s25': { name: 'Galaxy S25', final: true },
              'galaxy-s25-plus': { name: 'Galaxy S25+', final: true },
              'galaxy-s25-ultra': { name: 'Galaxy S25 Ultra', final: true }
            }
          },
          'galaxy-s24-series': {
            name: 'Galaxy S24 Series',
            children: {
              'galaxy-s24': { name: 'Galaxy S24', final: true },
              'galaxy-s24-plus': { name: 'Galaxy S24+', final: true },
              'galaxy-s24-ultra': { name: 'Galaxy S24 Ultra', final: true }
            }
          },
          'galaxy-s23-series': {
            name: 'Galaxy S23 Series',
            children: {
              'galaxy-s23': { name: 'Galaxy S23', final: true },
              'galaxy-s23-plus': { name: 'Galaxy S23+', final: true },
              'galaxy-s23-ultra': { name: 'Galaxy S23 Ultra', final: true },
              'galaxy-s23-fe': { name: 'Galaxy S23 FE', final: true }
            }
          },
          'galaxy-s22-series': {
            name: 'Galaxy S22 Series',
            children: {
              'galaxy-s22': { name: 'Galaxy S22', final: true },
              'galaxy-s22-plus': { name: 'Galaxy S22+', final: true },
              'galaxy-s22-ultra': { name: 'Galaxy S22 Ultra', final: true }
            }
          },
          'galaxy-s21-series': {
            name: 'Galaxy S21 Series',
            children: {
              'galaxy-s21': { name: 'Galaxy S21', final: true },
              'galaxy-s21-plus': { name: 'Galaxy S21+', final: true },
              'galaxy-s21-ultra': { name: 'Galaxy S21 Ultra', final: true },
              'galaxy-s21-fe': { name: 'Galaxy S21 FE', final: true }
            }
          },
          'galaxy-s20-series': {
            name: 'Galaxy S20 Series',
            children: {
              'galaxy-s20': { name: 'Galaxy S20', final: true },
              'galaxy-s20-plus': { name: 'Galaxy S20+', final: true },
              'galaxy-s20-ultra': { name: 'Galaxy S20 Ultra', final: true },
              'galaxy-s20-fe': { name: 'Galaxy S20 FE', final: true }
            }
          },
          'galaxy-s10-series': {
            name: 'Galaxy S10 Series',
            children: {
              'galaxy-s10': { name: 'Galaxy S10', final: true },
              'galaxy-s10-plus': { name: 'Galaxy S10+', final: true },
              'galaxy-s10e': { name: 'Galaxy S10e', final: true },
              'galaxy-s10-5g': { name: 'Galaxy S10 5G', final: true },
              'galaxy-s10-lite': { name: 'Galaxy S10 Lite', final: true }
            }
          },
          'galaxy-s9-series': {
            name: 'Galaxy S9 Series',
            children: {
              'galaxy-s9': { name: 'Galaxy S9', final: true },
              'galaxy-s9-plus': { name: 'Galaxy S9+', final: true }
            }
          },
          'galaxy-s8-series': {
            name: 'Galaxy S8 Series',
            children: {
              'galaxy-s8': { name: 'Galaxy S8', final: true },
              'galaxy-s8-plus': { name: 'Galaxy S8+', final: true },
              'galaxy-s8-active': { name: 'Galaxy S8 Active', final: true }
            }
          },
          'galaxy-s7-series': {
            name: 'Galaxy S7 Series',
            children: {
              'galaxy-s7': { name: 'Galaxy S7', final: true },
              'galaxy-s7-edge': { name: 'Galaxy S7 Edge', final: true },
              'galaxy-s7-active': { name: 'Galaxy S7 Active', final: true }
            }
          },
          'galaxy-s22-series': {
            name: 'Galaxy S22 Series',
            children: {
              'galaxy-s22': { name: 'Galaxy S22', final: true },
              'galaxy-s22-plus': { name: 'Galaxy S22+', final: true },
              'galaxy-s22-ultra': { name: 'Galaxy S22 Ultra', final: true }
            }
          },
          'galaxy-s21-series': {
            name: 'Galaxy S21 Series',
            children: {
              'galaxy-s21': { name: 'Galaxy S21', final: true },
              'galaxy-s21-plus': { name: 'Galaxy S21+', final: true },
              'galaxy-s21-ultra': { name: 'Galaxy S21 Ultra', final: true },
              'galaxy-s21-fe': { name: 'Galaxy S21 FE', final: true }
            }
          }
        }
      },
      'google-pixel': { name: 'Google Pixel', final: true },
      'motorola': { name: 'Motorola', final: true },
      'other-phone': { name: 'Other', final: true }
    }
  },
  'tablets': {
    name: 'Tablets',
    icon: Tablet,
    question: 'What kind of tablet is it?',
    children: {
      'apple': {
        name: 'Apple',
        children: {
          'ipad': { name: 'iPad', final: true },
          'ipad-pro': { name: 'iPad Pro', final: true },
          'ipad-mini': { name: 'iPad Mini', final: true },
          'ipad-air': { name: 'iPad Air', final: true }
        }
      },
      'samsung': { name: 'Samsung', final: true },
      'other-tablet': { name: 'Other', final: true }
    }
  },
  'computers': {
    name: 'Computers',
    icon: Laptop,
    question: 'What kind of computer is it?',
    children: {
      'laptops': {
        name: 'Laptops',
        children: {
          'apple': {
            name: 'Apple',
            children: {
              'macbook': { name: 'MacBook', final: true },
              'macbook-air': { name: 'MacBook Air', final: true },
              'macbook-pro': { name: 'MacBook Pro', final: true }
            }
          },
          'windows': {
            name: 'Windows',
            children: {
              'dell': { name: 'Dell', final: true },
              'hp': { name: 'HP', final: true },
              'lenovo': { name: 'Lenovo', final: true },
              'asus': { name: 'ASUS', final: true },
              'acer': { name: 'Acer', final: true },
              'microsoft': { name: 'Microsoft', final: true },
              'msi': { name: 'MSI', final: true },
              'razer': { name: 'Razer', final: true },
              'other-laptop': { name: 'Other', final: true }
            }
          }
        }
      },
      'desktops': {
        name: 'Desktops',
        children: {
          'apple': {
            name: 'Apple',
            children: {
              'imac': { name: 'iMac', final: true },
              'mac-mini': { name: 'Mac Mini', final: true },
              'mac-studio': { name: 'Mac Studio', final: true }
            }
          },
          'windows': {
            name: 'Windows',
            children: {
              'dell-alienware': { name: 'Dell (Alienware)', final: true },
              'hp-omen': { name: 'HP (OMEN)', final: true },
              'asus-rog': { name: 'ASUS (ROG)', final: true },
              'acer': { name: 'Acer', final: true },
              'custom': { name: 'Custom', final: true },
              'other-desktop': { name: 'Other', final: true }
            }
          }
        }
      }
    }
  },
  'smartwatches': {
    name: 'Smartwatches',
    icon: Settings,
    question: 'What kind of smartwatch is it?',
    children: {
      'apple': {
        name: 'Apple',
        children: {
          'apple-watch': { name: 'Apple Watch', final: true }
        }
      },
      'samsung': {
        name: 'Samsung',
        children: {
          'galaxy-watch': { name: 'Galaxy Watch', final: true }
        }
      },
      'other-smartwatch': { name: 'Other', final: true }
    }
  },
  'game-consoles': {
    name: 'Game Consoles',
    icon: Gamepad2,
    question: 'What kind of game console is it?',
    children: {
      'playstation': {
        name: 'PlayStation',
        children: {
          'playstation-5': { name: 'PlayStation 5', final: true },
          'playstation-4': { name: 'PlayStation 4', final: true },
          'playstation-3': { name: 'PlayStation 3', final: true }
        }
      },
      'xbox': {
        name: 'Xbox',
        children: {
          'xbox-series-x': { name: 'Xbox Series X', final: true },
          'xbox-series-s': { name: 'Xbox Series S', final: true },
          'xbox-one': { name: 'Xbox One', final: true },
          'xbox-360': { name: 'Xbox 360', final: true }
        }
      },
      'nintendo': {
        name: 'Nintendo',
        children: {
          'switch': { name: 'Switch', final: true },
          'switch-lite': { name: 'Switch Lite', final: true },
          'switch-2': { name: 'Switch 2', final: true }
        }
      },
      'other-console': { name: 'Other', final: true }
    }
  },
  'something-else': {
    name: 'Something else',
    icon: Settings,
    question: 'What device do you need help with?',
    final: true
  }
};

// Device-specific form links - All redirect to Square site repair request form
const deviceFormLinks: Record<string, string> = {
  // iPhone 16 Series
  'iphone-16-pro-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-16-pro': 'https://downtown-repair.square.site/repair-request',
  'iphone-16-plus': 'https://downtown-repair.square.site/repair-request',
  'iphone-16': 'https://downtown-repair.square.site/repair-request',
  'iphone-16e': 'https://downtown-repair.square.site/repair-request',

  // iPhone 15 Series
  'iphone-15-pro-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-15-pro': 'https://downtown-repair.square.site/repair-request',
  'iphone-15-plus': 'https://downtown-repair.square.site/repair-request',
  'iphone-15': 'https://downtown-repair.square.site/repair-request',

  // iPhone 14 Series
  'iphone-14-pro-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-14-pro': 'https://downtown-repair.square.site/repair-request',
  'iphone-14-plus': 'https://downtown-repair.square.site/repair-request',
  'iphone-14': 'https://downtown-repair.square.site/repair-request',

  // iPhone 13 Series
  'iphone-13-pro-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-13-pro': 'https://downtown-repair.square.site/repair-request',
  'iphone-13': 'https://downtown-repair.square.site/repair-request',
  'iphone-13-mini': 'https://downtown-repair.square.site/repair-request',

  // iPhone 12 Series
  'iphone-12-pro-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-12-pro': 'https://downtown-repair.square.site/repair-request',
  'iphone-12': 'https://downtown-repair.square.site/repair-request',
  'iphone-12-mini': 'https://downtown-repair.square.site/repair-request',

  // iPhone 11 Series
  'iphone-11-pro-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-11-pro': 'https://downtown-repair.square.site/repair-request',
  'iphone-11': 'https://downtown-repair.square.site/repair-request',

  // iPhone X / XR / XS Series
  'iphone-xr': 'https://downtown-repair.square.site/repair-request',
  'iphone-xs-max': 'https://downtown-repair.square.site/repair-request',
  'iphone-xs': 'https://downtown-repair.square.site/repair-request',
  'iphone-x': 'https://downtown-repair.square.site/repair-request',

  // iPhone 8 Series
  'iphone-8-plus': 'https://downtown-repair.square.site/repair-request',
  'iphone-8': 'https://downtown-repair.square.site/repair-request',

  // iPhone 7 Series
  'iphone-7-plus': 'https://downtown-repair.square.site/repair-request',
  'iphone-7': 'https://downtown-repair.square.site/repair-request',

  // iPhone SE Series
  'iphone-se-3rd': 'https://downtown-repair.square.site/repair-request',
  'iphone-se-2nd': 'https://downtown-repair.square.site/repair-request',
  'iphone-se-1st': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S25 Series
  'galaxy-s25': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s25-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s25-ultra': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S24 Series
  'galaxy-s24': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s24-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s24-ultra': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S23 Series
  'galaxy-s23': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s23-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s23-ultra': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s23-fe': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S22 Series
  'galaxy-s22': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s22-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s22-ultra': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S21 Series
  'galaxy-s21': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s21-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s21-ultra': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s21-fe': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S20 Series
  'galaxy-s20': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s20-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s20-ultra': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s20-fe': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S10 Series
  'galaxy-s10': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s10-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s10e': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s10-5g': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s10-lite': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S9 Series
  'galaxy-s9': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s9-plus': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S8 Series
  'galaxy-s8': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s8-plus': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s8-active': 'https://downtown-repair.square.site/repair-request',

  // Samsung Galaxy S7 Series
  'galaxy-s7': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s7-edge': 'https://downtown-repair.square.site/repair-request',
  'galaxy-s7-active': 'https://downtown-repair.square.site/repair-request',

  // Other Phone Brands
  'google-pixel': 'https://downtown-repair.square.site/repair-request',
  'motorola': 'https://downtown-repair.square.site/repair-request',
  'other-phone': 'https://downtown-repair.square.site/repair-request',

  // Apple Tablets
  'ipad': 'https://downtown-repair.square.site/repair-request',
  'ipad-pro': 'https://downtown-repair.square.site/repair-request',
  'ipad-mini': 'https://downtown-repair.square.site/repair-request',
  'ipad-air': 'https://downtown-repair.square.site/repair-request',

  // Samsung Tablets
  'samsung': 'https://downtown-repair.square.site/repair-request',
  'other-tablet': 'https://downtown-repair.square.site/repair-request',

  // Apple Laptops
  'macbook': 'https://downtown-repair.square.site/repair-request',
  'macbook-air': 'https://downtown-repair.square.site/repair-request',
  'macbook-pro': 'https://downtown-repair.square.site/repair-request',

  // Windows Laptops
  'dell': 'https://downtown-repair.square.site/repair-request',
  'hp': 'https://downtown-repair.square.site/repair-request',
  'lenovo': 'https://downtown-repair.square.site/repair-request',
  'asus': 'https://downtown-repair.square.site/repair-request',
  'acer': 'https://downtown-repair.square.site/repair-request',
  'microsoft': 'https://downtown-repair.square.site/repair-request',
  'msi': 'https://downtown-repair.square.site/repair-request',
  'razer': 'https://downtown-repair.square.site/repair-request',
  'other-laptop': 'https://downtown-repair.square.site/repair-request',

  // Apple Desktops
  'imac': 'https://downtown-repair.square.site/repair-request',
  'mac-mini': 'https://downtown-repair.square.site/repair-request',
  'mac-studio': 'https://downtown-repair.square.site/repair-request',

  // Windows Desktops
  'dell-alienware': 'https://downtown-repair.square.site/repair-request',
  'hp-omen': 'https://downtown-repair.square.site/repair-request',
  'asus-rog': 'https://downtown-repair.square.site/repair-request',
  'custom': 'https://downtown-repair.square.site/repair-request',
  'other-desktop': 'https://downtown-repair.square.site/repair-request',

  // Smartwatches
  'apple-watch': 'https://downtown-repair.square.site/repair-request',
  'galaxy-watch': 'https://downtown-repair.square.site/repair-request',
  'other-smartwatch': 'https://downtown-repair.square.site/repair-request',

  // PlayStation Consoles
  'playstation-5': 'https://downtown-repair.square.site/repair-request',
  'playstation-4': 'https://downtown-repair.square.site/repair-request',
  'playstation-3': 'https://downtown-repair.square.site/repair-request',

  // Xbox Consoles
  'xbox-series-x': 'https://downtown-repair.square.site/repair-request',
  'xbox-series-s': 'https://downtown-repair.square.site/repair-request',
  'xbox-one': 'https://downtown-repair.square.site/repair-request',
  'xbox-360': 'https://downtown-repair.square.site/repair-request',

  // Nintendo Consoles
  'switch': 'https://downtown-repair.square.site/repair-request',
  'switch-lite': 'https://downtown-repair.square.site/repair-request',
  'switch-2': 'https://downtown-repair.square.site/repair-request',
  'other-console': 'https://downtown-repair.square.site/repair-request',

  // Something Else
  'something-else': 'https://downtown-repair.square.site/repair-request',

  // Default fallback for unmapped devices
  'default': 'https://downtown-repair.square.site/repair-request'
};

const deviceTypes = Object.keys(deviceHierarchy).map(key => ({
  id: key,
  ...deviceHierarchy[key as keyof typeof deviceHierarchy]
}));

type HierarchyNode = {
  name: string;
  final?: boolean;
  children?: Record<string, HierarchyNode>;
  icon?: any;
  question?: string;
};

export default function Booking() {
  const [selectionPath, setSelectionPath] = useState<string[]>([]);
  const [currentSelections, setCurrentSelections] = useState<Record<number, string>>({});

  // Navigate through the hierarchy
  const getCurrentLevel = (): HierarchyNode | null => {
    let current: any = deviceHierarchy;
    
    for (const key of selectionPath) {
      if (current?.children?.[key]) {
        current = current.children[key];
      } else {
        current = current?.[key];
      }
    }
    
    return current;
  };

  const getCurrentOptions = (): Array<{id: string, name: string}> => {
    const current = getCurrentLevel();
    
    if (selectionPath.length === 0) {
      return deviceTypes.map(device => ({ id: device.id, name: device.name }));
    }
    
    if (current?.children) {
      return Object.keys(current.children).map(key => ({
        id: key,
        name: current.children![key].name
      }));
    }
    
    return [];
  };

  const isCurrentLevelFinal = (): boolean => {
    const current = getCurrentLevel();
    return current?.final === true || !current?.children;
  };

  const getStepLabel = (): string => {
    if (selectionPath.length === 0) return 'Category';
    if (selectionPath.length === 1) return 'Brand';
    if (selectionPath.length === 2) return 'Series';
    if (selectionPath.length === 3) return 'Model';
    return 'Selection';
  };

  const getQuestion = (): string => {
    if (selectionPath.length === 0) {
      return 'What device are you looking to fix?';
    }
    
    const rootCategory = deviceHierarchy[selectionPath[0] as keyof typeof deviceHierarchy];
    return rootCategory?.question || 'What device do you need help with?';
  };

  const handleSelection = (value: string) => {
    const newPath = [...selectionPath, value];
    const newSelections = { ...currentSelections, [selectionPath.length]: value };
    
    setSelectionPath(newPath);
    setCurrentSelections(newSelections);
  };

  const handleBack = () => {
    if (selectionPath.length > 0) {
      const newPath = selectionPath.slice(0, -1);
      const newSelections = { ...currentSelections };
      delete newSelections[selectionPath.length - 1];
      
      setSelectionPath(newPath);
      setCurrentSelections(newSelections);
    }
  };

  const getSelectedDeviceName = (): string => {
    if (selectionPath.length === 0) return 'Device repair';
    
    const current = getCurrentLevel();
    return current?.name || 'Unknown device';
  };

  const getDeviceIcon = () => {
    if (selectionPath.length === 0) return Settings;
    
    const rootCategory = deviceHierarchy[selectionPath[0] as keyof typeof deviceHierarchy];
    return rootCategory?.icon || Settings;
  };

  const getOptionsForLevel = (level: number): Array<{id: string, name: string}> => {
    if (level === 1) {
      // Brand level - get options for the selected category
      if (selectionPath.length >= 1) {
        const category = deviceHierarchy[selectionPath[0] as keyof typeof deviceHierarchy];
        if (category?.children) {
          return Object.keys(category.children).map(key => ({
            id: key,
            name: category.children![key].name
          }));
        }
      }
    } else if (level === 2) {
      // Series level - get options for the selected brand
      if (selectionPath.length >= 2) {
        const category = deviceHierarchy[selectionPath[0] as keyof typeof deviceHierarchy];
        const brand = category?.children?.[selectionPath[1]];
        if (brand?.children) {
          return Object.keys(brand.children).map(key => ({
            id: key,
            name: brand.children![key].name
          }));
        }
      }
    } else if (level === 3) {
      // Model level - get options for the selected series
      if (selectionPath.length >= 3) {
        const category = deviceHierarchy[selectionPath[0] as keyof typeof deviceHierarchy];
        const brand = category?.children?.[selectionPath[1]];
        const series = brand?.children?.[selectionPath[2]];
        if (series?.children) {
          return Object.keys(series.children).map(key => ({
            id: key,
            name: series.children![key].name
          }));
        }
      }
    } else if (level === 4) {
      // Variant level - get options for the selected model
      if (selectionPath.length >= 4) {
        const category = deviceHierarchy[selectionPath[0] as keyof typeof deviceHierarchy];
        const brand = category?.children?.[selectionPath[1]];
        const series = brand?.children?.[selectionPath[2]];
        const model = series?.children?.[selectionPath[3]];
        if (model?.children) {
          return Object.keys(model.children).map(key => ({
            id: key,
            name: model.children![key].name
          }));
        }
      }
    }

    return [];
  };

  const getLabelForLevel = (level: number): string => {
    const category = selectionPath[0];

    if (category === 'smartphones') {
      const labels = ['Brand', 'Series', 'Model'];
      return labels[level - 1] || 'Selection';
    } else if (category === 'tablets') {
      const labels = ['Brand', 'Model'];
      return labels[level - 1] || 'Selection';
    } else if (category === 'computers') {
      const labels = ['Type', 'Brand', 'Model'];
      return labels[level - 1] || 'Selection';
    } else if (category === 'smartwatches') {
      const labels = ['Brand', 'Model'];
      return labels[level - 1] || 'Selection';
    } else if (category === 'game-consoles') {
      const labels = ['Brand', 'Model'];
      return labels[level - 1] || 'Selection';
    }

    // Default fallback
    return ['Brand', 'Series', 'Model', 'Variant'][level - 1] || 'Selection';
  };

  const handleSelectionAtLevel = (level: number, value: string) => {
    // Truncate the path to the current level and add the new selection
    const newPath = [...selectionPath.slice(0, level), value];
    const newSelections = { ...currentSelections };

    // Clear selections after this level
    for (let i = level; i <= 4; i++) {
      delete newSelections[i];
    }

    // Set the new selection
    newSelections[level] = value;

    setSelectionPath(newPath);
    setCurrentSelections(newSelections);
  };

  const canContinue = isCurrentLevelFinal() && selectionPath.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with logo */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
            Downtown Mobile
            <div className="text-xs sm:text-sm lg:text-base text-gray-500 font-normal">Repairs for less.</div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
          {/* Main Content */}
          <div className="flex-1">
            {selectionPath.length === 0 ? (
              <>
                <div className="mb-8 sm:mb-12">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal text-gray-900 mb-4">
                    {getQuestion()}
                  </h1>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                    Get a free consultation and fast repair.
                  </p>
                </div>

                {/* Device Category Grid */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {deviceTypes.slice(0, 5).map((device) => {
                    const getDeviceImage = (deviceId: string) => {
                      switch(deviceId) {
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
                    };

                    return (
                      <Card
                        key={device.id}
                        className="p-2 sm:p-3 cursor-pointer transition-all border-2 border-gray-200 hover:border-gray-300"
                        onClick={() => handleSelection(device.id)}
                      >
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-2 sm:mb-3">
                            <img
                              src={getDeviceImage(device.id)}
                              alt={device.name}
                              className="h-20 w-20 sm:h-24 sm:w-24 object-cover rounded-lg shadow-sm"
                            />
                          </div>
                          <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">{device.name}</h3>
                        </div>
                      </Card>
                    );
                  })}

                  {/* Something else card */}
                  <Card
                    className="p-2 sm:p-3 cursor-pointer transition-all border-2 border-gray-200 hover:border-gray-300"
                    onClick={() => handleSelection('something-else')}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-2 sm:mb-3">
                        <img
                          src="https://my.asurion.com/tech-care/31e71ad50b93738b.png"
                          alt="Something else"
                          className="h-20 w-20 sm:h-24 sm:w-24 object-cover rounded-lg shadow-sm"
                        />
                      </div>
                      <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">Something else</h3>
                    </div>
                  </Card>
                </div>
              </>
            ) : (
              <>
                <div className="mb-8 sm:mb-12">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal text-gray-900 mb-4">
                    {getQuestion()}
                  </h1>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                    You're in good hands — our team has been delivering reliable repairs for over 10 years.
                  </p>
                </div>

                <div className="space-y-12">
                  {/* Show all dropdowns in the hierarchy */}
                  {(() => {
                    const dropdowns = [];

                    // Start from brand level (level 1) since category is already selected
                    for (let level = 1; level <= 4; level++) {
                      const options = getOptionsForLevel(level);
                      const isDisabled = level > selectionPath.length;
                      const currentValue = level <= selectionPath.length ? selectionPath[level] : '';
                      const label = getLabelForLevel(level);

                      if (options.length > 0) {
                        dropdowns.push(
                          <div key={level}>
                            <label className="block text-sm sm:text-base lg:text-lg font-medium text-gray-700 mb-2">
                              {label}
                            </label>
                            <Select
                              value={currentValue}
                              onValueChange={(value) => handleSelectionAtLevel(level, value)}
                              disabled={isDisabled}
                            >
                              <SelectTrigger className={`w-full h-12 border-2 ${isDisabled ? 'border-gray-200 bg-gray-50' : 'border-gray-300'}`}>
                                <SelectValue placeholder="Select..." />
                              </SelectTrigger>
                              <SelectContent>
                                {options.map((option) => (
                                  <SelectItem key={option.id} value={option.id}>
                                    {option.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        );
                      }
                    }

                    return dropdowns;
                  })()}

                  <div className="text-sm sm:text-base lg:text-lg text-gray-600">
                    Have questions?{' '}
                    <button
                      onClick={() => {
                        const contactSection = document.getElementById('contact-section');
                        contactSection?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-blue-600 underline hover:text-blue-800 transition-colors bg-transparent border-none cursor-pointer"
                    >
                      Contact us.
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-8 sm:mt-12">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    className="flex items-center justify-center"
                  >
                    <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    <span className="text-sm sm:text-base lg:text-lg">Back</span>
                  </Button>

                  <Button
                    onClick={() => {
                      const finalSelection = selectionPath[selectionPath.length - 1];
                      const formUrl = deviceFormLinks[finalSelection] || deviceFormLinks['default'];
                      window.open(formUrl, '_blank');
                    }}
                    disabled={!canContinue}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 text-sm sm:text-base lg:text-lg"
                  >
                    Continue to Repair&nbsp;
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6 lg:space-y-8">
            {/* Summary */}
            <div>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-900 mb-6">Summary</h2>

              <div className="mb-6">
                <div>
                  <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">Device repair</h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600">{getSelectedDeviceName()}</p>
                  {selectionPath.length > 0 && (
                    <button
                      onClick={() => {
                        setSelectionPath([]);
                        setCurrentSelections({});
                      }}
                      className="text-xs sm:text-sm lg:text-base text-blue-600 underline mt-1 hover:text-blue-800 transition-colors"
                    >
                      Change
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Visit details */}
            <div>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-900 mb-6">Visit details</h2>

              <div className="space-y-4">
                <div className="flex items-start text-gray-600">
                  <MapPin className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">Downtown Mobile</div>
                    <div className="text-xs sm:text-sm lg:text-base">520 East Main Street, STE B</div>
                    <div className="text-xs sm:text-sm lg:text-base">Turlock, California 95380</div>
                    <a
                      href="https://maps.google.com/?q=520+East+Main+Street,+STE+B,+Turlock,+California+95380"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm lg:text-base text-blue-600 underline mt-1 hover:text-blue-800 transition-colors"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
                <div className="flex items-start text-gray-600">
                  <Clock className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm sm:text-base lg:text-lg font-medium text-gray-900 mb-2">Business Hours</div>
                    <div className="text-xs sm:text-sm lg:text-base space-y-1">
                      <div className="flex justify-between">
                        <span>Monday</span>
                        <span>10:15 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tuesday</span>
                        <span>10:15 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Wednesday</span>
                        <span>10:15 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Thursday</span>
                        <span>10:15 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Friday</span>
                        <span>2:00 PM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday</span>
                        <span>10:15 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday</span>
                        <span className="text-red-600">Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div id="contact-section" className="flex items-start text-gray-600">
                  <MessageCircle className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">Contact Us</div>
                    <div className="text-xs sm:text-sm lg:text-base space-y-1">
                      <a
                        href="tel:(209) 585-1104"
                        className="block text-blue-600 hover:text-blue-800 underline transition-colors"
                      >
                        (209) 585-1104
                      </a>
                      <a
                        href="mailto:mobiledowntown@gmail.com"
                        className="block text-blue-600 hover:text-blue-800 underline transition-colors"
                      >
                        mobiledowntown@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About our repairs */}
            <div>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-900 mb-6">About our repairs</h2>

              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">Fast turnaround</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">Free diagnostics</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-sm sm:text-base lg:text-lg text-gray-700">Low price guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
