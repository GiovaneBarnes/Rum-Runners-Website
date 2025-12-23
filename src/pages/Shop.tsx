import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePageTitle } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { shopConfig } from '@/content/shop';

function FulfillmentCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  return (
    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
}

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
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
          <div className="text-2xl font-bold text-amber-600 mb-4">${product.price}</div>
          <Button
            className="w-full bg-amber-600 hover:bg-amber-700"
            onClick={() => window.open(product.externalUrl, '_blank')}
          >
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function Shop() {
  usePageTitle('Online Shop | Rum Runners St. Croix');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${shopConfig.hero.image}')` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            {shopConfig.hero.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            {shopConfig.hero.subhead}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/shop/gift-certificates">
              <Button size="lg" className="w-full bg-amber-600 hover:bg-amber-700 text-white px-8 py-3">
                Shop Gift Certificates
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-black px-8 py-3"
              onClick={() => window.open(shopConfig.merchandise.externalUrl, '_blank')}
            >
              Shop Merchandise
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-lg text-gray-600 leading-relaxed">
              {shopConfig.intro.text}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fulfillment Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {shopConfig.fulfillment.map((item, index) => (
              <FulfillmentCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gift Certificates */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
              Featured
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Gift Certificates</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {shopConfig.giftCertificates.note}
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {shopConfig.giftCertificates.products.map((product) => (
              <GiftCertificateCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/shop/gift-certificates">
              <Button variant="outline" size="lg">
                View All Gift Certificates
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Merchandise Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="p-8">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {shopConfig.merchandise.title}
                </h3>
                <Button
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700"
                  onClick={() => window.open(shopConfig.merchandise.externalUrl, '_blank')}
                >
                  {shopConfig.merchandise.buttonText}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}