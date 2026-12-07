export const revalidate = 60;

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/FadeIn";
import Galeria from "@/components/Galeria";
import { getGalerias } from "@/lib/sanity";

export const metadata = {
  title: "Galeria de Fotos — Iate Clube Brasileiro",
  description:
    "Momentos do Iate Clube Brasileiro: regatas, eventos sociais e a vida do clube às margens da Baía de Guanabara.",
};

export default async function GaleriaPage() {
  const galerias = await getGalerias().catch(() => []);

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="O Clube"
          title="Galeria de Fotos"
          description="Momentos do Iate Clube Brasileiro — regatas, eventos sociais e a vida do clube às margens da Baía de Guanabara."
          breadcrumb={[{ label: "O Clube", href: "/#sobre" }, { label: "Galeria de Fotos" }]}
        />

        <FadeIn>
          <div className="bg-white px-6 py-16">
            <div className="max-w-7xl mx-auto">
              <Galeria galerias={galerias} />
            </div>
          </div>
        </FadeIn>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
