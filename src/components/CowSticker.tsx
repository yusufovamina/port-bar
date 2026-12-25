import Image from "next/image";

type CowStickerProps = {
  alt: string;
  className?: string;
  rotate?: number;
  priority?: boolean;
};

export function CowSticker({
  alt,
  className = "",
  rotate = -3,
  priority = false,
}: CowStickerProps) {
  return (
    <div
      className={`sticker ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <Image
        src="/cow.png"
        alt={alt}
        width={800}
        height={800}
        priority={priority}
      />
    </div>
  );
}
