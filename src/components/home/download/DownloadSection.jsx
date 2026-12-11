import QRDownloadCard from "@/components/home/download/QRDownloadCard";
import AndroidDownloadButton from "@/components/home/download/AndroidDownloadButton";
import IOSDownloadButton from "@/components/home/download/IOSDownloadButton";
import TrustIndicators from "@/components/home/download/TrustIndicators";
import { cn } from "@/lib/utils";

export default function DownloadSection({ className }) {
  return (
    <div
      id="download"
      className={cn(
        "flex w-full max-w-md flex-col items-center gap-4 lg:items-start",
        className
      )}
    >
      <div
        data-download-qr
        className="flex w-full justify-center lg:justify-start will-change-[opacity,transform]"
      >
        <QRDownloadCard />
      </div>

      <div
        data-download-buttons
        className="flex w-full flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start will-change-[opacity,transform]"
      >
        <AndroidDownloadButton className="w-full justify-center sm:w-auto sm:justify-start" />
        <IOSDownloadButton className="w-full justify-center sm:w-auto sm:justify-start" />
      </div>

      <div data-download-trust className="mt-1 w-full will-change-[opacity,transform]">
        <TrustIndicators />
      </div>
    </div>
  );
}
