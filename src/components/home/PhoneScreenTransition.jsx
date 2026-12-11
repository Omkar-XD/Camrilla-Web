import Image from "next/image";
import splashPhoneImg from "@/assets/images/splashscreen.png";
import assignmentPhoneImg from "@/assets/images/assignment.png";

/**
 * Registry of Camrilla app screens rendered inside PhoneMockup.
 * Add future screens (e.g. leads, payments, reminders) here with their
 * crop alignment so they fit the phone's 9:16 screen aperture without distortion.
 */
export const PHONE_SCREENS = [
  {
    id: "splash",
    label: "Camrilla Splash Screen",
    src: splashPhoneImg,
    alt: "Camrilla mobile app splash screen with brand gradient and logo",
    initialOpacity: 1,
    cropStyle: {
      width: "152.02%",
      height: "152%",
      left: "-26.01%",
      top: "-25.82%",
    },
  },
  {
    id: "assignments",
    label: "My Assignments",
    src: assignmentPhoneImg,
    alt: "Camrilla My Assignments screen showing calendar, total assignments, and payment summary",
    initialOpacity: 0,
    cropStyle: {
      width: "125.58%",
      height: "130.43%",
      left: "-11.24%",
      top: "-13.91%",
    },
  },
];

export default function PhoneScreenTransition({
  screens = PHONE_SCREENS,
  initialScreenId,
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {screens.map((screen, index) => {
        const opacity = initialScreenId
          ? screen.id === initialScreenId
            ? 1
            : 0
          : screen.initialOpacity ?? (index === 0 ? 1 : 0);

        return (
          <div
            key={screen.id}
            data-screen={screen.id}
            style={{ opacity }}
            className="absolute inset-0 h-full w-full overflow-hidden will-change-[opacity,transform]"
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 320px"
              priority={index === 0 || screen.id === initialScreenId}
              className="absolute max-w-none max-h-none select-none"
              style={screen.cropStyle}
            />
          </div>
        );
      })}
    </div>
  );
}
