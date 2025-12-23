import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ReviewCard } from '@/components/ui/ReviewCard';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { facebookConfig } from '@/content/facebook';

export function FacebookReviewsSection() {
  const { reviewsStats, featuredReviews, reviewsUrl } = facebookConfig;

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Guests Say</h2>
          <p className="text-xl text-gray-600 mb-6">
            {reviewsStats.rating} of guests recommend us ({reviewsStats.totalReviews.toLocaleString()} reviews)
          </p>
          <ExternalLink href={reviewsUrl}>
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white"
              aria-label="Read all reviews on Facebook"
            >
              Read Reviews on Facebook
            </Button>
          </ExternalLink>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredReviews.slice(0, 6).map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ReviewCard {...review} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <ExternalLink href={reviewsUrl}>
            <Button variant="outline" size="lg">
              See All Reviews
            </Button>
          </ExternalLink>
        </motion.div>
      </div>
    </section>
  );
}