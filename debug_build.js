import { build } from 'vite';

build().catch(err => {
  console.error("VITE BUILD ERROR EXACT:", err);
  if (err.errors) console.error("ERRORS ARRAY:\n", JSON.stringify(err.errors, null, 2));
  if (err.message) console.error("MESSAGE:", err.message);
  process.exit(1);
});
