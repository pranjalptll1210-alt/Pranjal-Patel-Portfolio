// Add verified assets and URLs here. Empty values are intentionally not linked.
export const profile = {
  email: "",
  resume: "", // After uploading the public PDF, set to "assets/documents/pranjal-patel-resume.pdf".
  photo: "", // e.g. assets/images/pranjal-patel.webp
  github: "https://github.com/pranjalptll1210-alt",
  linkedin: "https://www.linkedin.com/in/pranjal-jp-patel/",
};
export const evidence = {
  "it-asset-tracker": { screenshot: "", video: "", github: "", live: "" },
  offhour: { screenshot: "", video: "", github: "", live: "" },
  "thrill-pass": {
    screenshot: "",
    mobileScreenshot: "",
    video: "",
    github: "",
    live: "",
  },
  "njit-campus-needs": { screenshot: "", video: "", github: "", live: "" },
  baketrack: { screenshot: "", video: "", github: "", live: "" },
  uniwell: { screenshot: "", video: "", github: "", live: "" },
};
// Shared scores and remote analytics are deliberately disabled in this release.
// See docs/SUPABASE.md before adding a separately authenticated backend.

// Optional verified evidence per project:
// gallery: [{src: "assets/evidence/offhour/desktop.webp", alt: "Actual storefront", caption: "Desktop storefront"}]
// artifacts: [{kind: "code", src: "assets/evidence/it-asset-tracker/queries.sql", label: "Oracle SQL queries"},
//             {kind: "download", src: "assets/evidence/it-asset-tracker/dashboard.xlsx", label: "Excel dashboard"},
//             {kind: "video", src: "assets/evidence/it-asset-tracker/demo.mp4", captions: "assets/evidence/it-asset-tracker/demo.vtt", label: "Recorded demo"}]
// sections: [{title: "My role", text: "Verified contribution details"}]
// Empty or failed image/code/video assets remain hidden. Never place illustrative artwork in evidence fields.
