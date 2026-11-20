import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { MapPin, Mail, Phone, MessageSquare, Clock } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { InquiryForm } from '../components/InquiryForm';

export function ContactPage() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const { settings, openRfqModal } = usePlatform();

  const productParam = searchParams.get('product') || '';

  let defaultType: 'general' | 'consultation' | 'technical' | 'partnership' = 'general';
  let pageHeading = 'Contact VALNUSA';
  let pageSub =
    'Connect with our reliability engineers, maintenance specialists, and technical sales desk.';

  if (pathname === '/contact/consultation') {
    defaultType = 'consultation';
    pageHeading = 'Request Engineering Consultation';
    pageSub =
      'Schedule a technical discussion on plant maintenance strategy, condition monitoring, or Industrial IoT integration.';
  } else if (pathname === '/contact/rfq') {
    defaultType = 'technical';
    pageHeading = 'Request for Quotation (RFQ)';
    pageSub =
      'Submit B2B procurement requirements for industrial pumps, instrumentation, vibration sensors, automation drives, or spare parts.';
  } else if (pathname === '/contact/technical-inquiry') {
    defaultType = 'technical';
    pageHeading = 'Technical Engineering Inquiry';
    pageSub =
      'Ask our engineering specialists about equipment sizing, sensor compatibility, or mechanical troubleshooting.';
  } else if (pathname === '/contact/partnership') {
    defaultType = 'partnership';
    pageHeading = 'Business & OEM Partnership';
    pageSub =
      'Explore authorized manufacturer distribution, EPC collaboration, or industrial technology partnerships with VALNUSA.';
  }

  return (
    <>
      <SeoHead
        title={`${pageHeading} | VALNUSA Indonesia`}
        description={pageSub}
        canonicalPath={pathname}
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: pageHeading,
            description: pageSub,
          },
        ]}
      />

      <section className="bg-[#EAF4FB]/50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact Us', to: '/contact' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#20A9E8] mb-2">VALNUSA Business & Engineering Desk</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092D5E] tracking-tight text-balance">
              {pageHeading}
            </h1>
            <p className="mt-4 text-base text-[#53677D] leading-relaxed">{pageSub}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { to: '/contact', label: 'General Contact' },
                { to: '/contact/consultation', label: 'Request Consultation' },
                { to: '/contact/rfq', label: 'Request Quotation' },
                { to: '/contact/technical-inquiry', label: 'Technical Inquiry' },
                { to: '/contact/partnership', label: 'Business Partnership' },
              ].map((tab) => (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    pathname === tab.to
                      ? 'bg-[#092D5E] text-white border-[#092D5E]'
                      : 'bg-white text-[#53677D] border-slate-200 hover:border-[#20A9E8]'
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white">
            <h2 className="text-xl font-bold text-[#092D5E] mb-6">Submit Inquiry Form</h2>
            <InquiryForm
              key={pathname}
              defaultType={defaultType}
              defaultSubject={productParam ? `Technical Inquiry: ${productParam}` : ''}
            />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-[#EAF4FB]/35 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[#092D5E]">Corporate Contact Details</h2>
                <p className="text-xs text-[#53677D] mt-1">
                  Official address, phone, email, and WhatsApp placeholders can be updated in Website Settings inside the Admin CMS.
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#53677D]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#20A9E8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#092D5E]">Office Location</div>
                    <div>{settings.addressPlaceholder}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#20A9E8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#092D5E]">Corporate Email</div>
                    <div>{settings.emailPlaceholder}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#20A9E8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#092D5E]">Telephone</div>
                    <div>{settings.phonePlaceholder}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-[#20A9E8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#092D5E]">WhatsApp Technical Desk</div>
                    <div>{settings.whatsappPlaceholder}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#20A9E8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#092D5E]">Operating Hours</div>
                    <div>{settings.businessHoursPlaceholder}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-3">
              <h3 className="text-base font-bold text-[#092D5E]">Direct Equipment Quotation (RFQ)</h3>
              <p className="text-sm text-[#53677D]">
                Need an immediate B2B quotation for a specific pump, sensor, transmitter, or IoT gateway?
              </p>
              <button
                type="button"
                onClick={() =>
                  openRfqModal({
                    productName: productParam || 'Custom Industrial Equipment / Instrumentation',
                    productSku: 'CUSTOM-RFQ',
                  })
                }
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#20A9E8] hover:bg-[#092D5E] rounded-lg transition-colors"
              >
                Open Quick RFQ Form
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
