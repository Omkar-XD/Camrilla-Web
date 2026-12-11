import { QRCodeSVG } from "qrcode.react";
import { DOWNLOAD_QR_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function QRDownloadCard({ className }) {
  return (
    <div
      className={cn(
        "w-full max-w-[260px] rounded-2xl border border-[#F0E4E6]/90 bg-white px-5 py-5 text-center shadow-[0_16px_40px_rgba(26,18,21,0.07)]",
        className
      )}
    >
      <h2 className="font-serif text-xl leading-snug font-normal text-[#1A1215] sm:text-[22px]">
        Scan to
        <br />
        Download the App
      </h2>

      <div className="mt-3.5 inline-flex items-center justify-center rounded-xl bg-white p-2">
        <QRCodeSVG
          value={DOWNLOAD_QR_URL}
          size={156}
          level="M"
          bgColor="#FFFFFF"
          fgColor="#1A1215"
          title="Scan to download Camrilla"
        />
      </div>
    </div>
  );
}
