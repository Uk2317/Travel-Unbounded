import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Plan Your Trip",
  description:
    "Submit your travel enquiry and our experts will craft the perfect itinerary for you. Custom trips across India and beyond.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-emerald-900 to-teal-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Plan Your Trip
          </h1>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto">
            Fill in your travel details and our experts will get back to you
            within 24 hours with a customised itinerary.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            Prefer to Talk?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 active:bg-gray-150 active:scale-[0.98] transition-all duration-200 [-webkit-tap-highlight-color:transparent]">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mx-auto mb-3">
                <PhoneIcon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Call Us</h3>
              <p className="text-gray-600 text-sm">+91 80 1234 5678</p>
              <p className="text-gray-500 text-xs mt-1">Mon–Sat, 9am–7pm IST</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 active:scale-[0.98] transition-all duration-200 [-webkit-tap-highlight-color:transparent]">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mx-auto mb-3">
                <MailIcon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Email Us</h3>
              <p className="text-gray-600 text-sm">hello@travelunbounded.com</p>
              <p className="text-gray-500 text-xs mt-1">We reply within 24 hours</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 active:scale-[0.98] transition-all duration-200 [-webkit-tap-highlight-color:transparent]">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mx-auto mb-3">
                <MapPinIcon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Visit Us</h3>
              <p className="text-gray-600 text-sm">Indiranagar, Bengaluru</p>
              <p className="text-gray-500 text-xs mt-1">HQ — walk-ins welcome</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
