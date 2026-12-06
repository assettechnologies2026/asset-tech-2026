import { MapPin, Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { company, mapEmbedUrl } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Contact Asset Technologies in Grant Road East, Mumbai for enterprise IT hardware, networking, storage and business technology solutions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <Breadcrumbs crumbs={[{ name: "Contact Us", path: "/contact" }]} />
      <section className="py-12">
        <h1 className="text-[clamp(34px,5.5vw,64px)]">Let’s talk.</h1>
        <p className="mt-4 max-w-xl text-lg text-mu">Tell us what your business needs and our team will get back to you.</p>
      </section>

      <div className="grid gap-3.5 lg:grid-cols-[2fr_3fr]">
        <div className="grid content-start gap-3.5">
          <section className="tile p-7">
            <h2 className="mb-4 flex items-center gap-2 text-lg"><MapPin size={18} className="text-royal" /> Address</h2>
            <address className="not-italic text-mu">
              {company.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
            {company.email ? (
              <>
                <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg"><Mail size={18} className="text-royal" /> Email</h2>
                <a href={`mailto:${company.email}`} className="text-mu underline hover:text-royal">{company.email}</a>
              </>
            ) : (
              <p className="mt-6 text-sm text-mu">For the fastest response, use the enquiry form.</p>
            )}
          </section>
          <div className="tile h-72 lg:h-80">
            <iframe title={`Map showing the ${company.name} office in Grant Road East, Mumbai`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
          </div>
        </div>
        <section className="tile p-7 sm:p-9" aria-labelledby="enquiry-heading">
          <h2 id="enquiry-heading" className="mb-6 text-2xl">Send an enquiry</h2>
          <EnquiryForm variant="contact" />
        </section>
      </div>
    </div>
  );
}
