import { type FC } from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import ProjectCard from './ProjectCard';
import cattlify from "../images/cattlify.png";
import heetox from "../images/heetox.png";
import pd from "../images/pdocs.png";


const ProjectsContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(12, 0),
  background: `linear-gradient(135deg, ${theme.palette.grey[50]} 0%, ${theme.palette.background.default} 100%)`,
  position: 'relative'
}));

const ProjectsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
    gap: theme.spacing(3)
  }
}));

const projects = [
  {
    title: "Heetox",
    description: "Android app that scans packaged food barcodes, provides nutritional breakdown with scores, and compares products. Also tracks calories for 4 months.",
    image: heetox,
    imageAlt: "E-commerce website interface, online shopping platform, modern web design - Laura Chouette on Unsplash",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    technologies: ["javascript", "node.js", "MongoDb", "RestAPI","Bcrypt","Logger"]
  },
  {
    title: "Patient Docs Manager",
    description: "App for hospital staff to manage patient records, payments, and PDF receipts.",
    image: pd,
    imageAlt: "Modern web application dashboard interface, clean UI design, professional software - Growtika on Unsplash",
    technologies: ["javascript", "node.js", "PostgreSQL", "RestAPI"]
  },
  {
    title: "Cattlify",
    description: "AI-based app that identifies cat breeds through images and provides breed profiles.",
    image: cattlify,
    imageAlt: "Mobile app interface, smartphone application, modern mobile design - Maccy on Unsplash",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    technologies:["javascript", "node.js", "MongoDb", "RestAPI"]
  }
];

const ProjectsSection: FC = () => {
  return (
    <ProjectsContainer id="projects">
      <Container maxWidth="lg">
        <Stack spacing={8}>
          <Stack spacing={2} alignItems="center" textAlign="center">
            <Typography 
              variant="h2"
              sx={{ 
                background: 'linear-gradient(135deg, #000000 0%, #495057 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Featured Projects
            </Typography>
            <Typography 
              variant="body1" 
              color="text.secondary" 
              sx={{ maxWidth: '600px', lineHeight: 1.8 }}
            >
              A showcase of my recent work, featuring modern web applications 
              built with cutting-edge technologies and best practices.
            </Typography>
          </Stack>
          
          <ProjectsGrid>
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                image={project.image}
                imageAlt={project.imageAlt}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
                technologies={project.technologies}
              />
            ))}
          </ProjectsGrid>
        </Stack>
      </Container>
    </ProjectsContainer>
  );
};

export default ProjectsSection;