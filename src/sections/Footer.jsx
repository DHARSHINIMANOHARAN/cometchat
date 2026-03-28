export default function Footer() {
  return (
    <footer className="relative  text-[#8B8BA3] px-6 md:px-16 lg:px-24 pt-20 pb-10 overflow-hidden">
      <div className="absolute bottom-10 left-0 w-full text-[120px] md:text-[180px] font-bold text-[#0B0B25] opacity-40 select-none pointer-events-none">
        cometchat
      </div>

      <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-16 gap-y-12 text-[13px] leading-6">
        <div>
          <h3 className="text-purple-600 text-[13px] font-semibold mb-4">
            Platform
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Chat & Messaging</li>
            <li className="hover:text-white">Voice & Video Calls</li>
          </ul>

          <h3 className="text-gray-300 text-[13px] font-semibold mt-6 mb-4">
            Features
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Chat & Messaging</li>
            <li className="hover:text-white">Voice & Video Calls</li>
            <li className="hover:text-white">Notifications</li>
            <li className="hover:text-white">Analytics & Insights</li>
            <li className="hover:text-white">Multi-Tenant Chat</li>
          </ul>

          <h3 className="text-gray-300 text-[13px] font-semibold mt-6 mb-4">
            Integration Methods
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">UI Kits</li>
            <li className="hover:text-white">SDKs & APIs</li>
          </ul>
        </div>

        <div>
          <h3 className="text-purple-600 text-[13px] font-semibold mb-4">
            Solutions
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">By Use cases</li>
            <li className="hover:text-white">On-demand</li>
            <li className="hover:text-white">Online Marketplaces</li>
            <li className="hover:text-white">SaaS Businesses</li>
            <li className="hover:text-white">Healthcare & Telehealth</li>
            <li className="hover:text-white">Community & Social</li>
            <li className="hover:text-white">Dating</li>
          </ul>

          <h3 className="text-gray-300 text-[13px] font-semibold mt-6 mb-4">
            Comparison
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">CometChat vs Sendbird</li>
            <li className="hover:text-white">Compare Top Chat SDKs</li>
            <li className="hover:text-white">Sendbird Alternatives</li>
            <li className="hover:text-white">Stream Chat Alternatives</li>
          </ul>
        </div>

        <div>
          <h3 className="text-purple-600 text-[13px] font-semibold mb-4">
            Developers
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Docs</li>
            <li className="hover:text-white">Sample Apps</li>
            <li className="hover:text-white">APIs</li>
            <li className="hover:text-white">Product Updates</li>
            <li className="hover:text-white">Feature Requests</li>
            <li className="hover:text-white">System Status</li>
          </ul>

          <h3 className="text-gray-300 text-[13px] font-semibold mt-6 mb-4">
            Support
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Community</li>
            <li className="hover:text-white">Help Center</li>
            <li className="hover:text-white">Office Hours</li>
            <li className="hover:text-white">Report an issue</li>
          </ul>
        </div>

        <div>
          <h3 className="text-purple-600 text-[13px] font-semibold mb-4">
            Resources
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Templates</li>
            <li className="hover:text-white">Tutorials</li>
            <li className="hover:text-white">Blog</li>
          </ul>

          <h3 className="text-gray-300 text-[13px] font-semibold mt-6 mb-4">
            Chat UI Kits
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">React Chat UI Kit</li>
            <li className="hover:text-white">Flutter Chat UI Kit</li>
            <li className="hover:text-white">Android Chat UI Kit</li>
            <li className="hover:text-white">React Native Chat UI Kit</li>
            <li className="hover:text-white">iOS Chat UI Kit</li>
          </ul>
        </div>

        <div>
          <h3 className="text-purple-600 text-[13px] font-semibold mb-4">
            Company
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Careers</li>
            <li className="hover:text-white">Partners</li>
            <li className="hover:text-white">Pricing</li>
            <li className="hover:text-white">Implementation Services</li>
            <li className="hover:text-white">Chat with us</li>
          </ul>

          <h3 className="text-gray-300 text-[13px] font-semibold mt-6 mb-4">
            Terms and Legal
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white">Terms of Service</li>
            <li className="hover:text-white">Privacy Policy</li>
            <li className="hover:text-white">Sub-processors List</li>
            <li className="hover:text-white">Data Processing Addendum</li>
            <li className="hover:text-white">
              Vulnerability Disclosure Program
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#1A1A3A] mt-16 pt-6 relative flex flex-col md:flex-row justify-between items-center text-[12px] text-[#6C6C85]">
        <p>2025 © CometChat</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white">Terms of Use</span>
          <span className="hover:text-white">Privacy Policy</span>
        </div>

        <div className="flex gap-5 mt-4 md:mt-0">
          <span>Facebook</span>
          <span>LinkedIn</span>
          <span>Instagram</span>
          <span>Twitter</span>
          <span>GitHub</span>
        </div>
      </div>
    </footer>
  );
}
