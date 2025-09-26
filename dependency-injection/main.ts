import 'reflect-metadata';
import * as fs from 'fs';
import * as path from 'path';
import { resolveDependencies, getInstance } from './di/container';

async function loadComponents() {
  const componentsDir = path.join(__dirname, 'components');

  const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.ts') || f.endsWith('.js'));

  for (const file of files) {
    console.log(`Loading component: ${file}`);
    require(path.join(componentsDir, file));
  }
}

(async () => {
  await loadComponents();
  await resolveDependencies();
  await getInstance('C').print();
})();
