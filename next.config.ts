import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// Allow the dev server's own LAN addresses, including after a DHCP change.
const lanHosts = Object.values(networkInterfaces())
  .flat()
  .flatMap((nic) =>
    nic?.family === "IPv4" &&
    !nic.internal &&
    /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(nic.address)
      ? [nic.address]
      : [],
  );

const config: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["127.0.0.1", ...lanHosts],
};
export default config;
