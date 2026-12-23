import Image, { StaticImageData } from "next/image";

type achievementCardProps = {
  image: StaticImageData,
  title: string,
  description: string
}

const AchievementCard = ({
  image,
  title,
  description
}: achievementCardProps) => {
  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 transition-colors duration-300 dark:border-slate-800">

      {/* Image */}
      <div className="overflow-hidden aspect-video relative">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 scale-105"
        />
      </div>

      {/* Content */}
      <div className="space-y-2 p-5">

        <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50 truncate">
          {title}
        </h3>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>

      </div>
    </article>
  );
};

export default AchievementCard;
