import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';

import WebIcon from '@mui/icons-material/Language';
import MobileIcon from '@mui/icons-material/Smartphone';
import CloudIcon from '@mui/icons-material/Cloud';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SecurityIcon from '@mui/icons-material/Security';
import SchoolIcon from '@mui/icons-material/School';

import styles from '../styles/Services.module.css';

const Tech = ({ items }) => (
  <Box className={styles.tech}>
    {items.map((item, i) => (
      <Chip
        key={i}
        label={item}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
        aria-label={`Technology: ${item}`}
      />
    ))}
  </Box>
);

function Services() {
  const services = [
    {
      title: "Web Application Development",
      description: "Design and development of responsive, SEO-optimized, and high-performance web applications for enterprises and institutions.",
      tech: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Sitemap'],
      icon: <WebIcon className={styles.icon} />,
      color: styles.blue,
      category: "Web Development"
    },
    {
      title: "Mobile App Development",
      description: "Cross-platform mobile applications for Android and iOS with seamless UI, performance, and scalability.",
      tech: ['Expo', 'React Native', 'Android', 'iOS', 'XML'],
      icon: <MobileIcon className={styles.icon} />,
      color: styles.green,
      category: "Mobile Development"
    },
    {
      title: "Backend & Cloud Solutions",
      description: "Secure backend architecture, APIs, authentication systems, and real-time databases for modern applications.",
      tech: ['Node.js', 'Express', 'Firebase', 'REST API'],
      icon: <CloudIcon className={styles.icon} />,
      color: styles.purple,
      category: "Backend Development"
    },
    {
      title: "AI & Intelligent Systems",
      description: "Development of AI-driven systems including analytics, automation, and decision-support platforms.",
      tech: ['Python', 'Machine Learning', 'AI Models'],
      icon: <PsychologyIcon className={styles.icon} />,
      color: styles.orange,
      category: "Artificial Intelligence"
    },
    {
      title: "Security & Verification Systems",
      description: "Identity verification, data protection, and secure access systems designed for sensitive enterprise environments.",
      tech: ['Security', 'Authentication', 'Verification'],
      icon: <SecurityIcon className={styles.icon} />,
      color: styles.red,
      category: "Cybersecurity"
    },
    {
      title: "Training & Mentorship",
      description: "Professional training and mentorship for interns and teams in full-stack development and real-world project workflows.",
      tech: ['Full Stack', 'Git', 'Industry Practices'],
      icon: <SchoolIcon className={styles.icon} />,
      color: styles.dark,
      category: "Education"
    }
  ];

  const metaDescription = `Professional services by Anshuman Dehury including ${services.map(s => s.category).join(', ')}.`;

  const allKeywords = Array.from(new Set(services.flatMap(s => s.tech))).join(', ');

  return (
    <>
      <Helmet>
        <title>Services | Anshuman Dehury - Web Developer Intern</title>

        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content={`Anshuman Dehury services, ${allKeywords}, web development, mobile app development`}
        />

        <meta name="author" content="Anshuman Dehury" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Anshuman Dehury",
            "jobTitle": "Web Developer Intern",
            "email": "anshumandehury269@gmail.com",
            "knowsLanguage": ["English", "Hindi"]
          })}
        </script>
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Services
        </Typography>

        <Typography className={styles.subtitle}>
          Building scalable and intelligent digital solutions
        </Typography>

        <Box className={styles.cards}>
          {services.map((service, index) => (
            <Card
              key={index}
              className={`${styles.card} ${service.color}`}
              itemScope
              itemType="https://schema.org/Service"
            >
              <CardContent>
                <div aria-hidden="true">{service.icon}</div>

                <Typography className={styles.cardTitle} itemProp="name">
                  {service.title}
                </Typography>

                <Typography className={styles.text} itemProp="description">
                  {service.description}
                </Typography>

                <Tech items={service.tech} />
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Services;
