import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Brand */}
          <h2 className="text-lg font-serif tracking-wide">💎 Wangun Jewelry</h2>

          {/* Contact */}
          <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>contact@wangun.com</span>
            </div>

            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+84 912 345 678</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Ho Chi Minh City, Vietnam</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 text-xs text-gray-400 text-center">© {new Date().getFullYear()} Wangun Jewelry. All rights reserved.</div>
      </div>
    </footer>
  );
}
