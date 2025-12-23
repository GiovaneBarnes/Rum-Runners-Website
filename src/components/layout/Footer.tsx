import { siteConfig } from '@/content/siteData';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{siteConfig.name}</h3>
            <p className="text-gray-300 mb-4">{siteConfig.description}</p>
            <p className="text-gray-300">{siteConfig.location}</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <p>Phone: {siteConfig.phone}</p>
              <p>Email: {siteConfig.email}</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Hours</h4>
            <div className="space-y-1 text-gray-300 text-sm">
              <p>Mon: {siteConfig.hours.monday}</p>
              <p>Tue-Thu: {siteConfig.hours.tuesday}</p>
              <p>Fri-Sat: {siteConfig.hours.friday}</p>
              <p>Sun: {siteConfig.hours.sunday}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}