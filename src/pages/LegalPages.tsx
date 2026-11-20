import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | VALNUSA"
        description="Privacy Policy governing corporate inquiries, RFQ submissions, and website data handling on the VALNUSA platform."
        canonicalPath="/privacy-policy"
      />
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
          <h1 className="text-3xl font-extrabold text-[#092D5E]">Privacy Policy</h1>
          <p className="text-sm text-[#53677D]">
            Template Corporate Privacy Notice — Editable prior to official commercial launch.
          </p>
          <div className="space-y-4 text-sm sm:text-base text-[#53677D] leading-relaxed">
            <p>
              VALNUSA collects business contact information (such as full name, corporate email, company name, telephone number, and technical equipment specifications) solely when voluntarily submitted through inquiry, consultation, or Request for Quotation (RFQ) forms.
            </p>
            <p>
              Submitted technical and commercial details are used strictly to respond to engineering consultations, prepare equipment quotations, and coordinate requested industrial services. VALNUSA does not sell business contact records to third-party marketing brokers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | VALNUSA"
        description="Terms and Conditions for using the VALNUSA corporate website, technical specifications catalog, and B2B RFQ platform."
        canonicalPath="/terms-and-conditions"
      />
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumb items={[{ label: 'Terms & Conditions' }]} />
          <h1 className="text-3xl font-extrabold text-[#092D5E]">Terms & Conditions</h1>
          <p className="text-sm text-[#53677D]">
            Template Terms of Use — Editable in Admin CMS prior to commercial deployment.
          </p>
          <div className="space-y-4 text-sm sm:text-base text-[#53677D] leading-relaxed">
            <p>
              Product specifications, technical descriptions, and sample case references published on this platform are provided for engineering evaluation and B2B Request for Quotation (RFQ) preparation. Final commercial pricing, lead times, and certified OEM datasheets are confirmed exclusively through official VALNUSA quotation documents.
            </p>
            <p>
              Capabilities marked as Prototype or Planned (such as roadmap modules within the VISION+ Field Kit) represent ongoing engineering development and are not offered as commercially guaranteed production features until formally released.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | VALNUSA"
        description="The requested VALNUSA page could not be located."
        noIndex
      />
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-[700px] mx-auto px-4 text-center space-y-5">
          <div className="text-5xl font-extrabold font-mono text-[#20A9E8] tabular-nums">404</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#092D5E]">
            Requested Page Not Found
          </h1>
          <p className="text-base text-[#53677D]">
            The URL you requested may have moved or does not exist in our industrial solutions directory.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              to="/products"
              className="px-5 py-2.5 text-sm font-semibold text-[#092D5E] border border-slate-300 hover:border-[#20A9E8] rounded-lg transition-colors"
            >
              Browse Product Catalog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
