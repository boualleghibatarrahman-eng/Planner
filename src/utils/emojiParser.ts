import twemoji from 'twemoji';

export const parseTwemoji = (rootElement: HTMLElement | Document = document.body) => {
  try {
    twemoji.parse(rootElement as HTMLElement, {
      folder: 'svg',
      ext: '.svg',
      base: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/'
    });
  } catch (e) {
    console.warn('Twemoji parse error:', e);
  }
};
