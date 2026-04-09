import { configBuilder } from "@core/lib/config";
import { baseEntryPoint } from "@base/site";
import { project1Specific } from "@app/shared";
import { useEnv, useApi } from "@core/lib";

export const config = configBuilder({
  api: {
    async method1(): Promise<string> {
      return "123";
    },

    async method2(name: string): Promise<number> {
      return ("123" + name).length;
    },
  },
  env: {
    x: 1,
    y: "aaa",
    value: process.env.VALUE,
  },
  entryPoint: async () => {
    const { base } = await baseEntryPoint();

    const env = useEnv();
    const api = useApi();
    project1Specific();
    console.log("project 1 -site entrypoint", base, env);
    console.log("api call", await api.method2(env.y));
  },
});
