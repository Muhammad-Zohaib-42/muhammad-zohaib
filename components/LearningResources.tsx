
import Image from "next/image";

const channels = [
  {
    name: "Anurag Singh Procodrr",
    image: "/procodrr.jpg",
    url: "https://www.youtube.com/@procodrr",
  },
  {
    name: "Chai aur Code",
    image: "/chaiaurcode.jpg",
    url: "https://www.youtube.com/@chaiaurcode",
  },
  {
    name: "Sheyrians Coding School",
    image: "/sheyrianscodingschool.jpg",
    url: "https://www.youtube.com/@sheyrians",
  }
];

export default function LearningResources() {
  return (
    <section>

      <h2 className="tracking-wider text-4 md:text-[15px] font-bold md:font-semibold">LEARNING RESOURCES</h2>
      <p className="mt-2 text-[15px] text-zinc-500 dark:text-zinc-400">The YouTube channels I follow to learn, explore, and improve my web development skills. :</p>

      <div className="mt-6 grid grid-cols-3 gap-6 md:grid-cols-6">
        {channels.map((channel) => (
          <a
            key={channel.name}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${channel.name} YouTube channel`}
            className="group flex flex-col items-center gap-3"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-transparent transition-all duration-300 group-hover:ring-slate-400 dark:group-hover:ring-slate-500">
              <Image
                src={channel.image}
                alt={`${channel.name} channel`}
                fill
                sizes="80px"
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <div className="flex items-center gap-1.5 text-center">
              <span className="text-sm font-medium text-blue-500 md:text-slate-800 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-500">
                {channel.name}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
