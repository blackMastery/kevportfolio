/** A screenshot of a published app, self-hosted under /img/portfolio/mobile. */
export interface MobileAppScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** One installable app — a project can ship several (e.g. a rider and a driver app). */
export interface MobileAppListing {
  name: string;
  /** Who the app is for, e.g. "For riders". */
  audience: string;
  icon: string;
  /** schema.org applicationCategory, e.g. "TravelApplication". */
  applicationCategory: string;
  appStoreUrl?: string;
  googlePlayUrl?: string;
  screenshots: MobileAppScreenshot[];
}

export interface MobileProjectHighlight {
  title: string;
  body: string;
}

export interface MobileProject {
  /** Unique id. Doubles as the in-page anchor on /portfolio/mobile-apps. */
  id: string;
  name: string;
  /** Project type shown above the name, e.g. "Ride-hailing platform". */
  category: string;
  tagline: string;
  overview: string[];
  highlights: MobileProjectHighlight[];
  apps: MobileAppListing[];
  /** Year the first app went live on the stores. */
  year: string;
  /**
   * Technology chips. Left unset until confirmed — when unset the
   * "Built with" row is omitted rather than guessed.
   */
  stack?: string[];
}

export const MOBILE_APPS_PATH = "/portfolio/mobile-apps";

const SHOT_WIDTH = 400;
const SHOT_HEIGHT = 868;

function shots(slug: string, alts: string[]): MobileAppScreenshot[] {
  return alts.map((alt, index) => ({
    src: `/img/portfolio/mobile/${slug}-shot-${index + 1}.webp`,
    alt,
    width: SHOT_WIDTH,
    height: SHOT_HEIGHT,
  }));
}

export const mobileProjects: MobileProject[] = [
  {
    id: "links-592",
    name: "Links 592",
    category: "Ride-hailing platform",
    tagline:
      "A two-sided ride-hailing platform for Georgetown, with a rider app and a driver app on a flat monthly subscription.",
    overview: [
      "Links 592 connects riders in Georgetown, Guyana with verified professional drivers. Instead of taking a commission on every trip, the platform runs on subscriptions: riders pay a fixed monthly price for unlimited ride requests, and drivers keep everything their riders pay them.",
      "That meant two separate apps sharing one live backend. Riders request a trip, watch their driver approach on the map and settle the fare directly. Drivers see the request, accept it and navigate to the pickup. Both apps carry KYC verification, ratings and trip history, because trust is the product.",
    ],
    highlights: [
      {
        title: "Real-time matching and tracking",
        body: "Riders see nearby drivers, request a trip and follow the driver to the pickup live on the map, with an estimated wait time while the request is open.",
      },
      {
        title: "Separate rider and driver apps",
        body: "Two apps built for two jobs: booking and tracking for riders, trip requests, navigation and history for drivers.",
      },
      {
        title: "Multi-stop trips and saved places",
        body: "Riders add extra stops, type an address or drop a pin, and save places like Home and Work for one-tap booking.",
      },
      {
        title: "Safety tools",
        body: "KYC-verified profiles on both sides, in-trip location sharing with emergency contacts, an SOS button and ratings after every trip.",
      },
      {
        title: "Subscription model with local payments",
        body: "A three-day free trial and monthly plans, with MMG mobile money and cash supported, and no surge pricing.",
      },
      {
        title: "Trip history and receipts",
        body: "Accepted, completed and cancelled trips grouped in one place, with digital receipts for riders and drivers.",
      },
    ],
    apps: [
      {
        name: "Links 592 Riders",
        audience: "For riders",
        icon: "/img/portfolio/mobile/links592-riders-icon.webp",
        applicationCategory: "TravelApplication",
        appStoreUrl: "https://apps.apple.com/app/links-592-riders/id6757964336",
        screenshots: shots("links592-riders", [
          "Links 592 Riders searching for a nearby driver",
          "Links 592 Riders showing the driver on the way on a map of Georgetown",
          "Links 592 Riders adding multiple stops to a trip",
          "Links 592 Riders trip map with the SOS safety button",
        ]),
      },
      {
        name: "Links 592 Driver",
        audience: "For drivers",
        icon: "/img/portfolio/mobile/links592-driver-icon.webp",
        applicationCategory: "TravelApplication",
        appStoreUrl: "https://apps.apple.com/app/links-592-driver/id6757954583",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.darian.kevon.linksdriver",
        screenshots: shots("links592-driver", [
          "Links 592 Driver home screen with an accepted trip request",
          "Links 592 Driver map with the route to the pickup in Georgetown",
          "Links 592 Driver ride history with accepted, completed and cancelled trips",
        ]),
      },
    ],
    year: "2026",
  },
  {
    id: "smartwastegy",
    name: "SmartWasteGY",
    category: "Waste management app",
    tagline:
      "Garbage pickup, bin cleaning and septic services in one app, with barcode-confirmed collections.",
    overview: [
      "SmartWasteGY is a waste management app for households in Guyana. Residents schedule garbage collection, request bin cleaning and book septic tank services from their phone instead of phoning around and waiting.",
      "Every bin carries a tag that collectors scan at the kerb, so a pickup is confirmed the moment it happens and the household is notified straight away. Payment status is tracked in the app, so customers always know whether they are outstanding, pending or cleared.",
    ],
    highlights: [
      {
        title: "Scheduled pickups",
        body: "Households choose a weekly, biweekly, monthly or on-request collection schedule for each of their bins.",
      },
      {
        title: "Barcode-confirmed collection",
        body: "Collectors scan each bin's tag at pickup, confirming the collection instantly and creating a record of it.",
      },
      {
        title: "Multiple bins per account",
        body: "Register and track several bins, each with its own location and request status.",
      },
      {
        title: "Notifications and WhatsApp updates",
        body: "Pickup confirmations, reminders and service notices are sent as they happen.",
      },
      {
        title: "MMG and cash payments",
        body: "Customers pay with MMG mobile money or cash on pickup, with payment status tracked as Outstanding, Pending or Cleared.",
      },
      {
        title: "Bin cleaning and septic services",
        body: "Extra services booked in the same app, beyond regular garbage collection.",
      },
    ],
    apps: [
      {
        name: "SmartWasteGY",
        audience: "For households",
        icon: "/img/portfolio/mobile/smartwastegy-icon.webp",
        applicationCategory: "UtilitiesApplication",
        appStoreUrl: "https://apps.apple.com/app/smartwastegy/id6747933408",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.kevon.smartwaste.dev",
        screenshots: shots("smartwastegy", [
          "SmartWasteGY welcome screen",
          "SmartWasteGY home screen showing active bins and payment method",
          "SmartWasteGY pickup confirmation with MMG and cash payment",
          "SmartWasteGY list of registered bins and pending requests",
        ]),
      },
    ],
    year: "2025",
  },
];

/** Every published app across all mobile projects. */
export const mobileAppListings = mobileProjects.flatMap((project) =>
  project.apps.map((app) => ({ project, app }))
);

/** Anchor link to a project on the mobile apps page. */
export function mobileProjectPath(project: Pick<MobileProject, "id">) {
  return `${MOBILE_APPS_PATH}#${project.id}`;
}
