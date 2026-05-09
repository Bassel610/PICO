import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  ArrowBack,
  NavigateNext,
  LocalShipping,
  VerifiedUser,
  Groups,
} from '@mui/icons-material';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';


const About = ({ onBack }) => {
  const handleBackToHome = () => {
    onBack?.();
  };

  const values = [
    {
      icon: <SpaOutlinedIcon sx={{ fontSize: 40, color: 'var(--color-primary)' }} />,
      title: 'Organic & Fresh',
      description: 'We source only the freshest, certified organic produce from local farms committed to sustainable practices.'
    },
    {
      icon: <LocalShipping sx={{ fontSize: 40, color: 'var(--color-secondary)' }} />,
      title: 'Fast Delivery',
      description: 'Same-day delivery ensures your produce arrives fresh and ready to enjoy, maintaining peak nutritional value.'
    },
    {
      icon: <VerifiedUser sx={{ fontSize: 40, color: 'var(--color-success)' }} />,
      title: 'Quality Guaranteed',
      description: 'Every product is carefully inspected and comes with our 100% satisfaction guarantee or your money back.'
    },
    {
      icon: <Groups sx={{ fontSize: 40, color: 'var(--color-accent)' }} />,
      title: 'Community First',
      description: 'We support local farmers and communities, creating a sustainable ecosystem that benefits everyone.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      bio: 'Passionate about sustainable agriculture and healthy living.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'Expert in supply chain management and logistics optimization.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Quality Assurance',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      bio: 'Ensures every product meets our high standards for freshness and quality.'
    }
  ];

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" />}
          sx={{ mb: 3 }}
        >
          <Link
            component="button"
            variant="body2"
            onClick={handleBackToHome}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <ArrowBack fontSize="small" />
            Home
          </Link>
          <Typography variant="body2" color="text.primary">
            About Us
          </Typography>
        </Breadcrumbs>

        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 3, color: "var(--color-primary)", fontSize: { xs: "1.875rem", sm: "2.5rem", md: "3.75rem" } }}>
            About Pico Fresh
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, color: 'text.secondary', maxWidth: '800px', mx: 'auto' }}>
            Bringing you the freshest, highest-quality organic produce directly from local farms to your table.
          </Typography>
        </Box>

        {/* Story Section */}
        <Grid container spacing={6} sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
              Our Story
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
              Founded in 2020, Pico Fresh began with a simple mission: to make fresh, organic produce accessible to everyone. 
              We started as a small family business, working directly with local farmers who shared our commitment to sustainable, 
              chemical-free farming practices.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
              Today, we&apos;ve grown into a trusted source for premium organic fruits, vegetables, herbs, and artisanal products. 
              Our network includes over 50 certified organic farms within a 100-mile radius, ensuring the freshest possible 
              produce while supporting our local agricultural community.
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              Every day, we&apos;re committed to bringing you not just food, but a connection to the land, the farmers, 
              and the sustainable practices that make our community healthier and stronger.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop"
              alt="Fresh organic farm"
              sx={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: 3,
                boxShadow: 3
              }}
            />
          </Grid>
        </Grid>

        {/* Values Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
            Our Values
          </Typography>
          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 3, borderRadius: 3 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      {value.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      {value.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Team Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
            Meet Our Team
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {team.map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ textAlign: 'center', p: 3, borderRadius: 3 }}>
                  <Avatar
                    src={member.image}
                    alt={member.name}
                    sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="subtitle1" color="primary" sx={{ mb: 2 }}>
                    {member.role}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.bio}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Mission Statement */}
        <Box sx={{ 
          textAlign: 'center', 
          p: 6, 
          backgroundColor: 'var(--color-primary)', 
          color: 'white', 
          borderRadius: 3,
          mb: 4
        }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
            Our Mission
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: '800px', mx: 'auto', lineHeight: 1.6 }}>
            To nourish our community with the freshest, most sustainable organic produce while supporting local farmers 
            and promoting environmental stewardship for future generations.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
