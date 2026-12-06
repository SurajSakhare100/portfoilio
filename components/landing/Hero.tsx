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
    <Container className="mx-auto max-w-3xl px-0">
      <div className="flex items-center gap-4">
        <Image
          src="/assets/profile.png"
          alt={`${name} profile portrait`}
          width={88}
          height={88}
          priority
          className="size-20 shrink-0 rounded-full border border-border object-cover sm:size-22"
        />
        <div className="min-w-0">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Hi, I&apos;m {name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">{title}</p>
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {renderDescription()}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {buttons.map((button, index) => {
          const IconComponent =
            buttonIcons[button.icon as keyof typeof buttonIcons];
          return (
            <Link
              key={index}
              href={button.href}
              className={cn(
                'inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors',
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

      <div className="mt-5 flex items-center gap-3">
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
