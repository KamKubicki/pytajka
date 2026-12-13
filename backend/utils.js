const { networkInterfaces } = require('os');

function getLocalIP() {
  if (process.env.HOST_IP) return process.env.HOST_IP;

  const nets = networkInterfaces();
  // Prefer Wi-Fi/Ethernet over VPN and virtual interfaces
  const names = Object.keys(nets).sort((a, b) => /^(en|eth|wlan)/.test(b) - /^(en|eth|wlan)/.test(a));

  for (const name of names) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

// Private LAN ranges used for local dev play (phones/TVs joining over home Wi-Fi).
function isLanIP(host) {
  if (!host) return false;
  return (
    /^192\.168\.\d+\.\d+$/.test(host) ||
    /^10\.\d+\.\d+\.\d+$/.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(host)
  );
}

// True when a request's Host header refers to this machine on the local network
// (localhost, 127.0.0.1, or the machine's own LAN IP / any private LAN IP), as
// opposed to a real public hostname reached through a reverse proxy / tunnel.
function isLocalOrLanHost(hostname) {
  if (!hostname) return false;
  if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
  if (isLanIP(hostname)) return true;
  if (hostname === getLocalIP()) return true;
  return false;
}

module.exports = { getLocalIP, isLanIP, isLocalOrLanHost };