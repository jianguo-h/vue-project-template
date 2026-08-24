/* eslint-disable @typescript-eslint/naming-convention */
import { type Config } from 'stylelint';

/**
 * @see https://stylelint.io/user-guide/configure
 */
export default {
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-recommended-vue/scss',
    'stylelint-prettier/recommended',
  ],
  ignoreFiles: ['node_modules/**', 'dist/**', 'public/**', 'coverage/**'],
  rules: {
    'selector-pseudo-class-no-unknown': [
      true,
      { ignorePseudoClasses: ['deep', 'global', 'slotted'] },
    ],
    'scss/at-rule-no-unknown': [true, { ignoreAtRules: ['theme', 'apply'] }],
  },
} satisfies Config;
