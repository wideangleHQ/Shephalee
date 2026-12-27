import { getImageProps } from "next/image";
import { flagship } from "@/lib/flagship";

function Photo() {
  const { image, mobileImage, position } = flagship;
  if (!image) return <p className="flagship-placeholder">Store photograph to be added</p>;
  const common = { alt: "The SHEPHALEE flagship store in Bhubaneswar", sizes: "100vw" };
  const { props } = getImageProps({ ...common, src: image });
  const mobile = mobileImage ? getImageProps({ ...common, src: mobileImage }).props.srcSet : undefined;
  return (
    <picture>
      {mobile && <source media="(max-width: 639px)" srcSet={mobile} sizes="100vw" />}
      <img {...props} alt={common.alt} className="flagship-img" style={{ objectPosition: position }} />
    </picture>
  );
}

export default function FlagshipStore() {
  return (
    <section className="flagship" aria-labelledby="flagship-title">
      <Photo />
      <div className="flagship-copy">
        <p className="flagship-eyebrow">Experience Shephalee</p>
        <h2 id="flagship-title">Visit Our Flagship Store in Bhubaneswar</h2>
        <p className="flagship-text">
          Discover our world of thoughtfully crafted creations and experience the details, textures and artistry in person.
        </p>
        {flagship.mapUrl && (
          <a className="btn btn-light" href={flagship.mapUrl} target="_blank" rel="noopener noreferrer">
            Find our store<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </section>
  );
}
