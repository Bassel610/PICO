import {
  ShoppingCart, LocalShipping, Star, Security, FormatQuote,
} from '@mui/icons-material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ParkIcon from '@mui/icons-material/Park';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpaIcon from '@mui/icons-material/Spa';
import HandshakeIcon from '@mui/icons-material/Handshake';
import OpacityIcon from '@mui/icons-material/Opacity';

export { ShoppingCart, FormatQuote };

export const HERO_FEATURES = [
  { Icon: WaterDropIcon, title: 'Organic & Fresh', description: '100% organic produce' },
  { Icon: LocalShipping, title: 'Fast Delivery', description: 'Same day delivery' },
  { Icon: Star, title: 'Premium Quality', description: 'Hand-picked selection' },
];

export const CTA_BENEFITS = [
  { Icon: LocalShipping, title: 'Free Delivery', description: 'On orders over $50' },
  { Icon: WaterDropIcon, title: '100% Organic', description: 'Certified organic produce' },
  { Icon: Star, title: 'Premium Quality', description: 'Hand-picked selection' },
  { Icon: Security, title: 'Secure Payment', description: 'Safe & encrypted checkout' },
];

export const TESTIMONIALS = [
  { id: 1, name: 'Sarah Johnson', role: 'Home Chef', rating: 5,
    comment: 'The quality of produce from Pico is absolutely outstanding! Everything arrives fresh and the organic fruits taste so much better than what I used to buy at regular stores.' },
  { id: 2, name: 'Michael Chen', role: 'Restaurant Owner', rating: 5,
    comment: 'As a restaurant owner, I need the best ingredients. Pico consistently delivers premium quality organic produce that my customers love. Their service is reliable and professional.' },
  { id: 3, name: 'Emily Rodriguez', role: 'Nutritionist', rating: 5,
    comment: 'I recommend Pico to all my clients who want to eat healthier. Their organic selection is extensive and the nutritional value is exceptional. Plus, the convenience is unmatched!' },
  { id: 4, name: 'David Thompson', role: 'Fitness Enthusiast', rating: 4,
    comment: 'Great variety of fresh produce perfect for my meal prep. The delivery is always on time and the packaging keeps everything fresh. Highly recommend for anyone serious about nutrition.' },
  { id: 5, name: 'Lisa Park', role: 'Busy Parent', rating: 5,
    comment: 'Pico has been a lifesaver for our family! With three kids, finding time to shop for quality produce was challenging. Now we get the freshest organic food delivered right to our door.' },
  { id: 6, name: 'James Wilson', role: 'Health Coach', rating: 5,
    comment: 'The honey selection is incredible! As someone who values natural products, I appreciate the quality and purity of everything Pico offers. Their commitment to organic farming shows.' },
];

export const TRUST_STATS = [
  { value: '10,000+', label: 'Happy Customers' },
  { value: '4.9/5', label: 'Average Rating' },
  { value: '50+', label: 'Organic Farms' },
  { value: '24/7', label: 'Customer Support' },
];

export const WHY_RADAR = [
  { axis: 'Freshness', value: 95 },
  { axis: 'Organic', value: 92 },
  { axis: 'Local Sourcing', value: 88 },
  { axis: 'Variety', value: 80 },
  { axis: 'Sustainability', value: 90 },
  { axis: 'Delivery Speed', value: 85 },
];

export const WHY_HIGHLIGHTS = [
  { Icon: SpaIcon, title: 'Freshness', detail: 'Picked within 24 hours of delivery and cold-chain protected the whole way.' },
  { Icon: ParkIcon, title: 'Organic', detail: 'Certified-organic produce from farms audited every quarter.' },
  { Icon: HandshakeIcon, title: 'Local Sourcing', detail: 'Partnered with 50+ regional growers — short routes, real names.' },
  { Icon: OpacityIcon, title: 'Sustainability', detail: 'Recyclable packaging, route-optimised vans, zero-waste warehouse.' },
  { Icon: LocalShippingIcon, title: 'Delivery Speed', detail: 'Same-day in-city, next-day to neighbouring regions, tracked end-to-end.' },
  { Icon: VerifiedIcon, title: 'Variety', detail: 'Five product lines refreshed seasonally so your basket stays interesting.' },
];

export const CATEGORY_ACCENT_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#F9CA24', '#A55EEA', '#26C281'];
