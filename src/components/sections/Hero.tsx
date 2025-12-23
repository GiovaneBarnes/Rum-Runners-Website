import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { FacebookSpecialsCTA } from '@/components/ui/FacebookSpecialsCTA';
import { siteConfig } from '@/content/siteData';
import { openDirectionsNativeFirst } from '@/lib/utils';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/Exterior+-+Boardwalk-1920w.jpg.webp')",
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 text-gray-200"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-3"
            onClick={() => window.location.href = '/menus'}
          >
            View Menus
          </Button>
          <FacebookSpecialsCTA className="w-full sm:w-auto px-8 py-3" />
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-white text-white bg-transparent hover:bg-white hover:text-black px-8 py-3"
            onClick={() => window.open(`tel:${siteConfig.phone}`)}
          >
            Call Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-white text-white bg-transparent hover:bg-white hover:text-black px-8 py-3"
            onClick={openDirectionsNativeFirst}
          >
            Get Directions
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
}