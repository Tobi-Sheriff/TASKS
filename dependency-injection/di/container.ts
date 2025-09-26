// File: di/container.ts
const registry = new Map();
const resolved = new Map();

export function Injectable(target: any) {
  console.log(`Registering ${target.name}`);
  registry.set(target.name, target);
}

export async function resolveDependencies() {
  for (const [name, clazz] of registry.entries()) {
    await instantiate(clazz);
  }
}

async function instantiate(clazz: any) {
  if (resolved.has(clazz.name)) return resolved.get(clazz.name);

  const depsTypes = Reflect.getMetadata('design:paramtypes', clazz) || [];

  const deps = await Promise.all(
    depsTypes.map((depType: any) => instantiate(depType))
  );

  const instance = new clazz(...deps);

  resolved.set(clazz.name, instance);

  if (typeof instance.onInit === 'function') {
    await instance.onInit();
  }

  return instance;
}

export function getInstance(name: any) {
  return resolved.get(name);
}
