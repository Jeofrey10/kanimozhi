import portrait from '../../assets/kanimozhi-portrait.webp';
import { ABOUT } from '../../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden bg-studio"
    >
      <div className="wrap grid lg:grid-cols-12 lg:gap-x-8">
        <div className="pt-20 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-center lg:py-32">
          <h2 id="about-heading" className="section-title">
            {ABOUT.heading}
          </h2>
          <div className="mt-8 max-w-[36rem] space-y-5 text-lg sm:text-xl sm:leading-relaxed">
            {ABOUT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <img
          src={portrait}
          width={935}
          height={1024}
          loading="lazy"
          decoding="async"
          alt="Portrait photograph of Kanimozhi in a black blazer"
          className="portrait-blend mx-auto mt-6 w-full max-w-[42rem] self-end lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-16"
        />
      </div>
    </section>
  );
}
