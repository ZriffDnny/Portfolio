// The Home stats. Labels come from the locale files under stats.<label>.
// All four are MyTax facts that /mytax also states, so change both together.
// The first three are work from 2026.
// appStoreReleases: every 2026 entry in the App Store listing's version
// history. The year is over, so it stays at 18 when /mytax counts on.
// releasesInTenDays: as the 2026 filing season opened.
// defectsFixed: the release live on all three stores since October 2026.
// soleDeveloper: the role, so it changes only if someone else joins.
export const stats = [
  { value: 18, suffix: "", label: "appStoreReleases" },
  { value: 4, suffix: "", label: "releasesInTenDays" },
  { value: 15, suffix: "+", label: "defectsFixed" },
  { value: 1, suffix: "", label: "soleDeveloper" },
];
