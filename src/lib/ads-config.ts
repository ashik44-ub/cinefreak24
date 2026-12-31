// Adsterra unit config for cinefreak24.vercel.app
// Website ID 6185651 (Approved). Empty string = that slot renders nothing.

export const ADS = {
  // Banner 728x90 (header, below nav). Unit ID 33211511.
  headerBanner: { key: "b4a67c4daf0d4ff37eb5f9d43cbd9d6c", width: 728, height: 90 },
  // Banner 468x60 (above footer). Unit ID 33211509.
  footerBanner: { key: "70cf72fecc4c2b8a1ff9cfd0a5c7a3c1", width: 468, height: 60 },
  // Banner 300x250 (movie detail page). Unit ID 33211510.
  movieBanner: { key: "5b8ebfd1b8aa6e3e3f0b09b37eaa2a05", width: 300, height: 250 },
  // Native Banner (home + browse). Unit ID 33211508.
  native: {
    scriptSrc: "https://bancadeltempoidea.org/21/6005e3d2c53c31737b86e36ba9d96621",
    containerId: "container-6005e3d2c53c31737b86e36ba9d96621",
  },
  // Popunder (unit ID 32163625) + Social Bar (unit ID 32163626).
  // Exact srcs copied via Adsterra COPY CODE (2026-12-31).
  popunderSrc: "", // DISABLED 2026-12-31: served adult dating ads, owner rejected
  socialBarSrc: "", // DISABLED 2026-12-31: served adult dating ads, owner rejected
};
