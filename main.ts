import { writeFileSync } from 'node:fs';

const entry = 'I added a 400-line config file because Hello World needed 399 witnesses before it would go on record.';
if (entry.length > 300 || /[\r\n]/.test(entry)) throw new Error('entry must be one line under 300 characters');
writeFileSync('/output/entry.txt', entry, 'utf8');
