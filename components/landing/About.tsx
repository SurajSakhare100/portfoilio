import { about, mySkills } from '@/config/About';
import { parseBoldText } from '@/lib/hero';
import Image from 'next/image';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

export default function About() {
  return (
    <Container className="mt-16 sm:mt-20">
      <SectionHeading subHeading="About" heading="Me" />
      <div className="mt-6 flex items-start gap-4">
        <Image
          src="/assets/profile.png"
          alt="Profile portrait"
          width={100}
          height={100}
          className="size-20 shrink-0 rounded-full border border-border object-cover"
        />
        <div className="mt-4">
          <h3 className="text-base font-semibold tracking-tight">{about.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {parseBoldText(about.description).map((part) =>
              part.bold ? (
                <b key={part.key} className="text-primary font-semibold">
                  {part.text}
                </b>
              ) : (
                <span key={part.key}>{part.text}</span>
              ),
            )}
          </p>
          <p className="mt-5 text-sm font-medium">Skills</p>
          <div className="flex flex-wrap gap-2">
            {mySkills.map((skill) => (
              <Tooltip key={skill.key}>
                <TooltipTrigger asChild>
                  <div className="mt-4 size-6 hover:cursor-pointer">{skill}</div>
                </TooltipTrigger>
                <TooltipContent>{skill.key}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
