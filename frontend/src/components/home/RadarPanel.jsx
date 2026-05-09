import { Card, CardContent, Box } from '@mui/material';
import {
  PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip,
} from 'recharts';
import { WHY_RADAR } from '@/constants/home.data';

const CARD_SX = {
  borderRadius: 4, border: '1px solid var(--color-border-light)',
  backgroundColor: 'var(--color-background-default)', p: { xs: 1, md: 2 },
};
const TOOLTIP_SX = { borderRadius: 8, border: '1px solid var(--color-border-light)', fontSize: 13 };

const RadarPanel = () => (
  <Card sx={CARD_SX}>
    <CardContent>
      <Box sx={{ width: '100%', height: { xs: 320, md: 400 } }}>
        <ResponsiveContainer>
          <RadarChart data={WHY_RADAR} outerRadius="78%">
            <PolarGrid stroke="var(--color-border-light)" />
            <PolarAngleAxis dataKey="axis" tick={{ fill: 'var(--color-text-primary)', fontSize: 12, fontWeight: 600 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: 'var(--color-text-secondary)', fontSize: 10 }} axisLine={false} />
            <Radar name="Pico" dataKey="value" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.35} strokeWidth={2} />
            <Tooltip formatter={(v) => [`${v}/100`, 'Score']} contentStyle={TOOLTIP_SX} />
          </RadarChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </Card>
);

export default RadarPanel;
