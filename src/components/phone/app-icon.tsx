import { FileText, Layers, Mail, Settings } from "lucide-react";
import Image from "next/image";
import type { AppIcon as Icon } from "@/content/types";
import type { BuiltInId } from "./apps";

const shape = "app-icon relative grid size-15 place-items-center overflow-hidden";

export function ProjectIcon({ icon }: { icon: Icon }) {
  if ("src" in icon) {
    return (
      <span className={shape}>
        <Image src={icon.src} alt="" fill sizes="120px" />
      </span>
    );
  }
  return (
    <span
      className={`${shape} text-[22px] font-bold tracking-tight text-white`}
      style={{ background: icon.background }}
    >
      {icon.letters}
    </span>
  );
}

const builtIn: Record<BuiltInId, { background: string; color: string; Icon: typeof Mail }> = {
  stack: { background: "#10282e", color: "#ffb547", Icon: Layers },
  settings: { background: "#8d979c", color: "#fff", Icon: Settings },
  cv: { background: "#ffb547", color: "#10282e", Icon: FileText },
  mail: { background: "#1b7fb0", color: "#fff", Icon: Mail },
};

export function BuiltInIcon({ id }: { id: BuiltInId }) {
  const { background, color, Icon } = builtIn[id];
  return (
    <span className={shape} style={{ background, color }}>
      <Icon aria-hidden="true" className="size-8" strokeWidth={1.8} />
    </span>
  );
}

export function GlyphIcon({
  background,
  children,
}: {
  background: string;
  children: React.ReactNode;
}) {
  return (
    <span className={`${shape} text-white`} style={{ background }}>
      {children}
    </span>
  );
}
