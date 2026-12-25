import cameraOperator from '@/assets/collage/camera-operator.webp';
import crew from '@/assets/collage/crew.webp';
import telephoto from '@/assets/collage/telephoto.webp';
import certificate from '@/assets/collage/certificate.webp';
import gimbalStage from '@/assets/collage/gimbal-stage.webp';
import gimbalOutdoor from '@/assets/collage/gimbal-outdoor.webp';

interface CollagePhoto {
  src: string;
  alt: string;
  /** Tailwind aspect ratio of the frame */
  frame: string;
  /** Tailwind object-position: the part to keep in view */
  focus: string;
}

const columns: CollagePhoto[][] = [
  [
    { src: cameraOperator, alt: 'QF Media camera operator filming outdoors', frame: 'aspect-[4/5]', focus: 'object-[62%_50%]' },
    { src: crew, alt: 'The QF Media crew with their cameras at an event', frame: 'aspect-[4/3]', focus: 'object-[60%_50%]' },
    { src: telephoto, alt: 'QF Media photographer with a telephoto lens', frame: 'aspect-[4/5]', focus: 'object-[45%_50%]' },
  ],
  [
    { src: certificate, alt: 'QF Media team member receiving a certificate', frame: 'aspect-[4/3]', focus: 'object-[60%_50%]' },
    { src: gimbalStage, alt: 'QF Media videographer with a gimbal by the stage', frame: 'aspect-[4/5]', focus: 'object-[50%_50%]' },
    { src: gimbalOutdoor, alt: 'QF Media videographer filming with a gimbal outdoors', frame: 'aspect-[4/5]', focus: 'object-[58%_50%]' },
  ],
];

/** Two photo columns gliding downwards in an endless loop. Fills its parent; hover pauses it and spotlights one photo. */
export default function PhotoCollage() {
  return (
    <div className="qf-collage group grid h-full grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
      {columns.map((photos, column) => (
        <div
          key={column}
          className={`qf-collage-column h-max ${
            column === 1 ? 'qf-collage-column-slow' : ''
          }`}
        >
          {/* Three identical sets: the loop moves by exactly one, so the seam never shows */}
          {[0, 1, 2].map((set) => (
            <div key={set} aria-hidden={set > 0}>
              {photos.map((photo, index) => (
                // Outer div: one-by-one entrance. Frame: hover spotlight. Image: slow zoom.
                <div
                  key={photo.src}
                  className="qf-collage-photo pb-4"
                  style={{ animationDelay: `${0.4 + index * 0.22 + column * 0.11}s` }}
                >
                  <div
                    className={`overflow-hidden rounded-3xl border-2 border-transparent transition duration-500 hover:border-lime hover:!brightness-110 group-hover:brightness-50 ${photo.frame}`}
                  >
                    <img
                      src={photo.src}
                      alt={set > 0 ? '' : photo.alt}
                      decoding="async"
                      draggable={false}
                      className={`h-full w-full qf-collage-zoom object-cover ${photo.focus}`}
                      style={{ animationDelay: `${(index + column) * -4}s` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}