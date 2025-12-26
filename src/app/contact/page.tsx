import PageSection from "@/components/PageSection";
import GlassCard from "@/components/GlassCard";

export default function ContactPage() {
  return (
    <PageSection
      title="Get In Touch"
      subtitle="Let’s connect and discuss opportunities or collaborations"
    >
      <div className="grid md:grid-cols-2 gap-10">

        {/* Contact Form */}
        <GlassCard title="Send a Message">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-slate-900 p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-slate-900 p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full bg-slate-900 p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400 resize-none"
            />

            <button
              type="submit"
              className="w-full bg-sky-400 text-black py-3 rounded-lg font-medium hover:bg-sky-300"
            >
              Send Message
            </button>
          </form>
        </GlassCard>

        {/* Contact Information */}
        <GlassCard title="Contact Information" accent="violet">
          <div className="space-y-4 text-gray-300">
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="font-medium">jagtaprahul752@gmail.com</p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Phone</p>
              <p className="font-medium">+91 8010196074</p>
            </div>

            <div>
              <p className="text-sm text-gray-400">GitHub</p>
              <a
                href="https://github.com/Rahul96-max"
                target="_blank"
                className="font-medium text-sky-400 hover:underline"
              >
                github.com/Rahul96-max
              </a>
            </div>

            <div>
              <p className="text-sm text-gray-400">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/rahul-jagtap-28833324a/"
                target="_blank"
                className="font-medium text-sky-400 hover:underline"
              >
                linkedin.com/in/rahul-jagtap
              </a>
            </div>
          </div>
        </GlassCard>

      </div>
    </PageSection>
  );
}
