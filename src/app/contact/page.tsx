import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact – SVRA Technologies Private Limited",
  description:
    "Get in touch with SVRA Technologies Private Limited or request a free quote. Our team responds within one business day.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const mode = type === "quote" ? "quote" : "contact";

  return (
    <>
      <Navbar />
      <ContactForm key={mode} mode={mode} />
      <ContactInfo />
      <Footer />
    </>
  );
}
