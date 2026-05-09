import { Card, CardContent, Box } from '@mui/material';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import SectionTitle from '@/atoms/SectionTitle';
import { ADMIN_TEXT } from '@/constants/admin.text';

const OrdersChart = ({ series = [] }) => (
  <Card sx={{ borderRadius: 3 }}>
    <CardContent>
      <SectionTitle sx={{ mb: 2, fontSize: '1rem' }}>{ADMIN_TEXT.dashboard.ordersPerDay}</SectionTitle>
      <Box sx={{ height: 280 }}>
        <ResponsiveContainer>
          <BarChart data={series}>
            <CartesianGrid stroke="#eee" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} fontSize={12} />
            <YAxis fontSize={12} allowDecimals={false} width={40} />
            <Tooltip />
            <Bar dataKey="orderCount" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </Card>
);

export default OrdersChart;
