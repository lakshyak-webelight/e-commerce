import { Send } from "lucide-react";

const footer = [
  {
    title: "Support",
    links: [
      "111 Bijoy Sarani, Dhaka, DH 1515, Bangladesh",
      "Email: support@productx.com",
      "Phone: +880 1761 111111",
    ],
  },
  {
    title: "Account",
    links: [
      "My Account",
      "Login",
      "Register",
      "Cart",
      "Wishlist",
    ],
  },
  {
    title: "Quick Links",
    links: [
      "Privacy Policy",
      "Terms of Use",
      "Return Policy",
      "FAQ",
    ],
  },
];


function FooterSection({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-lg font-semibold text-white">{title}</h3>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link}>
            <span className="group relative inline-block cursor-pointer text-gray-400 transition-colors duration-300 hover:text-white">
              {link}
              <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-950 text-white mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-10 px-8 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h1 className="text-3xl font-extrabold">
            Product<span className="text-blue-500">X</span>
          </h1>

          <p className="mt-6 text-gray-400">Subscribe</p>

          <p className="mt-2 text-sm text-gray-500">
            Get 10% off your first order.
          </p>

          <div className="mt-6 flex overflow-hidden rounded-lg border border-gray-700">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent px-4 py-3 text-sm outline-none"
            />

            <button className="bg-blue-600 px-4 transition hover:bg-blue-700">
              <Send size={18} />
            </button>
          </div>
        </div>

        {footer.map((section) => (
          <FooterSection
            key={section.title}
            title={section.title}
            links={section.links}
          />
        ))}
      </div>

      <div className="border-t border-gray-800 flex justify-center items-center">
        <div className="max-w-7xl mx-auto flex  items-center justify-between gap-4 px-8 py-6 text-sm text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} ProductX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;