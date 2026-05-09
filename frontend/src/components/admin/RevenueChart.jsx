import { Card, CardContent, Box } from '@mui/material';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import SectionTitle from '@/atoms/SectionTitle';
import { ADMIN_TEXT } from '@/constants/admin.text';

const formatTick = (date) => date.slice(5);

const RevenueChart = ({ series = [] }) => (
  <Card sx={{ borderRadius: 3 }}>
    <CardContent>
      <SectionTitle sx={{ mb: 2, fontSize: '1rem' }}>{ADMIN_TEXT.dashboard.revenue(series.length)}</SectionTitle>
      <Box sx={{ height: 280 }}>
        <ResponsiveContainer>
          <AreaChart data={series}>
            <defs>
              <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.6} />
                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#eee" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={formatTick} fontSize={12} />
            <YAxis fontSize={12} tickFormatter={(v) => `$${v}`} width={60} />
            <Tooltip formatter={(v) => [`$${Number(v).toFixed(2)}`, 'Revenue']} labelFormatter={(l) => l} />
            <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={2} fill="url(#rev)" />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </Card>
);

export default RevenueChart;
