import React from "react";

type SocialLinkProps = {
  href: string;
  svg: React.ReactNode;
  title: string;
};

const SocialLink = ({ href, svg, title }: SocialLinkProps) => {
  return (
    <a
      href={href}
      target="_blank"
      className="flex items-center bg-zinc-200 dark:text-zinc-900 px-3 py-1 gap-1.5 rounded-full transition hover:bg-zinc-300 focus:bg-zinc-300 focus:outline-none"
    >
      {svg}
      <span className="text-sm">{title}</span>
    </a>
  );
};

export default SocialLink;
