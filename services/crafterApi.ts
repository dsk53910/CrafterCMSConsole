import { Environment } from '../types';

// Mock API delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const CrafterApi = {
  deployer: {
    // POST /api/1/target/deploy/{env}/{site_name}
    deployTarget: async (env: Environment, siteName: string) => {
      await delay(1500);
      return { status: 200, message: `Deployment triggered for target ${siteName} on ${env}` };
    },

    // POST /api/1/target/deploy-all
    deployAll: async () => {
      await delay(2000);
      return { status: 200, message: "Deploy all targets triggered" };
    },

    // POST /api/1/target/unlock/{env}/{site_name}
    unlockTarget: async (env: Environment, siteName: string) => {
      await delay(800);
      return { status: 200, message: `Target ${siteName} unlocked` };
    },

    // POST /api/1/target/recreate/{env}/{site_name}
    recreateIndex: async (env: Environment, siteName: string) => {
      await delay(1200);
      return { status: 200, message: `Search index recreation started for ${siteName}` };
    },
    
    // GET /api/1/monitoring/status
    getStatus: async () => {
      return { status: "UP", version: "3.1.24" };
    }
  },

  engine: {
    // GET /api/1/site/cache/clear
    clearCache: async (siteName: string) => {
      await delay(500);
      return { status: 200, message: `Cache cleared for site ${siteName}` };
    },

    // GET /api/1/site/context/rebuild
    rebuildContext: async (siteName: string) => {
      await delay(3000);
      return { status: 200, message: `Site context rebuild triggered for ${siteName}` };
    },

    // GET /api/1/site/context/graphql/rebuild
    rebuildGraphQL: async (siteName: string) => {
      await delay(2000);
      return { status: 200, message: `GraphQL schema rebuild triggered for ${siteName}` };
    },
    
    // GET /api/1/site/context/destroy
    destroyContext: async (siteName: string) => {
        await delay(1000);
        return { status: 200, message: `Site context destroyed for ${siteName}` };
    },

     // GET /api/1/monitoring/status
     getStatus: async () => {
        return { status: "UP", memory: "2.4GB / 8GB" };
      }
  }
};
