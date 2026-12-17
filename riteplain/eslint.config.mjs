// ESLint の設定(flat config 形式。ESLint 9 以降で必須)
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    // webpack.config.js は CommonJS 形式で書かれているため対象外にする
    ignores: ['dist/**', 'node_modules/**', 'webpack.config.js'],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
);
