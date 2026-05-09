import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Typography } from '@mui/material';
import CenteredScreen from './CenteredScreen';

const LoadingScreen = ({ label }) => (
  <CenteredScreen>
    <Skeleton circle width={56} height={56} />
    <Skeleton width={220} height={20} />
    {label && <Typography color="text.secondary">{label}</Typography>}
  </CenteredScreen>
);

export default LoadingScreen;
