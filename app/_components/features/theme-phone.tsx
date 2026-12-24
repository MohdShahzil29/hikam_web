"use client";

import Image from "next/image";
import { useState } from "react";
import { mdiWeatherNight, mdiWhiteBalanceSunny } from "@mdi/js";
import type { Dict } from "../../_i18n/dict";
import { PhoneFrame } from "../android-phone";
import Icon from "../icon";
import { Segments } from "./controls";

// The same screen in both themes. The dark one lies on top in a window that slides away, while its
// picture slides the other way and so stands still.
export default function ThemePhone({ t, alt }: { t: Dict["features"]["live"]["theme"]; alt: string }) {
  const [dark, setDark] = useState(true);
  const choice = (icon: string, name: string) => (
    <span className="flex items-center justify-center gap-1.5">
      <Icon path={icon} className="size-4.5" />
      {name}
    </span>
  );
  return (
    <div className="flex h-full flex-col items-center gap-4">
      <Segments
        label={t.label}
        options={[
          { value: 0, label: choice(mdiWhiteBalanceSunny, t.light) },
          { value: 1, label: choice(mdiWeatherNight, t.dark) },
        ]}
        value={dark ? 1 : 0}
        onChange={(v) => setDark(v === 1)}
        className="w-56"
      />
      <div className="ft-theme" data-dark={dark ? "" : undefined}>
        <PhoneFrame>
          <Image src="/screens/16-home-light.webp" alt={alt} fill sizes="240px" className="object-cover object-top" draggable={false} />
          <div className="ft-theme-window">
            <div className="ft-theme-pane">
              <div className="ft-theme-shot">
                <Image src="/screens/17-home-dark.webp" alt="" fill sizes="240px" className="object-cover object-top" draggable={false} />
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
