import gatekeeper from "../projects/the-gatekeeper/05-inbox.webp";
import tunnels from "../projects/cloudflared-tunnel-gui/tunnels.webp";
import settings from "../projects/cloudflared-tunnel-gui/settings.webp";
import sealpost from "../projects/sealpost/04-share-page.webp";
import linkbit from "../projects/linkbit/01-dashboard.webp";
import ukas from "../projects/thisara-ukas/1795166571020.jpg";
import flixer from "../projects/flixer/thumbnail.webp";
import track from "../projects/track-n-go/1795166872160.jpg";
import deskshop from "../projects/deskshop/1795156151224.jpg";

export const socials = {
  GitHub: "https://github.com/matheeshapathirana",
  LinkedIn: "https://www.linkedin.com/in/matheesha-pathirana",
  X: "https://x.com/matheesha_pathi",
  Discord: "https://discord.com/users/975373598778875924",
  Reddit: "https://www.reddit.com/user/matheesha-pathirana",
  Facebook: "https://www.facebook.com/profile.php?id=100071367609736",
};

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags?: string[];
  action?: string;
  href?: string;
  image?: string;
  alt?: string;
  mockup?: boolean;
  detailImage?: string;
}

export const projects: Project[] = [
  {
    title: "The Gatekeeper", subtitle: "Phishing awareness desk-simulator game",
    description: "Players are the new cyber-safety officer at a fictional company. Emails arrive on a simulated desktop in real time, and each one gets checked, let through or reported, with an explanation of the warning signs.",
    tags: ["React", "TypeScript", "Security"], action: "Play the live demo ↗",
    href: "https://gatekeeper.matheeshapathirana.dev", image: gatekeeper, alt: "The Gatekeeper simulated desktop and email inbox",
  },
  {
    title: "Cloudflared Tunnel GUI", subtitle: "Windows desktop app",
    description: "Manage Cloudflare Tunnels without a terminal. Quick, remote and local tunnels sit in one list with live status and logs, plus DNS routing, ingress editing and Windows services.",
    tags: ["Electron", "React", "TypeScript"], action: "View on GitHub ↗",
    href: socials.GitHub + "/cloudflared-tunnel-gui", image: tunnels, alt: "Cloudflared Tunnel GUI tunnel list", detailImage: settings,
  },
  {
    title: "Sealpost", subtitle: "End-to-end encrypted file sharing",
    description: "Files are encrypted in the browser before upload, so the server only ever stores ciphertext. The key lives in the share link and never reaches the server, and links expire on their own.",
    tags: ["Workers", "R2", "D1"], action: "Live demo ↗", href: "https://sealpost.matheeshapathirana.dev",
    image: sealpost, alt: "Sealpost encrypted file-sharing page",
  },
  {
    title: "Linkbit", subtitle: "URL shortener & click analytics",
    description: "Create short links, track clicks and see geographic and traffic insights from a dashboard. An Express REST API on Prisma and PostgreSQL with JWT and Google sign-in, and a React front end.",
    tags: ["Express", "Prisma", "PostgreSQL"], action: "Live demo ↗", href: "https://linkbit.matheeshapathirana.dev",
    image: linkbit, alt: "Linkbit dashboard showing recent link traffic",
  },
  {
    title: "Flixer", subtitle: "Android movie & TV discovery app",
    description: "A native Android app for finding movies and TV shows, checking their details and keeping a personal watchlist. Four of us built it for a Human Computer Interaction module.",
    tags: ["Java", "Android"], action: "View on GitHub ↗", href: socials.GitHub + "/Flixer",
    image: flixer, alt: "Flixer movie details and search screens on Android", mockup: true,
  },
  {
    title: "Track n Go", subtitle: "Logistics management system",
    description: "A Java Swing system for a transport company, built by a team of eight. I wrote the shipment-tracking module (live location, ETA and delays), was the main contributor and handled integration.",
    tags: ["Java", "Swing", "MySQL"], action: "View on GitHub ↗", href: socials.GitHub + "/track-n-go",
    image: track, alt: "Track n Go shipment tracking tab",
  },
  {
    title: "DeskShop", subtitle: "Online stationery store",
    description: "Customers register, browse by category, read reviews, manage a cart and wishlist and track orders. An admin dashboard lets staff manage products, users, orders, reviews and inquiries.",
    tags: ["PHP", "MySQL", "CSS"], action: "Live demo ↗", href: "https://deskshop.matheeshapathirana.dev",
    image: deskshop, alt: "DeskShop online stationery storefront",
  },
  {
    title: "Thisara Ukas", subtitle: "Pawn shop management system · team project",
    description: "Item intake, customer records, search, task management and automatic interest calculation for a gold-loan business. Built by a team of six and used by a live business.",
    tags: ["React", "TypeScript"], image: ukas, alt: "Thisara Ukas list of pawned gold items",
  },
];
