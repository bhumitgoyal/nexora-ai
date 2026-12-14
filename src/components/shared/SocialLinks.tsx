"use client";

import { Linkedin, Github, Instagram } from "@/components/shared/brand-icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/content/site";

const socials = [
  { label: "LinkedIn", href: site.socials.linkedin, icon: Linkedin },
  { label: "GitHub", href: site.socials.github, icon: Github },
  { label: "Instagram", href: site.socials.instagram, icon: Instagram },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {socials.map((s) => {
        const Icon = s.icon;
        return (
          <li key={s.label}>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2.5 text-callout underline-offset-4 hover:underline text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
                >
                  <Icon className="size-4" />
                  <span>{s.label}</span>
                </a>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                className="sheet rounded-none border border-[var(--color-border)] bg-[var(--color-bg-elev)] px-3 py-1.5 text-xs font-medium text-[var(--color-fg)] shadow-[2px_2px_0_var(--color-brand)]"
              >
                Visit {s.label}
              </TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
