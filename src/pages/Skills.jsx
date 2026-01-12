import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import WebIcon from '@mui/icons-material/Web';
import BuildIcon from '@mui/icons-material/Build';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';

import styles from '../styles/Skills.module.css';

const technicalSkills = [
  { name: 'HTML', level: 85, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'CSS', level: 80, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React', level: 75, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },

  { name: 'C', level: 70, icon: <CodeIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'C++', level: 72, icon: <CodeIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'Java', level: 70, icon: <CodeIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'Python', level: 75, icon: <CodeIcon className={styles.skillIcon} />, category: 'Programming' },
];

const professionalSkills = [
  { name: 'Problem Solving', level: 80, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Teamwork', level: 78, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Communication', level: 75, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Adaptability', level: 85, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Time Management', level: 78, icon: <BuildIcon className={styles.skillIcon} /> },
];

const toolsAndPlatforms = [
  { name: 'VS Code', icon: <CodeIcon className={styles.toolIcon} /> },
  { name: 'Git & GitHub', icon: <CodeIcon className={styles.toolIcon} /> },
];

function Skills() {
  const avgTechnicalLevel = Math.round(
    technicalSkills.reduce((sum, skill) => sum + skill.level, 0) / technicalSkills.length
  );

  const metaDescription = `Anshuman Dehury is a Web Developer Intern skilled in HTML, CSS, React, C, C++, Java, and Python.`;

  return (
    <>
      <Helmet>
        <title>Skills | Anshuman Dehury - Web Developer Intern</title>

        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content="Anshuman Dehury skills, web developer intern, HTML CSS React, C C++ Java Python"
        />

        <meta name="author" content="Anshuman Dehury" />
        <meta name="robots" content="index, follow" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Anshuman Dehury",
            "description": "Web Developer Intern",
            "knowsAbout": technicalSkills.map(skill => skill.name),
            "knowsLanguage": [
              { "@type": "Language", "name": "English" },
              { "@type": "Language", "name": "Hindi" }
            ]
          })}
        </script>
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h2" className={styles.title}>
          My Skills
        </Typography>

        <Typography className={styles.subtitle}>
          Technical skills and professional strengths
        </Typography>

        {/* Technical Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <CodeIcon /> Technical Skills
          </Typography>

          <Typography variant="body2" style={{ display: 'none' }}>
            Average proficiency: {avgTechnicalLevel}%
          </Typography>

          <Box className={styles.skillsList}>
            {technicalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  {skill.icon}
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />

                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Professional Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <EmojiObjectsIcon /> Professional Skills
          </Typography>

          <Box className={styles.skillsList}>
            {professionalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  {skill.icon}
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />

                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Tools */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <BuildIcon /> Tools
          </Typography>

          <Box className={styles.tools}>
            {toolsAndPlatforms.map((tool, i) => (
              <Chip
                key={i}
                label={tool.name}
                icon={tool.icon}
                color="primary"
                className={styles.toolChip}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Skills;
