import Link from 'next/link';

const links = {
  Resources: ['Blog', 'Newsletter', 'Events', 'Help Centre', 'Supportt'],
  Company: ['Cookies', 'Licenses', 'Settings', 'Contact'],
  Social: ['Twitter', 'Linkedin', 'Facebook', 'Instagram'],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* Brand column — hidden on smallest screens to save space */}
          <div className="hidden lg:block" />
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white text-sm font-semibold mb-4">{section}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-6 flex flex-col sm:flex-row sm:justify-end gap-3 sm:gap-6">
          <Link href="#" className="text-xs hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-xs hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
