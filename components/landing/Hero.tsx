import { heroConfig, skillComponents, socialLinks } from '@/config/Hero';
import { parseTemplate } from '@/lib/hero';
import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import Container from '../common/Container';
import Skill from '../common/Skill';
import CV from '../svgs/CV';
import Chat from '../svgs/Chat';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

const buttonIcons = {
  CV: CV,
  Chat: Chat,
};

export default function Hero() {
  const { name, title, skills, description, buttons } = heroConfig;

  const renderDescription = () => {
    const parts = parseTemplate(description.template, skills);

    return parts.map((part) => {
      if (part.type === 'skill' && 'skill' in part && part.skill) {
        const SkillComponent =
          skillComponents[part.skill.component as keyof typeof skillComponents];
        return (
          <Skill key={part.key} name={part.skill.name} href={part.skill.href}>
            <SkillComponent />
          </Skill>
        );
      } else if (part.type === 'bold' && 'text' in part) {
        return (
          <b key={part.key} className="text-primary font-semibold">
            {part.text}
          </b>
        );
      } else if (part.type === 'text' && 'text' in part) {
        return (
          <span key={part.key}>
            {part.text}
          </span>
        );
      }
      return null;
    });
  };

  return (
    <Container className="mx-auto max-w-2xl px-0">
      <div className="relative aspect-[4/1] min-h-16 overflow-hidden rounded-md border border-border/70 bg-muted">
        <Image
          src="/assets/portfolio-cover.png"
          alt=""
          fill
          priority
          sizes="(max-width: 672px) 100vw, 672px"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 -mt-6 flex items-end">
        <Image
          src="/assets/profile.png"
          alt={`${name} profile portrait`}
          width={64}
          height={64}
          priority
          className="size-14 shrink-0 rounded-full border-2 border-background object-cover ring-1 ring-border/70"
        />
      </div>

      <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
        Hi, I&apos;m {name}
      </h1>
      <p className="mt-0.5 text-sm text-muted-foreground">{title}</p>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {renderDescription()}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {buttons.map((button, index) => {
          const IconComponent =
            buttonIcons[button.icon as keyof typeof buttonIcons];
          return (
            <Link
              key={index}
              href={button.href}
              className={cn(
                'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors',
                button.variant === 'default'
                  ? 'bg-primary text-primary-foreground hover:opacity-90'
                  : 'border border-border bg-background text-foreground hover:bg-muted',
              )}
            >
              {IconComponent && <IconComponent />}
              {button.text}
            </Link>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-2">
        {socialLinks.map((link) => (
          <Tooltip key={link.name} delayDuration={0}>
            <TooltipTrigger asChild>
              <Link
                href={link.href}
                aria-label={link.name}
                className="flex size-7 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="size-4">{link.icon}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p>{link.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </Container>
  );
}
