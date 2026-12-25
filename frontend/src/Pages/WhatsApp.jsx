
import { FaWhatsapp } from "react-icons/fa";
import { X } from "lucide-react";
import { useState } from "react";

export default function WhatsApp() {
  const [showMessage, setShowMessage] = useState(false);

  const phoneNumber = "2348162591575";

  const message = encodeURIComponent(
    "Hello Emmanuel! I visited your website and would like to know more about your services."
  );

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">

      {/* MESSAGE BOX */}
      {showMessage && (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-72 overflow-hidden">

          <div className="bg-[#0A3D6F] text-white px-4 py-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold">ETechCore Solution</h3>
              <p className="text-xs text-gray-200 mt-1">
                Chat with us on WhatsApp
              </p>
            </div>

            <button
              onClick={() => setShowMessage(false)}
              aria-label="Close WhatsApp message"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-4">
            <p className="text-sm text-gray-600 leading-6">
              Hello! Welcome to ETechCore Solution.
              How can we help you today?
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold hover:bg-[#1ebe5d] transition"
            >
              <FaWhatsapp size={22} />
              Start Chat
            </a>
          </div>
        </div>
      )}

      {/* OFFICIAL WHATSAPP BUTTON */}
      <button
        onClick={() => setShowMessage(!showMessage)}
        aria-label="Open WhatsApp chat"
        className="w-16 h-16 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-110 transition duration-300"
      >
        {showMessage ? (
          <X size={29} />
        ) : (
          <FaWhatsapp size={36} />
        )}
      </button>

    </div>
  );
}
