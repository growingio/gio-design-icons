import { create } from '@storybook/theming/create';

const baseTheme = {
  fontBase: '"PingFang SC", sans-serif',
  brandTitle: 'GrowingIO Design Icons',
  brandUrl: 'https://www.growingio.com',
};

const darkTheme = create({
  base: 'dark',
  ...baseTheme,
  brandImage: '/logo-white.svg',
});

const lightTheme = create({
  base: 'light',
  ...baseTheme,
  brandImage: '/logo-black.svg',
});

const theme = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? darkTheme : lightTheme;

export default theme;
