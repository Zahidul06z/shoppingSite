export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Top Section */}
      <div className="w-[90%] md:w-[80%] mx-auto py-10 flex flex-col md:flex-row justify-between gap-8">
        {/* Left: Logo + Description */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">
            <span className="text-orange-500">T</span>echItem
          </h2>
          <p className="text-gray-500 text-sm mt-3 leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>

        {/* Middle: Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-900">
            Company
          </h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-orange-500">Home</a></li>
            <li><a href="#" className="hover:text-orange-500">About us</a></li>
            <li><a href="#" className="hover:text-orange-500">Contact us</a></li>
            <li><a href="#" className="hover:text-orange-500">Privacy policy</a></li>
          </ul>
        </div>

        {/* Right: Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-900">
            Get in touch
          </h3>
          <p className="text-gray-600 text-sm mb-2">+1-234-567-890</p>
          <p className="text-gray-600 text-sm">contact@tusher.dev</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4">
        <p className="text-center text-gray-500 text-sm">
          Copyright © 2025 <span className="text-orange-500 font-medium">TechItem</span> All Right Reserved.
        </p>
      </div>
    </footer>
  );
}
