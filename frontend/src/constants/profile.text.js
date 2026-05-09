export const PROFILE_TEXT = {
  pageTitle: 'My Profile',
  pageSubtitle: 'Manage your account information and preferences',
  loginRequired: 'Please log in to view your profile',
  personalInfo: 'Personal Information',
  preferences: 'Preferences',
  edit: 'Edit Profile',
  cancel: 'Cancel',
  save: 'Save Changes',
  saving: 'Saving...',
  saveSuccess: 'Profile updated successfully!',
  memberSince: 'Member since',
  fields: {
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    city: 'City',
    state: 'State',
    zipCode: 'ZIP Code',
  },
  newsletter: {
    label: 'Newsletter Subscription',
    body: 'Receive updates about new products and special offers',
  },
  notifications: {
    label: 'Push Notifications',
    body: 'Get notified about order updates and delivery status',
  },
};

export const PROFILE_INITIAL = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'United States',
};

export const PROFILE_PREFS_INITIAL = {
  newsletter: false,
  notifications: true,
  theme: 'light',
};
