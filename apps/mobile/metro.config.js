const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const baseConfig = getDefaultConfig(projectRoot);

// Include monorepo root so workspace packages (@template/shared, etc.) are watched and resolved.
baseConfig.watchFolders = [workspaceRoot];
baseConfig.resolver.nodeModulesDirs = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Prevent duplicate React / React Native instances in pnpm monorepos.
baseConfig.resolver.extraNodeModules = new Proxy(
  {},
  {
    get: (target, name) => {
      if (typeof name !== 'string') {
        return target[name];
      }
      if (name === 'react' || name === 'react-native') {
        return path.resolve(projectRoot, 'node_modules', name);
      }
      return target[name];
    },
  },
);

const config = withNativeWind(baseConfig, { input: './global.css' });

// Chain resolveRequest AFTER withNativeWind so NativeWind CSS resolution stays intact.
const nativeWindResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // @template/api is server-only (Cloudflare Workers / D1); only its TS types are used.
  if (moduleName === '@template/api') {
    return { type: 'empty' };
  }

  if (moduleName === 'react') {
    try {
      return {
        type: 'sourceFile',
        filePath: require.resolve('react', { paths: [projectRoot] }),
      };
    } catch {
      // Fallback to default resolver
    }
  }

  if (nativeWindResolveRequest) {
    return nativeWindResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
