import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Card,
  CardContent,
} from '@mui/material';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import ParkIcon from '@mui/icons-material/Park';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpaIcon from '@mui/icons-material/Spa';
import HandshakeIcon from '@mui/icons-material/Handshake';
import OpacityIcon from '@mui/icons-material/Opacity';
import SectionHeader from '@/components/SectionHeader';

/**
 * Six-axis radar ("spider") chart that visualises Pico's value proposition.
 * Static data — these are brand promises, not a feed from the catalog.
 */
const PICO_DATA = [
  { axis: 'Freshness', value: 95 },
  { axis: 'Organic', value: 92 },
  { axis: 'Local Sourcing', value: 88 },
  { axis: 'Variety', value: 80 },
  { axis: 'Sustainability', value: 90 },
  { axis: 'Delivery Speed', value: 85 },
];

const HIGHLIGHTS = [
  {
    icon: SpaIcon,
    title: 'Freshness',
    detail: 'Picked within 24 hours of delivery and cold-chain protected the whole way.',
  },
  {
    icon: ParkIcon,
    title: 'Organic',
    detail: 'Certified-organic produce from farms audited every quarter.',
  },
  {
    icon: HandshakeIcon,
    title: 'Local Sourcing',
    detail: 'Partnered with 50+ regional growers — short routes, real names.',
  },
  {
    icon: OpacityIcon,
    title: 'Sustainability',
    detail: 'Recyclable packaging, route-optimised vans, zero-waste warehouse.',
  },
  {
    icon: LocalShippingIcon,
    title: 'Delivery Speed',
    detail: 'Same-day in-city, next-day to neighbouring regions, tracked end-to-end.',
  },
  {
    icon: VerifiedIcon,
    title: 'Variety',
    detail: 'Five product lines refreshed seasonally so your basket stays interesting.',
  },
];

export default function WhyPicoSpider() {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        background: 'linear-gradient(180deg, var(--color-secondary-light) 0%, var(--color-background-default) 100%)',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          subtitle="Why Pico"
          title="What sets us apart"
          description="A radar view of the six commitments we hold ourselves to — every order, every season."
          centered
        />

        <Grid container spacing={4} alignItems="center" sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                borderRadius: 4,
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--color-background-default)',
                p: { xs: 1, md: 2 },
              }}
            >
              <CardContent>
                <Box sx={{ width: '100%', height: { xs: 320, md: 400 } }}>
                  <ResponsiveContainer>
                    <RadarChart data={PICO_DATA} outerRadius="78%">
                      <PolarGrid stroke="var(--color-border-light)" />
                      <PolarAngleAxis
                        dataKey="axis"
                        tick={{ fill: 'var(--color-text-primary)', fontSize: 12, fontWeight: 600 }}
                      />
                      <PolarRadiusAxis
                        angle={90}
                        domain={[0, 100]}
                        tick={{ fill: 'var(--color-text-secondary)', fontSize: 10 }}
                        axisLine={false}
                      />
                      <Radar
                        name="Pico"
                        dataKey="value"
                        stroke="var(--color-primary)"
                        fill="var(--color-primary)"
                        fillOpacity={0.35}
                        strokeWidth={2}
                      />
                      <Tooltip
                        formatter={(v) => [`${v}/100`, 'Score']}
                        contentStyle={{
                          borderRadius: 8,
                          border: '1px solid var(--color-border-light)',
                          fontSize: 13,
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Stack spacing={2}>
              {HIGHLIGHTS.map(({ icon: Icon, title, detail }) => (
                <Stack key={title} direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      display: 'grid',
                      placeItems: 'center',
                      backgroundColor: 'var(--color-secondary)',
                      color: 'var(--color-primary-dark)',
                    }}
                  >
                    <Icon />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
                      {detail}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
