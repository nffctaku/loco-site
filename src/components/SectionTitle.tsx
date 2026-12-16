import React from 'react';

interface Props {
  en: string;
  title: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

const SectionTitle = ({ en, title, align = 'left', dark = false }: Props) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      <p className={`font-bold tracking-[0.2em] text-sm mb-3 uppercase ${dark ? 'text-vermilion-bright' : 'text-vermilion-dark'}`}>{en}</p>
      <h2 className={`text-3xl md:text-5xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      <div className={`mt-6 h-px ${align === 'center' ? 'mx-auto' : ''} w-24 ${dark ? 'bg-white/30' : 'bg-navy/20'}`} />
    </div>
  );
};

export default SectionTitle;
