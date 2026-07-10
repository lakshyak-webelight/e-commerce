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
      "Register"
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
      <h3 className="mb-5 text-lg font-semibold text-surface-foreground">{title}</h3>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link}>
            <span className="group relative inline-block cursor-pointer text-surface-muted transition-colors duration-300 hover:text-surface-foreground">
              {link}
              <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-surface-foreground transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-surface text-surface-foreground mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-10 px-8 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h1 className="text-3xl font-extrabold">
            Product<span className="text-brand">X</span>
          </h1>

          <p className="mt-6 text-surface-muted">Subscribe</p>

          <p className="mt-2 text-sm text-surface-muted">
            Get 10% off your first order.
          </p>

          <div className="mt-6 flex overflow-hidden rounded-lg border border-surface-muted">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent px-4 py-3 text-sm outline-none text-surface-foreground placeholder-surface-muted"
            />

            <button className="bg-brand px-4 transition hover:bg-brand/90">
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

      <div className="border-t border-surface-muted/30 flex justify-center items-center">
        <div className="max-w-7xl mx-auto flex  items-center justify-between gap-4 px-8 py-6 text-sm text-surface-muted md:flex-row">
          <p>© {new Date().getFullYear()} ProductX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;