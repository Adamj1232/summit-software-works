/**
 * Production CRA build with source maps disabled and personal
 * Vercel git author metadata stripped from REACT_APP_* embeds.
 */
const { spawnSync } = require('child_process');

const env = { ...process.env, GENERATE_SOURCEMAP: 'false' };

for (const key of Object.keys(env)) {
  if (!/^REACT_APP_VERCEL_GIT_/i.test(key)) continue;
  if (
    /AUTHOR_NAME|AUTHOR_LOGIN|REPO_OWNER/i.test(key) ||
    /COMMIT_MESSAGE/i.test(key)
  ) {
    delete env[key];
  }
}

const result = spawnSync('npx', ['react-scripts', 'build'], {
  env,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

process.exit(result.status ?? 1);
