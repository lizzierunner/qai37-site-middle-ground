import type { Metadata } from "next";
import ContactButton from "@/components/ContactButton";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the qAI37 founding team.",
};

const openRoles = [
  { title: "Research Engineer, Quantum/ML", dept: "Research", location: "San Francisco / Remote" },
  { title: "Software Engineer, Platform", dept: "Engineering", location: "Remote" },
  { title: "Product Designer", dept: "Design", location: "San Francisco" },
  { title: "Operations & People Lead", dept: "Operations", location: "San Francisco" },
];

export default function Contact() {
  return (
    <div className="p-contact">
      <section className="intro">
        <div className="wrap">
          <span className="eyebrow reveal">Get in touch</span>
          <h1 className="reveal s1">Contact</h1>
          <p className="lede reveal s2">Questions, partnerships, or press — reach us directly.</p>
          <div className="contact-grid reveal s3">
            <div className="contact-person">
              <p className="contact-name">Ted Stockwell</p>
              <p className="contact-role">Founder & CEO</p>
              <ContactButton />
            </div>
            <div className="contact-person">
              <p className="contact-name">Michelle Holtmann</p>
              <p className="contact-role">President & Chief Strategy Officer</p>
              <ContactButton />
            </div>
          </div>
          <div className="careers-section reveal s4">
            <p className="contact-name">Careers</p>
            <p className="contact-role">Join qAI37</p>
            <p className="careers-copy">
              We&apos;re a small team working at the intersection of quantum computing and AI.
              Don&apos;t see a fit below but think you should be here anyway? Reach out.
            </p>
            <div className="careers-list">
              {openRoles.map((role) => (
                <div className="careers-item" key={role.title}>
                  <div>
                    <p className="careers-title">{role.title}</p>
                    <p className="careers-meta">{role.dept} · {role.location}</p>
                  </div>
                  <a
                    className="careers-apply"
                    href={`mailto:careers@qAI37.com?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  >
                    Apply →
                  </a>
                </div>
              ))}
            </div>
            <a className="contact-email careers-email" href="mailto:careers@qAI37.com">careers@qAI37.com</a>
          </div>
        </div>
      </section>
    </div>
  );
}
