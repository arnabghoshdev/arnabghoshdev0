import Contact1 from "@/components/Contact/Contact1";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Arnab Ghosh about Full Stack Developer, Software Engineer, Frontend Developer, Backend Developer, and Generative AI opportunities.",
  openGraph: {
    title: "Contact Arnab Ghosh",
    description:
      "Get in touch with Arnab Ghosh about Full Stack Developer, Software Engineer, Frontend Developer, Backend Developer, and Generative AI opportunities.",
  },
};

export default function ContactPage() {
  return (
    <main className="portfolio-main inner-page">
      <header className="page-heading">
        <p className="eyebrow">Contact / 04</p>
        <h1>Let’s connect.</h1>
        <p className="lead">
          For Full Stack Developer, Software Engineer, Frontend Developer,
          Backend Developer, Generative AI opportunities, and other suitable
          technical roles.
        </p>
      </header>
      <div className="contact-layout">
        <section className="contact-copy">
          <p className="body-copy">
            I’m open to Full Stack Developer, Software Engineer, Frontend
            Developer, Backend Developer, and Generative AI opportunities, as
            well as other suitable technical roles.
          </p>
          <div className="contact-details">
            <a href="mailto:arnabghoshdev0@gmail.com">
              <span>Email</span>arnabghoshdev0@gmail.com
            </a>
            <a href="tel:+916295400897">
              <span>Phone</span>+91 6295 400 897
            </a>
            <a href="https://github.com/arnabghoshdev" target="_blank" rel="noreferrer">
              <span>GitHub</span>github.com/arnabghoshdev
            </a>
            <a href="https://www.linkedin.com/in/arnabghoshdev/" target="_blank" rel="noreferrer">
              <span>LinkedIn</span>linkedin.com/in/arnabghoshdev
            </a>
            <div>
              <span>Based in</span>Arambagh, West Bengal, India
            </div>
          </div>
        </section>
        <Contact1 />
      </div>
    </main>
  );
}
