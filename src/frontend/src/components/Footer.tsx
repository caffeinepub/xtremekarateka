import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Schedule", href: "#schedule" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: SiFacebook, label: "Facebook", href: "https://facebook.com" },
  { icon: SiInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: SiYoutube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-border py-16"
      style={{ background: "oklch(0.08 0.005 20)" }}
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img
              src="/assets/generated/xtremekarateka-logo-transparent.dim_400x200.png"
              alt="XtremeKarateKa"
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Forging discipline, strength, and excellence in martial arts since
              2008. Your journey to becoming extraordinary begins here.
            </p>
          </div>

          <div>
            <h4
              className="font-display font-extrabold text-sm tracking-widest uppercase mb-5"
              style={{ color: "oklch(0.58 0.22 25)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="font-display font-extrabold text-sm tracking-widest uppercase mb-5"
              style={{ color: "oklch(0.58 0.22 25)" }}
            >
              Connect With Us
            </h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-ocid="footer.link"
                  className="w-10 h-10 flex items-center justify-center rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              1247 Warrior Way, Suite 100
              <br />
              Phoenix, AZ 85001
              <br />
              (602) 555-0174
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} XtremeKarateKa. All rights
            reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with &#10084;&#65039; using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
