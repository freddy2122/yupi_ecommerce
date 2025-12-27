import { NextPage } from "next";
import { useEffect, useState } from "react";
import { fetchSiteSettings, SiteSettings } from "@/services/apiService";
import { Phone } from "lucide-react";

const ContactUS: NextPage = () => {
  const [phone, setPhone] = useState<string>("123-456-7890");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await fetchSiteSettings();
        if (settings && settings.phone) {
          setPhone(String(settings.phone));
        }
      } catch (error) {
        console.error("Failed to load site settings", error);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  return (
    <>
      <section className="bg-secondary py-10 sm:py-12">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 rounded-2xl bg-white/10 p-6 shadow-sm ring-1 ring-white/15 backdrop-blur sm:grid-cols-[auto,1fr,auto] sm:gap-8 sm:p-8">
            <div className="flex items-center justify-center sm:justify-start">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 sm:h-20 sm:w-20">
                <Phone className="h-8 w-8 text-white sm:h-10 sm:w-10" />
              </div>
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                If you have any question, please call us
              </h3>
              <p className="mt-1 text-sm font-medium text-white/80">Nous sommes disponibles pour t’aider.</p>
            </div>

            <div className="flex justify-center sm:justify-end">
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-secondary shadow-sm ring-1 ring-white/20 transition hover:bg-white/90"
              >
                {loading ? "Loading..." : phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUS;
