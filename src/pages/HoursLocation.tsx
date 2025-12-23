import { motion } from 'framer-motion';
import { usePageTitle } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { siteConfig } from '@/content/siteData';
import { openDirectionsNativeFirst } from '@/lib/utils';

export function HoursLocation() {
  usePageTitle('Hours & Location | Rum Runners St. Croix');
  usePageTitle('Hours & Location | Rum Runners St. Croix');
  const hours = [
    { day: 'Monday', hours: siteConfig.hours.monday },
    { day: 'Tuesday', hours: siteConfig.hours.tuesday },
    { day: 'Wednesday', hours: siteConfig.hours.wednesday },
    { day: 'Thursday', hours: siteConfig.hours.thursday },
    { day: 'Friday', hours: siteConfig.hours.friday },
    { day: 'Saturday', hours: siteConfig.hours.saturday },
    { day: 'Sunday', hours: siteConfig.hours.sunday }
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
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Hours & Location</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find us at the heart of Christiansted's waterfront dining scene
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Hours of Operation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {hours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <span className="font-medium text-gray-900">{schedule.day}</span>
                      <span className={`text-gray-600 ${schedule.hours === 'Closed' ? 'text-red-500 font-medium' : ''}`}>
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Location & Contact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Address</h4>
                    <p className="text-gray-600">{siteConfig.location}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Contact</h4>
                    <div className="space-y-2">
                      <p className="text-gray-600">
                        <span className="font-medium">Phone:</span> {siteConfig.phone}
                      </p>
                      <p className="text-gray-600">
                        <span className="font-medium">Email:</span> {siteConfig.email}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4">
              <Button
                size="lg"
                className="w-full md:flex-1 bg-amber-600 hover:bg-amber-700"
                onClick={() => window.open(`tel:${siteConfig.phone}`)}
              >
                Call Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full md:flex-1"
                onClick={openDirectionsNativeFirst}
              >
                Get Directions
              </Button>
            </div>

            {/* Interactive Map */}
            <Card>
              <CardContent className="p-0">
                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                  <iframe
                    src="https://maps.google.com/maps?q=1044+Queen+Cross+St,+Christiansted,+St+Croix+00820&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Rum Runners Location Map"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}