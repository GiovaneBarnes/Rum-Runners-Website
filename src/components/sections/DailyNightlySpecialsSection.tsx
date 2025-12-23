import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FacebookSpecialsCTA } from '@/components/ui/FacebookSpecialsCTA';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { facebookConfig } from '@/content/facebook';

export function DailyNightlySpecialsSection() {
  const infoCards = [
    {
      title: "Posted Daily",
      description: "Specials are updated on Facebook"
    },
    {
      title: "Nightly Updates",
      description: "Check Facebook before you head over"
    },
    {
      title: "Fastest Source",
      description: "Most current specials + announcements"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Daily & Nightly Specials</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We post today's specials and updates on Facebook.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {infoCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{card.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <FacebookSpecialsCTA variant="secondary" />
            <ExternalLink
              href={facebookConfig.specialsUrl}
              className="text-blue-600 hover:text-blue-800 underline font-medium"
            >
              Open Facebook Page
            </ExternalLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}