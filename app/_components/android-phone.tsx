import Image from "next/image";

// An Android phone: thin bezel, punch-hole camera, power and volume keys. Its children fill the screen.
export function PhoneFrame({ children, front = true }: { children: React.ReactNode; front?: boolean }) {
  return (
    <div
      dir="ltr"
      className={`relative rounded-[2.4rem] bg-[#12282f] p-[7px] ${
        front ? "shadow-[0_24px_48px_-12px_rgb(11_31_38/0.4)]" : "shadow-[0_12px_24px_-8px_rgb(11_31_38/0.2)]"
      }`}
    >
      <span className="absolute top-24 -right-[3px] h-10 w-[3px] rounded-r-sm bg-[#12282f]" />
      <span className="absolute top-40 -right-[3px] h-16 w-[3px] rounded-r-sm bg-[#12282f]" />
      <div className="relative aspect-[9/20] overflow-hidden rounded-[2rem] bg-white">
        {children}
        <span className="absolute top-2 left-1/2 size-[11px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

// The phone around one real app screenshot. `front` gives it the deeper shadow of the phone that
// stands in front of the others.
export default function AndroidPhone({ src, alt, sizes, front = true }: { src: string; alt: string; sizes: string; front?: boolean }) {
  return (
    <PhoneFrame front={front}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" draggable={false} />
    </PhoneFrame>
  );
}
