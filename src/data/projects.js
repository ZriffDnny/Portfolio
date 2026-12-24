import baglock from "../Assets/Projects/baglock.svg";
import bookstore from "../Assets/Projects/bookstore.webp";
import bestinet from "../Assets/Projects/bestinet.svg";
import lega from "../Assets/Projects/lega.svg";
import { mytaxScreens, silentSupportScreens, halalSajiScreens, movieGenreScreens } from "./screenshots";

// Single source of truth for the project list. Copy lives in the locale
// files as projects.<id>_title and projects.<id>_desc.
//
// Phone shots come from the screenshot registry (data/screenshots.js), so a
// card's image is the same fingerprinted file the case study shows and
// PhoneFrame finds its 300px rendition through srcSetFor().
//
// imgKind: "phone" renders the image inside a PhoneFrame (portrait shots).
// imgFit:  "cover" for card art drawn at 16:10, "contain" for mockup PNGs.
// coursework: "fyp" or "team" labels university work (projects.<kind>Badge).
// inDevelopment: a personal app not released yet (projects.inDevelopmentBadge,
// shown in place of the personal badge).
// liveLink: a hosted demo, offered beside the case study or code link
// (projects.tryLive).
export const projects = [
  {
    id: "mytax",
    category: "mobile",
    // Not mytaxScreens[1]: the Home hero's centre phone shows that one, and
    // below 900px it is the only hero phone, right above this card.
    img: mytaxScreens[2],
    imgKind: "phone",
    featured: true,
    production: true,
    caseStudy: "/mytax",
    tags: ["Flutter", "Dart", "Provider", "Firebase", "HMS"],
  },
  {
    // Private repository and not on Google Play yet, so the card says so and
    // shows "No public repo". Card art until release screenshots exist.
    id: "lega",
    category: "mobile",
    img: lega,
    imgFit: "cover",
    personal: true,
    inDevelopment: true,
    tags: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "ML Kit"],
  },
  {
    id: "silentsupport",
    category: "mobile",
    img: silentSupportScreens[0],
    imgKind: "phone",
    personal: true,
    caseStudy: "/silent-support",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "Groq"],
    ghLink: "https://github.com/ZriffDnny/Silent-Support-App",
  },
  {
    // Private repository, so the card shows "No public repo".
    id: "halalsaji",
    category: "mobile",
    img: halalSajiScreens[0],
    imgKind: "phone",
    personal: true,
    tags: ["Flutter", "Dart", "Provider", "Firestore", "Geolocator"],
  },
  {
    // A 2026 project; link only this repository.
    id: "moviegenre",
    category: "mobile",
    img: movieGenreScreens[0],
    imgKind: "phone",
    personal: true,
    caseStudy: "/movie-genre-predictor",
    tags: ["Flutter", "Dart", "Python", "scikit-learn", "NLP"],
    ghLink: "https://github.com/ZriffDnny/movie-genre-predictor",
    liveLink: "https://zriffdnny.github.io/movie-genre-predictor/",
  },
  {
    id: "bestinet",
    category: "mobile",
    img: bestinet,
    imgFit: "cover",
    proprietary: true,
    caseStudy: "/bestinet",
    tags: ["Flutter", "Dart", "GetX", "TOTP", "Secure storage"],
  },
  {
    id: "baglock",
    category: "embedded",
    img: baglock,
    coursework: "fyp",
    caseStudy: "/baglock",
    tags: ["C++", "Arduino", "Fingerprint Sensor", "GPS", "GSM"],
    ghLink: "https://github.com/ZriffDnny/Anti-theft-fingerprint-baglock",
  },
  {
    id: "bookstore",
    category: "web",
    img: bookstore,
    imgFit: "contain",
    coursework: "team",
    tags: ["PHP", "HTML", "MySQL"],
  },
];

export const filters = ["all", "web", "mobile", "embedded"];

// Shown in the "Selected work" section on the home page, in this order.
export const selectedForHome = ["mytax", "silentsupport", "bestinet"];

export const byId = (id) => projects.find((p) => p.id === id);
