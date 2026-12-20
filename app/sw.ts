import { defaultCache } from "@serwist/next/worker";
import { Serwist } from "serwist";

declare const self: ServiceWorkerGlobalScope & {__SW_MANIFEST: any};
const sw = new Serwist({ precacheEntries: self.__SW_MANIFEST, runtimeCaching: defaultCache });
sw.addEventListeners();