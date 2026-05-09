import { List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { NavLink } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ArticleIcon from '@mui/icons-material/Article';

export const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Overview', Icon: DashboardIcon, end: true },
  { to: '/admin/products', label: 'Products', Icon: Inventory2Icon },
  { to: '/admin/categories', label: 'Categories', Icon: CategoryIcon },
  { to: '/admin/orders', label: 'Orders', Icon: ReceiptLongIcon },
  { to: '/admin/users', label: 'Users', Icon: PeopleAltIcon },
  { to: '/admin/site-content', label: 'Site Content', Icon: ArticleIcon },
];

const ITEM_SX = {
  mx: 1, mb: 0.5, borderRadius: 2,
  '&.active': {
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    '& .MuiListItemIcon-root': { color: 'white' },
    '& .MuiListItemText-primary': { color: 'white' },
  },
};

const AdminNavList = ({ onItemClick }) => (
  <List sx={{ pt: 1 }}>
    {ADMIN_NAV_ITEMS.map(({ to, label, Icon, end }) => (
      <ListItemButton key={to} component={NavLink} to={to} end={end} onClick={onItemClick} sx={ITEM_SX}>
        <ListItemIcon sx={{ minWidth: 40 }}><Icon /></ListItemIcon>
        <ListItemText primary={label} primaryTypographyProps={{ fontWeight: 500 }} />
      </ListItemButton>
    ))}
  </List>
);

export default AdminNavList;
