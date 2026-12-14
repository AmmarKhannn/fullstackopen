import { Platform } from 'react-native';

const theme = {
  colors: {
    textPrimary: '#1F2328',
    textSecondary: '#57606A',
    textMuted: '#6E7781',
    textOnDark: '#FFFFFF',
    textOnDarkMuted: '#8B949E',
    primary: '#0969DA',
    primaryDark: '#0550AE',
    primaryLight: '#DDF4FF',
    appBarBackground: '#24292F',
    mainBackground: '#F6F8FA',
    cardBackground: '#FFFFFF',
    border: '#D0D7DE',
    borderLight: '#EAEEF2',
    error: '#CF222E',
    errorBackground: '#FFEBE9',
    success: '#1A7F37',
    successBackground: '#DAFBE1',
    inputBackground: '#FFFFFF',
  },
  fontSizes: {
    body: 14,
    subheading: 16,
    heading: 20,
    caption: 12,
  },
  fonts: {
    main: Platform.select({
      android: 'Roboto',
      ios: 'Arial',
      default: 'System',
    }),
  },
  fontWeights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  radii: {
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },
};

export default theme;
