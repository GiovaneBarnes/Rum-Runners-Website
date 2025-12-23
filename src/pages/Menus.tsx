import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePageTitle } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { menuData, serviceNotes } from '@/content/siteData';

interface MenuItemProps {
  item: {
    name: string;
    price: number | null;
    description: string;
    addOns?: string[];
    variants?: string[];
  };
}

function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="border-b border-gray-100 last:border-b-0 pb-4 mb-4 last:pb-0 last:mb-0">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-lg font-semibold text-gray-900 leading-tight">
          {item.name}
        </h4>
        {item.price && (
          <span className="text-lg font-bold text-amber-600 ml-4 flex-shrink-0">
            ${item.price}
          </span>
        )}
      </div>

      {item.description && (
        <p className="text-gray-600 text-sm leading-relaxed mb-2">
          {item.description}
        </p>
      )}

      {item.variants && (
        <div className="text-sm text-gray-500 mb-2">
          {item.variants.join(' • ')}
        </div>
      )}

      {item.addOns && item.addOns.length > 0 && (
        <div className="text-sm text-amber-700 font-medium">
          {item.addOns.join(' • ')}
        </div>
      )}
    </div>
  );
}

interface MenuCategoryProps {
  category: {
    name: string;
    items: any[];
    notes?: string;
    addOns?: string[];
  };
}

function MenuCategory({ category }: MenuCategoryProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <Card className="mb-6">
      <CardHeader
        className="pb-3 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl text-gray-900">{category.name}</CardTitle>
          <Button variant="ghost" size="sm" className="p-1">
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CardContent className="pt-0">
              {category.notes && (
                <div className="text-sm text-gray-600 italic mb-4 p-3 bg-amber-50 rounded-lg">
                  {category.notes}
                </div>
              )}

              <div className="space-y-1">
                {category.items.map((item, index) => (
                  <MenuItem key={index} item={item} />
                ))}
              </div>

              {category.addOns && category.addOns.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm font-medium text-gray-700 mb-2">Add to any {category.name.toLowerCase()}:</div>
                  <div className="text-sm text-amber-700">
                    {category.addOns.join(' • ')}
                  </div>
                </div>
              )}
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export function Menus() {
  const [activeTab, setActiveTab] = useState("breakfast");
  const [showServiceNotes, setShowServiceNotes] = useState(false);

  usePageTitle('Menus | Rum Runners St. Croix');

  const menuTabs = [
    { id: "breakfast", label: "Breakfast" },
    { id: "lunch", label: "Lunch" },
    { id: "dinner", label: "Dinner" },
    { id: "brunch", label: "Brunch" },
    { id: "drinks", label: "Drinks" },
    { id: "kids", label: "Kids" },
    { id: "desserts", label: "Desserts" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Our Menus</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted dishes featuring the finest Caribbean and Continental cuisine
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 md:grid-cols-7 mb-8 h-auto p-1 justify-items-center">
              {menuTabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="text-xs sm:text-sm font-medium py-3 px-2 data-[state=active]:bg-amber-600 data-[state=active]:text-white"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {menuTabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="space-y-6">
                    {menuData[tab.id as keyof typeof menuData].categories.map((category, index) => (
                      <MenuCategory key={index} category={category} />
                    ))}
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* Service Notes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <Button
            variant="outline"
            onClick={() => setShowServiceNotes(!showServiceNotes)}
            className="w-full sm:w-auto"
          >
            <Info className="w-4 h-4 mr-2" />
            Service & Dining Notes
            {showServiceNotes ? (
              <ChevronUp className="w-4 h-4 ml-2" />
            ) : (
              <ChevronDown className="w-4 h-4 ml-2" />
            )}
          </Button>

          <AnimatePresence>
            {showServiceNotes && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4"
              >
                <Card>
                  <CardContent className="pt-6">
                    <ul className="space-y-2 text-sm text-gray-600">
                      {serviceNotes.map((note, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-amber-600 mr-2">•</span>
                          {note}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}