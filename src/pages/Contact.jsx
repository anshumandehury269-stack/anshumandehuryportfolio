import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, TextField, Button, Link } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import styles from '../styles/Contact.module.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:anshumandehury269@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <>
      <Helmet>
        <title>Contact Anshuman Dehury | Web Developer Intern</title>
        <meta 
          name="description" 
          content="Get in touch with Anshuman Dehury, a web developer intern learning modern web development, for collaborations, projects, or learning opportunities." 
        />
        <meta 
          name="keywords" 
          content="Anshuman Dehury, web developer intern, React developer, contact, collaboration, projects, learning" 
        />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.linkedin.com/in/anshuman-dehury-a1459a3a2" />
        <meta property="og:title" content="Contact Anshuman Dehury | Web Developer Intern" />
        <meta 
          property="og:description" 
          content="Connect with Anshuman Dehury for collaborations, projects, or learning opportunities in web development." 
        />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://www.linkedin.com/in/anshuman-dehury-a1459a3a2" />
        <meta property="twitter:title" content="Contact Anshuman Dehury | Web Developer Intern" />
        <meta 
          property="twitter:description" 
          content="Get in touch with Anshuman Dehury, a web developer intern learning modern web development, for collaborations, projects, or learning opportunities." 
        />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://www.linkedin.com/in/anshuman-dehury-a1459a3a2" />
        
        {/* Additional meta tags */}
        <meta name="author" content="Anshuman Dehury" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        
        {/* Structured Data for Contact Page */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              "name": "Contact Anshuman Dehury",
              "description": "Contact page for Anshuman Dehury - Web Developer Intern",
              "url": "https://www.linkedin.com/in/anshuman-dehury-a1459a3a2",
              "author": {
                "@type": "Person",
                "name": "Anshuman Dehury",
                "jobTitle": "Web Developer Intern",
                "email": "anshumandehury269@gmail.com"
              },
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "email": "anshumandehury269@gmail.com",
                  "contactType": "personal",
                  "availableLanguage": "English"
                }
              ]
            }
          `}
        </script>
      </Helmet>

      <Box className={styles.contactContainer}>
        <Typography variant="h2" className={styles.title}>
          Contact
        </Typography>

        <Typography className={styles.subtitle}>
          Let’s discuss ideas, projects, or learning opportunities.
        </Typography>

        {/* Contact Details */}
        <Box className={styles.contactInfo}>
          <Typography>
            <EmailIcon fontSize="small" />{' '}
            <strong>Email:</strong> anshumandehury269@gmail.com
          </Typography>

          <Typography>
            <WhatsAppIcon fontSize="small" />{' '}
            <Link
              href="https://wa.me/919556702679"
              target="_blank"
              underline="none"
              aria-label="Contact via WhatsApp"
            >
              +91 95567 02679 (WhatsApp)
            </Link>
          </Typography>
        </Box>

        {/* Form */}
        <Box className={styles.formWrapper}>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
              aria-label="Your Name"
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
              aria-label="Your Email"
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
              aria-label="Message Subject"
            />

            <TextField
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className={styles.input}
              aria-label="Your Message"
            />

            <Button type="submit" className={styles.submitButton}>
              Send Message
            </Button>
          </form>
        </Box>
      </Box>
    </>
  );
}

export default Contact;
