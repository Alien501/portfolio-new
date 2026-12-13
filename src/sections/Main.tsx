'use client'

import HeroSection from '@/sections/HeroSection';
import Card from '@/components/card/Card';
import Techstack from '@/sections/TechStack';
import Experience from '@/sections/Experience';
import Contact from '@/sections/Contact';
import Hooman from '@/sections/Hooman';
import Resume from '@/sections/Resume';
import Social from '@/sections/Social';
import ProjectsSection from '@/sections/Projects';
import About from '@/sections/About';
import { PersonIcon } from '@/components/shared/icons/person';
import { StackIcon } from '@/components/shared/icons/stack';
import { StarIcon } from '@/components/shared/icons/star';
import { FireIcon } from '@/components/shared/icons/fire';
import { RocketIcon } from '@/components/shared/icons/rocket';
import { PenIcon } from '@/components/shared/icons/pen';
import { CakeIcon } from '@/components/shared/icons/cake';
import { PersonSpeakIcon } from '@/components/shared/icons/person-speak';
import { BellIcon, CandleIcon, DiyaIcon, FireworkIcon, GiftIcon, GlassIcon, MugIcon, PotIcon, SnowflakeIcon, SnowmanIcon, SunIcon, TreeIcon } from '@/components/shared/icons/seasonal';
import { Season } from '@/lib/season';
import { useSeason } from '@/lib/useSeason';

type SeasonalIcons = Partial<Record<keyof Season, React.JSX.Element>>;

// When seasons overlap, the more specific occasion wins
const SEASON_PRIORITY: (keyof Season)[] = ['birthday', 'diwali', 'pongal', 'newYear', 'christmas', 'winter'];

const pickIcon = (season: Season, usual: React.JSX.Element, seasonal: SeasonalIcons) => {
    const current = SEASON_PRIORITY.find(name => season[name] && seasonal[name]);
    return current ? seasonal[current] as React.JSX.Element : usual;
}

export default function Main() {
  const season = useSeason();

  return (
    <>
      <div className="hero-section border-dashed border border-1 border-primary-light/20">
        <HeroSection />
      </div>
      <div className="techstack-section h-full">
        <Card title="Tech Stack" child={<Techstack />} icon={pickIcon(season, <StackIcon />, { winter: <SnowflakeIcon />, pongal: <SunIcon /> })} />
      </div>
      <div className="experience-section border-dashed border-l-1 border-l-primary-light/10">
        <Card title="Experience" child={<Experience />} icon={pickIcon(season, <StarIcon />, { christmas: <TreeIcon /> })} />
      </div>
      <div className="project-section">
        <Card
          title="Projects"
          child={<ProjectsSection />}
          icon={pickIcon(season, <RocketIcon />, { christmas: <GiftIcon />, newYear: <FireworkIcon />, diwali: <FireworkIcon />, birthday: <GiftIcon /> })}
        />
      </div>
      <div className="mid-split">
        <div className="resume-section">
          <Card title="Resume" child={<Resume />} icon={pickIcon(season, <FireIcon />, { christmas: <CandleIcon />, diwali: <DiyaIcon /> })} />
        </div>
        <div className="social-section">
          <Card title="Socials" child={<Social />} icon={pickIcon(season, <PersonSpeakIcon />, { christmas: <BellIcon /> })} />
        </div>
      </div>
      <div className="contact-section">
        <Card title="Contact Me" child={<Contact />} icon={<PenIcon />} />
      </div>
      <div className="about-section">
        <Card title="About" child={<About />} icon={pickIcon(season, <PersonIcon />, { winter: <SnowmanIcon /> })} />
      </div>
      <div className="education-section border-dashed border-l-1 border-l-primary-light/10">
        <Card title="Hooman" child={<Hooman />} icon={pickIcon(season, <CakeIcon />, { winter: <MugIcon />, newYear: <GlassIcon />, pongal: <PotIcon /> })} fill />
      </div>
    </>
  );
}
