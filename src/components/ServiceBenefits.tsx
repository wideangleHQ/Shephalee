import { storeConnected } from "@/lib/shopify";

// Icons: Phosphor Icons "thin" (package, coat-hanger, handbag), MIT License, (c) 2023 Phosphor Icons.
// https://phosphoricons.com
const ICONS = {
  delivery: "M221.76,69.66l-88-48.18a12,12,0,0,0-11.52,0l-88,48.18A12,12,0,0,0,28,80.18v95.64a12,12,0,0,0,6.24,10.52l88,48.18a11.95,11.95,0,0,0,11.52,0l88-48.18A12,12,0,0,0,228,175.82V80.18A12,12,0,0,0,221.76,69.66ZM126.08,28.5a3.94,3.94,0,0,1,3.84,0L216.67,76,178.5,96.89a4,4,0,0,0-.58-.4l-88-48.18Zm1.92,96L39.33,76,81.56,52.87l88.67,48.54Zm-89.92,54.8a4,4,0,0,1-2.08-3.5V83.29l88,48.16v94.91Zm179.84,0h0l-85.92,47V131.45l40-21.89V152a4,4,0,0,0,8,0V105.18l40-21.89v92.53A4,4,0,0,1,217.92,179.32Z",
  styling: "M239.18,174.4,134.67,96l27.72-20.8A4,4,0,0,0,164,72a36,36,0,1,0-72,0,4,4,0,0,0,8,0,28,28,0,0,1,55.92-2l-30.26,22.7-.14.1L16.82,174.4A12,12,0,0,0,24,196H232a12,12,0,0,0,7.2-21.6Zm-3.41,10.87A3.88,3.88,0,0,1,232,188H24a4,4,0,0,1-2.4-7.2L128,101l106.38,79.8A3.88,3.88,0,0,1,235.77,185.27Z",
  shopping: "M235.92,198.59l-14.26-120a12,12,0,0,0-12-10.59H172V64a44,44,0,0,0-88,0v4H46.33a12,12,0,0,0-12,10.59l-14.26,120A12,12,0,0,0,23,207.94,12.11,12.11,0,0,0,32.08,212H223.92a12.11,12.11,0,0,0,9.06-4.06A12,12,0,0,0,235.92,198.59ZM92,64a36,36,0,0,1,72,0v4H92ZM227,202.63a4.08,4.08,0,0,1-3.08,1.37H32.08A4.08,4.08,0,0,1,29,202.63a3.9,3.9,0,0,1-1-3.09l14.25-120a4,4,0,0,1,4-3.54H84v28a4,4,0,0,0,8,0V76h72v28a4,4,0,0,0,8,0V76h37.67a4,4,0,0,1,4.05,3.54l14.25,120A3.9,3.9,0,0,1,227,202.63Z",
};

// Each claim is limited to what the store supports: it sells and ships, offers customisation by
// appointment, and (once connected) checks out through Shopify.
const benefits: { icon: keyof typeof ICONS; title: string; text: string }[] = [
  { icon: "delivery", title: "Thoughtful delivery", text: "A seamless delivery experience, with care taken at every step." },
  { icon: "styling", title: "Personal appointments", text: "Book an appointment with our team to customise your creation." },
  {
    icon: "shopping",
    title: "Seamless shopping",
    text: storeConnected ? "Enjoy a considered and secure shopping experience." : "Enjoy a considered shopping experience.",
  },
];

export default function ServiceBenefits() {
  return (
    <section className="benefits" aria-labelledby="benefits-title">
      <h2 id="benefits-title" className="sr-only">Shopping with Shephalee</h2>
      <ul>
        {benefits.map((b) => (
          <li key={b.icon}>
            <svg viewBox="0 0 256 256" width="34" height="34" fill="currentColor" aria-hidden="true" focusable="false">
              <path d={ICONS[b.icon]} />
            </svg>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
