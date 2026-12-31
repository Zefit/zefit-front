export const publicPages = [
  "/",
  "/en",
  "/content/ai_platform/NeuroFIT",
  "/en/content/ai_platform/NeuroFIT",
  "/content/ai_platform/AcuteFIT",
  "/en/content/ai_platform/AcuteFIT",
  "/content/biofoundry",
  "/en/content/biofoundry",
  "/content/company",
  "/en/content/company",
  "/content/zebrafish",
  "/en/content/zebrafish",
  "/content/history",
  "/en/content/history",
  "/content/contact",
  "/en/content/contact",
  "/requests",
  "/en/requests",
  "/status",
  "/en/status",
  "/content/privacy",
  "/en/content/privacy",
  "/content/provision",
  "/en/content/provision",
  "/notice",
  "/en/notice",
  "/news",
  "/en/news",
  "/content/service/Overview",
  "/en/content/service/Overview",
  "/content/service/CNS_FIT",
  "/en/content/service/CNS_FIT",
  "/content/service/Meta_FIT",
  "/en/content/service/Meta_FIT",
  "/content/service/Onco_FIT",
  "/en/content/service/Onco_FIT",
  "/content/service/Gene_FIT",
  "/en/content/service/Gene_FIT",
  "/content/service/Tox_FIT",
  "/en/content/service/Tox_FIT",
  "/content/lab_dx",
  "/en/content/lab_dx",
  "/content/foundry",
  "/en/content/foundry"
].map(source=>({source,destination:source.startsWith("/en")?"/zefit-en.html":"/zefit-web.html"}));
export const legacyRedirects = [
  {
    "source": "/content/ai_platform/Pro_FIT",
    "destination": "/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/content/ai_platform/Re_FIT",
    "destination": "/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/content/ai_platform/open_innovation",
    "destination": "/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/content/development/Pro_FIT",
    "destination": "/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/content/development/Re_FIT",
    "destination": "/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/content/development/open_innovation",
    "destination": "/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/news/:id",
    "destination": "/news",
    "permanent": false
  },
  {
    "source": "/notice/:id",
    "destination": "/notice",
    "permanent": false
  },
  {
    "source": "/en/content/ai_platform/Pro_FIT",
    "destination": "/en/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/en/content/ai_platform/Re_FIT",
    "destination": "/en/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/en/content/ai_platform/open_innovation",
    "destination": "/en/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/en/content/development/Pro_FIT",
    "destination": "/en/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/en/content/development/Re_FIT",
    "destination": "/en/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/en/content/development/open_innovation",
    "destination": "/en/content/biofoundry",
    "permanent": false
  },
  {
    "source": "/en/news/:id",
    "destination": "/en/news",
    "permanent": false
  },
  {
    "source": "/en/notice/:id",
    "destination": "/en/notice",
    "permanent": false
  }
];
