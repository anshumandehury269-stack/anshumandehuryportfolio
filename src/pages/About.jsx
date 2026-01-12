import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Anshuman Dehury | Web Developer Intern at AediaX Tech Private Limited</title>

        <meta
          name="description"
          content="Learn about Anshuman Dehury, a web developer intern at AediaX Tech Private Limited, focused on building React applications and growing skills in web development."
        />

        <meta
          name="keywords"
          content="Anshuman Dehury, Web Developer Intern, React Developer, AediaX Tech, Gangadhar Meher University, Frontend Developer, Odisha Developer"
        />

        <meta name="author" content="Anshuman Dehury" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph (Social Sharing) */}
        <meta property="og:title" content="About Anshuman Dehury | AediaX Tech" />
        <meta
          property="og:description"
          content="Web developer intern at AediaX Tech Private Limited, focused on learning modern web technologies and building responsive React applications."
        />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="AediaX Tech Private Limited" />
        <meta property="og:url" content="https://aediax.com/about" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Anshuman Dehury | Web Developer Intern at AediaX Tech" />
        <meta
          name="twitter:description"
          content="Web developer intern learning modern frontend development and building React applications at AediaX Tech."
        />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box id={styles.aboutSection} className={styles.aboutContainer}>
        <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
          About Anshuman Dehury
        </Typography>

        <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
          Web Developer Intern, AediaX Tech Private Limited
        </Typography>

        {/* Biography */}
        <Typography id={styles.bioPara1} className={styles.bio}>
          Anshuman Dehury (born 4 February 2006) is a web developer intern at AediaX Tech Private Limited, 
          based in Angul, Odisha, India. He is passionate about learning modern web development practices, 
          improving his skills through hands-on project work, and gaining real-world experience.
        </Typography>

        <Typography id={styles.bioPara2} className={styles.bio}>
          Currently pursuing a B.Sc. in Information Sciences and Telecommunication (2023–2026) at Gangadhar Meher University, Sambalpur, Odisha, 
          Anshuman focuses on building responsive React applications and exploring frontend technologies. 
          His work emphasizes learning, growth, and practical application of coding skills.
        </Typography>

        {/* Cards */}
        <Box id={styles.cardsWrapper} className={styles.cardContainer}>
          {/* Professional Role */}
          <Card id={styles.professionalRoleCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.professionalRoleTitle} variant="h6" className={styles.cardTitle}>
                Professional Role
              </Typography>

              <Typography id={styles.professionalRoleText} className={styles.cardText}>
                Anshuman Dehury serves as a Web Developer Intern at AediaX Tech Private Limited. 
                He works primarily on React-based web applications, building user-friendly and responsive interfaces, 
                while learning best practices in web development.
              </Typography>

              <Typography id={styles.professionalRoleLinks} className={styles.links}>
                <Link href="https://www.linkedin.com/in/anshuman-dehury-a1459a3a2" target="_blank">LinkedIn</Link> ·{' '}
                <Link href="https://github.com/anshumandehury269-stack" target="_blank">GitHub</Link>
              </Typography>
            </CardContent>
          </Card>

          {/* Academic Background */}
          <Card id={styles.academicCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.academicTitle} variant="h6" className={styles.cardTitle}>
                Academic Background
              </Typography>

              <Typography id={styles.academicText} className={styles.cardText}>
                Anshuman is pursuing a B.Sc. in Information Sciences and Telecommunication at Gangadhar Meher University, Sambalpur (2023–2026). 
                His academic journey combines theoretical knowledge with practical project experience, focusing on frontend development and React technologies.
              </Typography>
            </CardContent>
          </Card>

          {/* Skills & Technologies */}
          <Card id={styles.skillsCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.skillsTitle} variant="h6" className={styles.cardTitle}>
                Skills & Technologies
              </Typography>

              <Typography id={styles.skillsText} className={styles.cardText}>
                Anshuman is currently skilled in React, JavaScript, and Material-UI (MUI). 
                He is continuously learning modern frontend frameworks, best coding practices, and responsive UI design. 
                His focus is on practical experience and personal growth as a web developer.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </>
  );
}

export default About;
