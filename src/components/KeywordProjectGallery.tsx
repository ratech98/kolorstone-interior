import Image, { type StaticImageData } from "next/image";

export interface GalleryImage {
  src: string | StaticImageData;
  alt: string;
  portrait?: boolean;
}

const imgClass =
  "object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105";

export default function ProjectGallery({
  images,
}: {
  images: [GalleryImage, GalleryImage, GalleryImage];
}) {
  const portraitIndex = images.findIndex((img) => img.portrait);
  const usePortraitLead = portraitIndex !== -1;

  const ordered = (
    usePortraitLead
      ? [images[portraitIndex], ...images.filter((_, i) => i !== portraitIndex)]
      : images
  ) as [GalleryImage, GalleryImage, GalleryImage];

  const [first, second, third] = ordered;

  return (
    <div className="w-full relative">
      {usePortraitLead ? (
        /* 1 Portrait Left + 2 Landscape Right */
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
          <div className="group relative sm:col-span-7 aspect-[3/4] sm:aspect-auto sm:min-h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#EFECE6]">
            <Image
              src={first.src}
              alt={first.alt}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 35vw"
              className={`${imgClass} object-top`}
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          <div className="sm:col-span-5 flex flex-col gap-3.5 sm:gap-4">
            {[second, third].map((img, i) => (
              <div
                key={i}
                className="group relative flex-1 min-h-[190px] sm:min-h-[200px] rounded-2xl overflow-hidden shadow-lg bg-[#EFECE6]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className={imgClass}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Landscape-First Layout (84% pool): 1 Wide Hero + 2 Equal Cards Below */
        <div className="flex flex-col gap-3.5 sm:gap-4">
          <div className="group relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#EFECE6]">
            <Image
              src={first.src}
              alt={first.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={imgClass}
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {[second, third].map((img, i) => (
              <div
                key={i}
                className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-[#EFECE6]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className={imgClass}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute -bottom-6 -left-6 w-32 h-32 bg-[#3F6A80] rounded-full blur-[60px] opacity-25" />
    </div>
  );
}
