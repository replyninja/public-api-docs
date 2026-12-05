// Copies the OpenAPI spec into this repo.
//
// The source of truth is core/docs/publicapi/openapi.yaml in the (private) ReplyNinja core repo,
// where a test keeps it in step with the API routes. Run `npm run sync-spec` from a checkout where
// core sits next to this repo (../core); in CI the committed openapi/openapi.yaml is used as is.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = process.env.REPLYNINJA_SPEC ?? path.join(root, '..', 'core', 'docs', 'publicapi', 'openapi.yaml');
const target = path.join(root, 'openapi', 'openapi.yaml');

if (!fs.existsSync(source)) {
  console.error(`spec not found at ${source}; set REPLYNINJA_SPEC to its path`);
  process.exit(1);
}
fs.mkdirSync(path.dirname(target), {recursive: true});
fs.copyFileSync(source, target);
console.log(`copied ${source} -> ${path.relative(root, target)}`);
