import { motion } from 'framer-motion';
import { usePageTitle } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { deckBarConfig } from '@/content/deckBar';
import { siteConfig } from '@/content/siteData';
import { openDirectionsNativeFirst } from '@/lib/utils';

function HoursBanner() {
  return (
    <div className="bg-amber-600 text-white py-3 px-4 text-center">
      <span className="text-sm">
        {deckBarConfig.hours.openHours} • {deckBarConfig.hours.closedDays}
      </span>
    </div>
  );
}

function SectionContainer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`py-16 px-4 ${className}`}>
      <div className="container mx-auto max-w-6xl">
        {children}
      </div>
    </section>
  );
}

function FeatureCard({ icon, label }: { icon: string; label: string }) {
  return (
    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="font-semibold text-gray-900">{label}</h3>
      </CardContent>
    </Card>
  );
}

function NoticeAlert() {
  return (
    <Card className="max-w-2xl mx-auto border-amber-200 bg-amber-50">
      <CardContent className="pt-6">
        <p className="text-center text-amber-800">
          {deckBarConfig.notice.message}
        </p>
      </CardContent>
    </Card>
  );
}

function WebcamEmbed() {
  return (
    <div className="bg-gray-100 rounded-lg p-8 text-center">
      <img
        src={deckBarConfig.webcam.placeholderImage}
        alt="Go to St. Croix Live Webcam"
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <p className="text-gray-600 mb-4">{deckBarConfig.webcam.message}</p>
      <Button
        className="bg-amber-600 hover:bg-amber-700 text-white"
        onClick={() => window.open(deckBarConfig.webcam.liveUrl, '_blank')}
      >
        View Live Webcam
      </Button>
    </div>
  );
}

export function DeckBar() {
  usePageTitle('The Deck Bar | Rum Runners St. Croix');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${deckBarConfig.hero.image}')` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            {deckBarConfig.hero.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            {deckBarConfig.hero.subhead}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3"
              onClick={() => window.open(`tel:${siteConfig.phone}`)}
            >
              Call Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-black px-8 py-3"
              onClick={openDirectionsNativeFirst}
            >
              Get Directions
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Hours Banner */}
      <HoursBanner />

      {/* About Section */}
      <SectionContainer>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {deckBarConfig.about.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {deckBarConfig.about.description}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {deckBarConfig.about.highlights.map((highlight, index) => (
              <FeatureCard key={index} icon={highlight.icon} label={highlight.label} />
            ))}
          </div>
        </motion.div>
      </SectionContainer>

      {/* Signature Drink Section */}
      <SectionContainer className="bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={deckBarConfig.signatureDrink.image}
                alt={deckBarConfig.signatureDrink.title}
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="text-left">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {deckBarConfig.signatureDrink.title}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {deckBarConfig.signatureDrink.description}
              </p>
              <Button
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white"
                onClick={() => window.location.href = '/menus'}
              >
                Try the RumRunner
              </Button>
            </div>
          </div>
        </motion.div>
      </SectionContainer>

      {/* Webcam Section */}
      <SectionContainer>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-8">Live Webcam</h2>
          <WebcamEmbed />
        </motion.div>
      </SectionContainer>

      {/* Notice Section */}
      <SectionContainer className="pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <NoticeAlert />
        </motion.div>
      </SectionContainer>
    </div>
  );
}