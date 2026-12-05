import BookingForm from "@/components/BookingForm";

const INSTAGRAM_URL =
  "https://www.instagram.com/pavan_sharma0002?cnvx=Y2p6NTVpa2cxaGN0";

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-10 space-y-8">
      <div className="bg-white border border-amber-300 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3 text-center">
        <p className="text-xs font-bold text-amber-700">
          || विप्र वाणी वैदिक गुरुकुल उज्जैन • संपर्क ||
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1f1410]">
          पंडित पवन शर्मा
        </h1>
        <p className="text-sm text-stone-700 font-semibold">
          सर्व बगलामुखी पूजा एवं विक्रांत सरकार उज्जैन तंत्र पूजा
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs sm:text-sm">
          <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3.5">
            <p className="text-stone-500 text-xs">मोबाइल / WhatsApp</p>
            <p className="font-extrabold text-[#6b0f1a] mt-0.5">9302359022</p>
          </div>
          <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3.5">
            <p className="text-stone-500 text-xs">ईमेल</p>
            <p className="font-extrabold text-[#6b0f1a] mt-0.5 break-all">
              sharmapavan8451@gmail.com
            </p>
          </div>
          <div className="bg-[#fbf7f0] border border-amber-200 rounded-xl p-3.5">
            <p className="text-stone-500 text-xs">Instagram</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-[#6b0f1a] mt-0.5 inline-block underline"
            >
              @pavan_sharma0002
            </a>
          </div>
        </div>
      </div>

      <BookingForm />
    </div>
  );
}