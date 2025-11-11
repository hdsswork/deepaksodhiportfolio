import { type FC } from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import CertificationCard from './CertificationCard';
// import kalpataru from "../images/Kalpataru_Behera_decode_DSA.jpg";
import sardar from "../images/sardar.png";
import ganpatis from "../images/ganpatis.png";
import alustaad from "../images/alustaad.png";
import green from "../images/green.png";



const CertificationsContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(12, 0),
  background: theme.palette.background.default,
  position: 'relative'
}));

const CertificationsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
    gap: theme.spacing(3)
  }
}));

const certifications = [
  
   {
    title: "Ganpatis",
    // description: "Learn the fundamentals of LLMs and Generative AI on OCI, covering model architectures, fine-tuning, and prompt engineering. Build and deploy a LangChain-based chatbot using RAG, vector databases, and semantic search on OCI.",
    image: ganpatis,
    imageAlt: "nothing",
    credentialUrl: "https://ganpatis.in/",
   },
   {
    title: "AlUstaad",
    // description: "Learn the fundamentals of LLMs and Generative AI on OCI, covering model architectures, fine-tuning, and prompt engineering. Build and deploy a LangChain-based chatbot using RAG, vector databases, and semantic search on OCI.",
    image: alustaad,
    imageAlt: "nothing",
    credentialUrl: "https://alustaad.com/",
   },
   {
    title: "Green Wedding Studio",
    // description: "Learn the fundamentals of LLMs and Generative AI on OCI, covering model architectures, fine-tuning, and prompt engineering. Build and deploy a LangChain-based chatbot using RAG, vector databases, and semantic search on OCI.",
    image:green,
    imageAlt: "nothing",
    credentialUrl: "https://greenweddingstudio.com/",
   },{
    title: "Sardar Express",
    // description: "Learn the fundamentals of LLMs and Generative AI on OCI, covering model architectures, fine-tuning, and prompt engineering. Build and deploy a LangChain-based chatbot using RAG, vector databases, and semantic search on OCI.",
    image: sardar,
    imageAlt: "nothing",
    credentialUrl: "https://sardarexpress.in/",
   }

];

const CertificationsSection: FC = () => {
  return (
    <CertificationsContainer id="certifications">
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
              Freelance Work
            </Typography>
            <Typography 
              variant="body1" 
              color="text.secondary" 
              sx={{ maxWidth: '600px', lineHeight: 1.8 }}
            >
              Websites I've developed for clients
            </Typography>
          </Stack>
          
          <CertificationsGrid>
            {certifications.map((cert, index) => (
              <CertificationCard
                key={index}
                title={cert.title}
             
               
                image={cert.image}
                imageAlt={cert.imageAlt}
                credentialUrl={cert.credentialUrl}
       
              />
            ))}
          </CertificationsGrid>
        </Stack>
      </Container>
    </CertificationsContainer>
  );
};

export default CertificationsSection;