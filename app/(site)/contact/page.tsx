import { Mail, MessageSquare, Timer } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Questions about the process, mentorship or collaborations — send a message. I read everything and reply within 48 hours.",
  path: "/contact",
});

const notes = [
  {
    Icon: Mail,
    title: "Everything gets read",
    body: "Mentorship questions, collaboration ideas, journal feedback — it all lands in one inbox that I check daily.",
  },
  {
    Icon: Timer,
    title: "48-hour replies",
    body: "Usually faster outside of trading hours. If it's session time, the charts come first — you'd want it that way.",
  },
  {
    Icon: MessageSquare,
    title: "No trade advice",
    body: "I can't tell you what to buy or sell — ever. Questions about process, risk and learning are always welcome.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk process"
        description="For mentorship enquiries, speaking, collaborations or honest feedback on the platform."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            {notes.map((note, i) => (
              <Reveal key={note.title} delay={i * 0.07}>
                <div className="flex gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
                    <note.Icon className="size-4 text-primary" aria-hidden />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold">{note.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {note.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="glass rounded-2xl p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
