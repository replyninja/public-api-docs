// Serves the spec at /openapi.yaml (for Postman, code generators and LLM tools) by copying the
// committed openapi/openapi.yaml into static/ before each build. static/openapi.yaml is git-ignored.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
fs.copyFileSync(path.join(root, 'openapi', 'openapi.yaml'), path.join(root, 'static', 'openapi.yaml'));
console.log('published static/openapi.yaml');
