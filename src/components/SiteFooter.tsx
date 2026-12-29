import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/Logo Full.png";
import { getCollections, getPolicies, storeConnected } from "@/lib/shopify";
import { href, legacyCollections, LEGACY, pages, shopCategories, social, SPECIAL_HANDLES } from "@/lib/site";

// The live site's newsletter field has no working endpoint, so the form only
// renders once a real one is configured.
const newsletterAction = process.env.NEXT_PUBLIC_NEWSLETTER_ACTION;

// Store-managed policies when connected (only those that exist); otherwise the live site's policy pages.
async function policyLinks() {
  if (!storeConnected) {
    return [
      { label: "Returns & Exchanges", href: `${LEGACY}/returns-and-exchanges` },
      { label: "Privacy Policy", href: `${LEGACY}/privacy-policy` },
      { label: "Terms & Conditions", href: `${LEGACY}/terms-and-conditions` },
    ];
  }
  try {
    return Object.values(await getPolicies())
      .filter((p) => p !== null)
      .map((p) => ({ label: p.title, href: `/policies/${p.handle}` }));
  } catch {
    return [];
  }
}

async function collectionLinks() {
  const list = storeConnected
    ? (await getCollections().catch(() => [])).filter((c) => !SPECIAL_HANDLES.has(c.handle))
    : legacyCollections;
  return list.slice(0, 6).map((c) => ({ label: c.title, href: href.collection(c.handle) }));
}

export default async function SiteFooter() {
  const columns: { title: string; href?: string; links: { label: string; href: string }[] }[] = [
    {
      title: "Shop",
      href: href.shop(),
      links: [{ label: "Shop All", href: href.shop() }, ...shopCategories.map((c) => ({ label: c.label, href: href.shopCategory(c.id) }))],
    },
    {
      title: "Collections",
      href: href.collections(),
      links: [...(await collectionLinks()), { label: "All collections", href: href.collections() }],
    },
    {
      title: "House",
      links: [
        { label: "Our Story", href: pages.story },
        { label: "Our Fashion Statement", href: pages.fashionStatement },
        { label: "Journal", href: pages.journal },
      ],
    },
    {
      title: "Assistance",
      links: [
        { label: "Contact Us", href: pages.contact },
        { label: "Bespoke", href: pages.bespoke },
        { label: "WhatsApp +91 77359 64445", href: social.whatsapp },
        ...(await policyLinks()),
      ],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Image src={logo} alt="SHEPHALEE" sizes="200px" style={{ width: 190, height: "auto" }} />
          <p>
            Shephalee began as an effect of deliberations, dialogue, sheer passion, and a thirst to
            showcase our handwoven fabrics to the world in a new avatar.
          </p>
        </div>

        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="label">{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="footer-news">
          <h2 className="label">Newsletter</h2>
          {newsletterAction ? (
            <form action={newsletterAction} method="post" className="news-form">
              <label htmlFor="sub_email" className="sr-only">Email address</label>
              <input id="sub_email" name="sub_email" type="email" required placeholder="Your email" autoComplete="email" />
              <button type="submit" className="btn">Subscribe</button>
            </form>
          ) : (
            <p>Follow SHEPHALEE for new collections.</p>
          )}
          <ul className="footer-social">
            <li><a href={social.instagram} rel="noopener">Instagram</a></li>
            <li><a href={social.facebook} rel="noopener">Facebook</a></li>
            <li><a href={social.pinterest} rel="noopener">Pinterest</a></li>
          </ul>
        </div>
      </div>
      <p className="footer-legal">© 2024 SHEPHALEE FASHION (OPC) PVT LTD. All rights reserved.</p>
    </footer>
  );
}
