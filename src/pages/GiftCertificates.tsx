import { motion } from 'framer-motion';
import { usePageTitle } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { shopConfig } from '@/content/shop';

function GiftCertificateCard({ product }: { product: typeof shopConfig.giftCertificates.products[0] }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="text-center">
          <img
            src={shopConfig.giftCertificates.image}
            alt="Rum Runners Gift Certificate"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
          <div className="text-3xl font-bold text-amber-600 mb-6">${product.price}</div>
          <Button
            className="w-full bg-amber-600 hover:bg-amber-700"
            size="lg"
            onClick={() => window.open(product.externalUrl, '_blank')}
          >
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function GiftCertificates() {
  usePageTitle('Gift Certificates | Rum Runners St. Croix');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Gift Certificates</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {shopConfig.giftCertificates.note}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {shopConfig.giftCertificates.products.map((product) => (
            <GiftCertificateCard key={product.id} product={product} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <Card>
            <CardHeader>
              <CardTitle>Gift Certificate Details</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Shipped directly to the recipient</li>
                <li>Perfect gift for any occasion</li>
                <li>Valid for food, drinks, and merchandise</li>
                <li>No expiration date</li>
                <li>Can be used in person or for takeout</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}