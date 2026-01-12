import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Link
} from '@mui/material';

import SchoolIcon from '@mui/icons-material/School';
import LanguageIcon from '@mui/icons-material/Language';


import styles from '../styles/Projects.module.css';

const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip key={i} label={t} size="small" style={{color:'rgb(66, 201, 255)'}} />
    ))}
  </Box>
);

function Projects() {
  const projects = [
    {
      title: "E-learning Platform",
      description: "A comprehensive online learning platform built for students to access courses, track progress, and interact with instructors.",
      tech: ['React', 'Node.js', 'Firebase', 'HTML', 'CSS', 'JavaScript'],
      link: "https://elearning.anshumandehury.com",
      icon: <SchoolIcon className={styles.icon} />,
      color: styles.blue
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio website showcasing professional skills, projects, and contributions as a Web Development Intern at AediaX Tech Private Limited.",
      tech: ['React', 'MUI', 'HTML', 'CSS', 'JavaScript'],
      link: "https://anshumandehury.com",
      icon: <LanguageIcon className={styles.icon} />,
      color: styles.green
    }
  ];

  const metaDescription = `Projects by Anshuman Dehury including E-learning Platform and Portfolio Website, showcasing web development and full-stack solutions.`;

  return (
    <>
      <Helmet>
        <title>Projects by Anshuman Dehury | Web Development Intern at AediaX Tech Private Limited</title>
        <meta 
          name="description" 
          content={metaDescription}
        />
        <meta 
          name="keywords" 
          content="Anshuman Dehury projects, web development projects, React projects, full-stack development, portfolio, e-learning platform"
        />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://anshumandehury.com/projects" />
        <meta property="og:title" content="Projects by Anshuman Dehury | Web Development Intern at AediaX Tech Private Limited" />
        <meta 
          property="og:description" 
          content="Explore professional projects including E-learning Platform and Portfolio Website developed by Anshuman Dehury."
        />
        <meta property="og:image" content="https://anshumandehury.com/images/projects-og-image.jpg" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://anshumandehury.com/projects" />
        <meta property="twitter:title" content="Projects by Anshuman Dehury | Web Development Intern at AediaX Tech Private Limited" />
        <meta 
          property="twitter:description" 
          content="Check out projects by Anshuman Dehury: E-learning Platform and Portfolio Website, showcasing web development expertise."
        />
        <meta property="twitter:image" content="https://anshumandehury.com/images/projects-twitter-image.jpg" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://anshumandehury.com/projects" />
        
        <meta name="author" content="Anshuman Dehury" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        
        {/* Structured Data for Projects/Portfolio */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Projects Portfolio - Anshuman Dehury",
            "description": "Collection of professional projects by Anshuman Dehury, Web Development Intern at AediaX Tech Private Limited",
            "url": "https://anshumandehury.com/projects",
            "numberOfItems": projects.length,
            "itemListElement": projects.map((project, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "CreativeWork",
                "name": project.title,
                "description": project.description,
                "url": project.link || "https://anshumandehury.com/projects",
                "keywords": project.tech.join(", "),
                "author": {
                  "@type": "Person",
                  "name": "Anshuman Dehury"
                }
              }
            }))
          })}
        </script>
        
        {/* Breadcrumb Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://anshumandehury.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Projects",
                "item": "https://anshumandehury.com/projects"
              }
            ]
          })}
        </script>
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Work & Contributions
        </Typography>

        <Typography className={styles.subtitle}>
          Professional projects by Anshuman Dehury
        </Typography>

        <Box className={styles.cards}>
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className={`${styles.card} ${project.color}`}
              itemScope
              itemType="https://schema.org/CreativeWork"
            >
              <CardContent>
                {project.icon}
                <Typography 
                  className={styles.cardTitle}
                  itemProp="name"
                >
                  {project.title}
                </Typography>
                <Typography 
                  className={styles.text}
                  itemProp="description"
                >
                  {project.description}
                </Typography>
                <Box itemProp="keywords" style={{ display: 'none' }}>
                  {project.tech.join(', ')}
                </Box>
                <TechStack tech={project.tech} />
                {project.link && (
                  <Link 
                    href={project.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    itemProp="url"
                    aria-label={`Visit ${project.title}`}
                  >
                    {project.title.includes('E-learning') ? 'Visit Platform' : 'View Website'}
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Projects;
