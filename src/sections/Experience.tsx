'use client'

import ShinyBorder from "@/components/shared/ShinyBorder";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import './Experience.css';

type Role = {
    title: string,
    tenure: string,
    description: string,
    current?: boolean
}

type ExperienceItem = {
    organisation: string,
    tenure: string,
    roles: Role[]
}

const experienceList: ExperienceItem[] = [
    {
        organisation: 'Assetplus',
        tenure: '2025 - Present',
        roles: [
            {
                title: 'Software Engineer - I',
                tenure: 'Jul 2026 - Present',
                description: 'Building and shipping features across the Assetplus mutual funds platform, working end to end with React, Node.js, Express, and Flutter.',
                current: true
            },
            {
                title: 'SDE Intern',
                tenure: 'Oct, 2025 - Jun, 2026',
                description: 'Enhanced the Assetplus mutual funds platform by actively developing with a tech stack of React, Node.js, Express, and Flutter.'
            },
        ]
    },
    {
        organisation: 'Firstsource',
        tenure: '2025',
        roles: [
            {
                title: 'Software Intern',
                tenure: 'Jan, 2025 - July, 2025',
                description: 'Migrated legacy systems to Azure cloud. Built Jenkins CI/CD pipelines and automated deployment processes.'
            },
        ]
    },
    {
        organisation: 'Chennai Metco',
        tenure: '2024-2025',
        roles: [
            {
                title: 'Software Intern',
                tenure: '2024-2025',
                description: 'Developed desktop application for automotive welding measurement systems.'
            },
        ]
    },
];

const RoleDescription = ({ isOpened, description, withDivider = false }: { isOpened: boolean, description: string, withDivider?: boolean }) => {
    return (
        <AnimatePresence initial={false}>
            {isOpened && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                >
                    {withDivider && <hr className="opacity-[.4] mt-1 mb-2" />}
                    <div className="text-xs text-primary-dark/60 leading-relaxed font-wotfard pt-1">
                        {description}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

const ExperienceCard = ({ organisation, tenure, roles }: ExperienceItem) => {
    const hasTimeline = roles.length > 1;
    const [isOpened, setIsOpened] = useState(roles.some(role => role.current));

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                duration: 0.3
            }}
            onClick={() => setIsOpened(prev => !prev)}
            className="select-none relative transition-shadow duration-300 cursor-pointer outline outline-primary-light/2 bg-gradient-to-b from-[var(--border-from-color)] to-[var(--border-to-color)] bg-clip-content-box shadow-[var(--shadow-inset--hover)] hover:shadow-[var(--shadow-inset)] rounded-md p-2"
        >
            {
                isOpened && (
                    <ShinyBorder />
                )
            }
            <div className="flex flex-row justify-between items-center">
                <p className="font-ui text-sm tracking-wide bg-gradient-to-t from-primary-light/80 to-primary-dark/80 bg-clip-text text-transparent">
                    {organisation}
                </p>
                <span className="outline outline-primary-dark/20 relative pl-2 pr-2 pt-0 pb-0 rounded-full text-[.5rem] bg-primary-dark/10">
                    {isOpened && <ShinyBorder />}
                    {tenure}
                </span>
            </div>

            {
                hasTimeline ? (
                    <ol className="role-timeline">
                        {roles.map((role) => (
                            <li key={role.title} className={`role-item ${role.current ? 'role-item-current' : ''}`}>
                                <div className="flex flex-row justify-between items-baseline gap-2">
                                    <p>{role.title}</p>
                                    <span className="role-tenure font-ui">{role.tenure}</span>
                                </div>
                                <RoleDescription isOpened={isOpened} description={role.description} />
                            </li>
                        ))}
                    </ol>
                ) : (
                    <>
                        <p>{roles[0].title}</p>
                        <RoleDescription isOpened={isOpened} description={roles[0].description} withDivider />
                    </>
                )
            }
        </motion.div>
    );
}

export default function Experience() {
    return (
        <div
            className="relative h-[400px] max-[700px]:h-auto overflow-x-hidden overflow-y-auto thin-scrollbar"
        >
            <div className="relative z-10 flex flex-col gap-3 p-2">
                {experienceList.map((experience) => (
                    <ExperienceCard
                        key={experience.organisation}
                        organisation={experience.organisation}
                        tenure={experience.tenure}
                        roles={experience.roles}
                    />
                ))}
            </div>
        </div>
    );
}
