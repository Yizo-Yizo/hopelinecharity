import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Favorite, School, People, Palette, Phone, Email, LocationOn } from '@mui/icons-material';
import logo from './hopelinelogo.jpeg';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
    secondary: {
      main: '#ff9800',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        {/* Navigation */}
        <AppBar position="sticky" sx={{ bgcolor: 'white', boxShadow: 1 }}>
          <Toolbar>
            <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
              <img src={logo} alt="Hopeline Logo" style={{ height: '50px', marginRight: '16px' }} />
              <Typography variant="h6" component="div" sx={{ color: 'primary.main', display: { xs: 'none', sm: 'block' } }}>
                Hopeline Charity Initiative
              </Typography>
            </Box>
            <Button sx={{ color: 'text.primary', fontSize: { xs: '0.7rem', sm: '0.875rem' }, px: { xs: 0.5, sm: 1 } }} href="#about">About</Button>
            <Button sx={{ color: 'text.primary', fontSize: { xs: '0.7rem', sm: '0.875rem' }, px: { xs: 0.5, sm: 1 } }} href="#model">
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Our </Box>Model
            </Button>
            <Button sx={{ color: 'text.primary', fontSize: { xs: '0.7rem', sm: '0.875rem' }, px: { xs: 0.5, sm: 1 } }} href="#centres">Centres</Button>
            <Button sx={{ color: 'text.primary', fontSize: { xs: '0.7rem', sm: '0.875rem' }, px: { xs: 0.5, sm: 1 } }} href="#support">
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Get </Box>Involved
            </Button>
            <Button sx={{ color: 'text.primary', fontSize: { xs: '0.7rem', sm: '0.875rem' }, px: { xs: 0.5, sm: 1 } }} href="#contact">Contact</Button>
          </Toolbar>
        </AppBar>

        {/* Hero Section */}
        <Box
          sx={{
            bgcolor: 'primary.main',
            color: 'white',
            py: 12,
            textAlign: 'center',
          }}
        >
          <Container maxWidth="md">
            <Typography variant="h2" component="h1" gutterBottom>
              Give Every Child a Strong Start
            </Typography>
            <Typography variant="h5" component="p" sx={{ mb: 4 }}>
              Inclusive Early Childhood Development (ECD) micro-centres in Soweto,
              powered by a Pay-As-You-Can model.
            </Typography>
            <Button variant="contained" color="secondary" size="large" href="#support">
              Support Our Mission
            </Button>
          </Container>
        </Box>

        {/* About Section */}
        <Box id="about" sx={{ py: 8 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
              About Us
            </Typography>
            <Typography variant="h5" component="p" gutterBottom sx={{ mb: 3 }}>
              Our Mission: To provide every child with a strong start in life and every family with renewed hope.
            </Typography>
            <Typography variant="body1" paragraph>
              Hopeline Charity Initiative NPC (Reg. No: 2025/679152/08) is a community-driven non-profit
              addressing inequities in early childhood education. With trained caregivers, parent workshops,
              and strong partnerships, we create safe, stimulating, and inclusive learning environments for
              Soweto's children.
            </Typography>
          </Container>
        </Box>

        {/* Our Model Section */}
        <Box id="model" sx={{ py: 8, bgcolor: 'grey.100' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
              Our Model
            </Typography>
            <Typography variant="body1" paragraph sx={{ mb: 4 }}>
              Our comprehensive approach includes:
            </Typography>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <School sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                      <Typography variant="h5" component="h3">
                        Play-Based Curriculum
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      NCF-aligned, child-centred, and evidence-backed educational approach that fosters
                      holistic development.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <People sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                      <Typography variant="h5" component="h3">
                        Caregiver Training
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      Professional development and training via accredited partners to ensure quality care
                      and education.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Favorite sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                      <Typography variant="h5" component="h3">
                        Pay-As-You-Can
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      Families contribute R50–R150/month discreetly, preserving dignity while ensuring
                      accessibility for all.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Palette sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                      <Typography variant="h5" component="h3">
                        Community Engagement
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      Parents participate in workshops and feedback sessions, creating a collaborative
                      learning environment.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
            <Box sx={{ mt: 4, p: 3, bgcolor: 'primary.light', borderRadius: 1 }}>
              <Typography variant="h6" gutterBottom>
                Pilot Phase
              </Typography>
              <Typography variant="body1">
                In 2026, we will open 3–5 pilot centres, serving 200 children with learning, care, and
                community support.
              </Typography>
            </Box>
          </Container>
        </Box>

        {/* Our Centres Section */}
        <Box id="centres" sx={{ py: 8 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
              Our Centres
            </Typography>
            <Typography variant="body1" paragraph sx={{ mb: 3 }}>
              Each micro-centre maximizes learning in safe environments inspired by innovative
              container-based classrooms:
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      ✓ Brightly painted, child-friendly murals
                    </Typography>
                    <Typography variant="body2">
                      Vibrant and engaging spaces designed to inspire creativity and learning.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      ✓ Fully equipped with learning kits and furniture
                    </Typography>
                    <Typography variant="body2">
                      Everything needed for a complete educational experience.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      ✓ Designed to foster inclusivity and collaboration
                    </Typography>
                    <Typography variant="body2">
                      Spaces that bring children and families together.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Get Involved Section */}
        <Box id="support" sx={{ py: 8, bgcolor: 'secondary.light' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
              Get Involved
            </Typography>
            <Typography variant="body1" paragraph align="center" sx={{ mb: 4 }}>
              Your donation ensures children in Soweto have access to high-quality early learning.
              Every gift, big or small, makes a difference.
            </Typography>
            <Typography variant="h5" component="h3" gutterBottom sx={{ mb: 3 }}>
              Ways to Support:
            </Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      1. One-time donation
                    </Typography>
                    <Typography variant="body2">
                      Make an immediate impact with a single contribution
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      2. Monthly support
                    </Typography>
                    <Typography variant="body2">
                      Provide sustained support through recurring donations
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      3. Sponsor a micro-centre or learning kit
                    </Typography>
                    <Typography variant="body2">
                      Fund specific resources and facilities
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
            <Typography variant="h5" align="center" sx={{ fontWeight: 600 }}>
              Every contribution helps build a brighter future for Soweto's children
            </Typography>
          </Container>
        </Box>

        {/* Contact Section */}
        <Box id="contact" sx={{ py: 8 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
              Contact Us
            </Typography>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h5" gutterBottom>
                      Hopeline Charity Initiative NPC
                    </Typography>
                    <Typography variant="body1" paragraph>
                      Registration Number: 2025/679152/08
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <LocationOn sx={{ mr: 1, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="subtitle1" fontWeight="600">Physical Address:</Typography>
                        <Typography variant="body2">
                          Office 1005, 1st Floor, Ext 5, Maponya Mall<br />
                          2127 Chris Hani Rd, Klipspruit<br />
                          Johannesburg, 1809
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Phone sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body1">+27 11 527 1010</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Email sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body1">info@hearttohand.org.za</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h5" gutterBottom>
                      Enroll Your Child or Make a Donation
                    </Typography>
                    <Typography variant="body1" paragraph>
                      To enroll your child in our programme or to make a donation, please contact us
                      using the details provided. We welcome inquiries and look forward to partnering
                      with you in creating opportunities for every child.
                    </Typography>
                    <Button variant="contained" color="primary" size="large" href="mailto:info@hearttohand.org.za">
                      Get in Touch
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Footer */}
        <Box sx={{ bgcolor: 'primary.dark', color: 'white', py: 4, textAlign: 'center' }}>
          <Container maxWidth="lg">
            <Typography variant="h6" gutterBottom>
              Building hope, one child at a time
            </Typography>
            <Typography variant="body2">
              © 2025 Hopeline Charity Initiative NPC. All rights reserved.
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
              Powered by Ubuntu Lab (PTY) LTD
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
