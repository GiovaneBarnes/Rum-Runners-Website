import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { menuData } from '@/content/siteData';

export function MenuHighlights() {
  const highlights = [
    {
      title: 'Breakfast',
      description: 'Start your day with fresh Caribbean flavors',
      items: menuData.breakfast.categories.find(cat => cat.name === 'Breakfast Items')?.items.slice(0, 2) || []
    },
    {
      title: 'Lunch',
      description: 'Light and refreshing midday meals',
      items: [
        ...(menuData.lunch.categories.find(cat => cat.name === 'Appetizers')?.items.slice(0, 1) || []),
        ...(menuData.lunch.categories.find(cat => cat.name === 'Sandwiches / Wraps')?.items.slice(0, 1) || [])
      ]
    },
    {
      title: 'Dinner',
      description: 'Elegant evening dining with harbor views',
      items: menuData.dinner.categories.find(cat => cat.name === 'Entrées')?.items.slice(0, 2) || []
    },
    {
      title: 'Brunch',
      description: 'Weekend celebration with champagne',
      items: [
        ...(menuData.brunch.categories.find(cat => cat.name === 'Breakfast Items')?.items.slice(0, 1) || []),
        ...(menuData.brunch.categories.find(cat => cat.name === 'Lunch Items')?.items.slice(0, 1) || [])
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the perfect blend of Caribbean and Continental cuisine
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                  <p className="text-gray-600 text-sm">{category.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.items.map((item: any, itemIndex: number) => (
                      <div key={itemIndex} className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                        </div>
                        {item.price && (
                          <span className="font-semibold text-amber-600 ml-4 flex-shrink-0">
                            ${item.price}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => window.location.href = '/menus'}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            View Full Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
}