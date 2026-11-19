"use client";

import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/config";

export default function WhatsAppButton({
  onClose,
}: {
  onClose?: () => void;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-1 right-1 p-1 text-white/80 hover:text-white"
          aria-label="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
      <Link
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1eb555] transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
        aria-label="Chat with us on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="#ffffff"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.027 1.292A12.03 12.03 0 002.588 10.615c0 3.268 1.439 6.225 3.868 8.231 2.045 1.787 5.082 3.294 8.678 3.335.595.018 1.134-.09 1.678-.317 4.274-1.299 7.46-5.528 7.46-10.404C22.418 4.707 18.816 1.152 12.027 1.292m-.059 1.87c2.61-.004 5.087 1.055 6.919 2.807 2.128 2.003 2.42 5.325 1.418 7.952-.187.38-.531 1.35-1.425 1.42-2.196 1.126-5.175 1.485-7.431.931-2.144-.508-3.969-1.958-4.803-3.996-.83-1.956-.36-3.842.487-5.482l.064-.096c.35-.59.786-.906 1.33-1.074 1.22-.482 2.538-.345 3.432-.017.544.189 1.055.662 1.491 1.181.808.955 1.268 2.087 1.118 3.254l-.001.074c0 .82-.298 1.607-.849 2.273-.69.945-1.58 1.527-2.502 1.815-.92.323-1.886.346-2.784.18-1.758-.51-2.956-1.809-3.604-3.42-.64-1.64-.07-3.359.524-4.889q.149-.376.195-.76l.004-.017c.092-.381.16-.762.19-1.145-.013-.904-.463-1.668-1.129-2.167-.66-.59-1.472-.916-2.312-.941-1.691-.15-3.338 1.166-4.18 2.891-2.842-.275-3.508-.938-3.977-1.47-.293-.33-.618-.582-.886-.71-.854-.394-1.826-.584-2.8-.498-.984-.109-1.98-.15-2.946-.188-1.37-.073-2.722-.068-4.065.157-2.512 1.424-4.27 3.992-4.902 6.55-.311 1.253-.348 2.543-.164 3.829.133.93.533 1.82 1.042 2.627 1.505 1.695 2.687 3.69 4.36 4.577 1.083.547 2.236.808 3.372.808 1.56-.001 3.042-.627 4.138-1.733 1.557-1.557 2.421-3.68 2.421-5.896.002-2.148-.87-4.27-2.422-5.83z" fill="currentColor"/>
        </svg>
      </Link>
    </div>
  );
}
