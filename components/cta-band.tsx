import { MarketingButton } from "@/components/marketing-cta";

type CtaBandProps = {
  heading: string;
  text: string;
  button: string;
  /** Where the button goes (usually the contact form on the landing page). */
  href: string;
};

/** Blue call-to-action band: heading, one supporting line, one button. */
export function CtaBand({ heading, text, button, href }: CtaBandProps) {
  return (
    <section className="about-cta">
      <div className="shell about-cta-inner">
        <div className="about-cta-text">
          <h2>{heading}</h2>
          <p>{text}</p>
        </div>
        <MarketingButton href={href}>{button}</MarketingButton>
      </div>
    </section>
  );
}
