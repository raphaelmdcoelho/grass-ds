export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      ['tokens', 'css', 'angular', 'react', 'catalog', 'repo', 'deps', 'release'],
    ],
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
};
