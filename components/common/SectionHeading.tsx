import React from 'react';

interface SectionHeadingProps {
  subHeading: string;
  heading: string;
}

export default function SectionHeading({
  subHeading,
  heading,
}: SectionHeadingProps) {
  return (
    <div className="mb-1">
      <p className="text-secondary mb-1 text-xs font-semibold uppercase tracking-[0.18em]">{subHeading}</p>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{heading}</h2>
    </div>
  );
}
