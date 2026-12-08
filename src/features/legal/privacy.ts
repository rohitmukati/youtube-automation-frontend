import { siteConfig } from "@/config/site";
import type { LegalSection } from "@/features/legal/types";

const name = siteConfig.name;

export const privacySections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    blocks: [
      {
        type: "p",
        text: `This Privacy Policy explains what information ${name} ("we", "us") collects when you use our website and service, how we use it, and the choices you have. ${name} helps you publish videos to the YouTube channels you manage, and shows you analytics and AI-generated insights about those channels. By using the service you agree to the practices described here.`,
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    blocks: [
      { type: "p", text: "We collect only what is needed to provide the service." },
      {
        type: "ul",
        items: [
          "Account information: your name, email address, an optional phone number, and your password. Passwords are never stored in plain text.",
          "Content you upload: videos and images you add to Storage, along with their file names, sizes, types and any tags you add.",
          "Upload details: the titles, descriptions, tags, categories, privacy settings, schedules and results of the uploads you start, including per-channel status and error messages.",
          "AI reports: the reports you generate in the app, and the settings you chose for them (for example the channel, period and language).",
          "Technical information: basic request logs such as IP address, browser type and timestamps, used for security, abuse prevention and troubleshooting.",
        ],
      },
      {
        type: "p",
        text: "When you connect a YouTube channel we also receive the Google and YouTube data described in the section “Google and YouTube user data” below.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    blocks: [
      {
        type: "ul",
        items: [
          "To create and secure your account, including sending verification codes for password resets.",
          "To connect your YouTube channels and to upload the videos you choose to the channels you select.",
          "To show you analytics about your own channels and videos, and to generate AI reports when you ask for them.",
          "To store your media and show you upload history, progress and results.",
          "To enforce usage limits, prevent abuse and keep the service reliable.",
          "To respond to support requests and to meet legal obligations.",
        ],
      },
      {
        type: "p",
        text: "We do not sell your personal information, and we do not use it for advertising.",
      },
    ],
  },
  {
    id: "google-user-data",
    title: "Google and YouTube user data",
    blocks: [
      {
        type: "p",
        text: `${name}'s use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.`,
      },
      {
        type: "p",
        text: "When you connect a YouTube account, Google asks you to approve the permissions below. We use each permission only for the purpose described.",
      },
      {
        type: "ul",
        items: [
          "Your Google account email address and basic sign-in identity (userinfo.email, openid): to show which Google account a channel belongs to.",
          "Upload videos and manage thumbnails (youtube.upload): to publish the videos you choose, with the details you enter, to the channels you select. We upload nothing unless you start an upload.",
          "View your YouTube account (youtube.readonly): to read your channel ID, title and picture, and your channel's list of videos with their details and statistics.",
          "View YouTube Analytics reports (yt-analytics.readonly): to read reports for your own channels, such as views, watch time, subscribers, audience and traffic sources, and to show them in the analytics pages.",
          "Read comments on your videos (youtube.force-ssl): to show the comments on your own videos and to find themes in them for AI insights. We only read comments. We do not post, reply to, edit, moderate or delete comments.",
        ],
      },
      {
        type: "p",
        text: "Google and YouTube data we receive and store includes: the Google account email, your channel ID, title and picture, channel and video statistics, video titles, descriptions and publish dates, analytics figures, and the OAuth tokens Google issues so we can act on your behalf. Comment text is read only when you open comments or ask for an AI report, and is kept only in short-lived caches.",
      },
      {
        type: "ul",
        items: [
          "We use Google user data only to provide and improve the user-facing features you see in the app.",
          "We do not sell Google user data, and we do not use it for advertising, including personalised, retargeted or interest-based advertising.",
          "We do not transfer Google user data to others except as needed to provide the service (see “How we share information”), to comply with law, or as part of a merger or sale with notice to you.",
          "We do not allow humans to read Google user data unless you give consent for specific data, it is necessary for security or to investigate abuse, it is needed to comply with law, or the data is aggregated and used for internal operations.",
          "We do not use Google user data to develop, improve or train generalised AI or machine-learning models.",
          "OAuth tokens are stored encrypted. You can revoke our access at any time from your Google Account permissions page (https://myaccount.google.com/permissions) or by disconnecting the account inside the app.",
        ],
      },
      {
        type: "p",
        text: "Our service also uses YouTube API Services. By using it you agree to be bound by the YouTube Terms of Service (https://www.youtube.com/t/terms) and the Google Privacy Policy (https://policies.google.com/privacy).",
      },
    ],
  },
  {
    id: "ai-insights",
    title: "AI insights",
    blocks: [
      {
        type: "p",
        text: "The app can generate AI reports about your channels, such as content analysis, a publishing schedule and a content plan. A report is created only when you ask for it.",
      },
      {
        type: "ul",
        items: [
          "To create a report, we send a summary of the channel or video you selected to Google's Gemini API: channel name, channel and video statistics, video titles and descriptions, analytics figures, and the text of a limited number of public comments on your videos.",
          "That data is used only to produce the report shown to you. It is not used to train AI models, and it is not used for advertising.",
          "The finished report is saved in your account so you can open it again. It is removed when you delete your data (see “Retention and deletion”).",
          "AI reports are suggestions generated automatically. They can be inaccurate or incomplete, so please check them before you act on them.",
        ],
      },
    ],
  },
  {
    id: "sharing",
    title: "How we share information",
    blocks: [
      { type: "p", text: "We share information only in these situations:" },
      {
        type: "ul",
        items: [
          "With Google and YouTube, to authenticate your accounts, to upload the content you ask us to publish, and to read the channel data you authorised.",
          "With Google's Gemini API, to generate the AI reports you request, as described above.",
          "With service providers that host our infrastructure and process data only on our instructions: Amazon Web Services (application hosting), Supabase (database), Cloudflare (file storage) and an email delivery provider (verification and password-reset emails).",
          "When required by law, or to protect the rights, safety and security of our users or the public.",
        ],
      },
      {
        type: "p",
        text: "Our servers are located in Australia, and our providers may process data in other countries where they operate. By using the service you understand your information may be transferred to and processed in those countries.",
      },
    ],
  },
  {
    id: "retention",
    title: "Retention and deletion",
    blocks: [
      {
        type: "ul",
        items: [
          "Files in Storage remain until you delete them. Deleting a file removes it from your library.",
          "When you disconnect a YouTube account in the app, we revoke our access with Google, delete the stored OAuth tokens for that account and stop accessing the channel.",
          "After you disconnect, channel details, analytics data that was already synced, AI reports and upload history for that channel are kept so you can review them or reconnect the channel, until you ask us to delete them.",
          "Temporary copies of analytics responses and comments are cached for a few hours up to a few days and then expire automatically.",
          "You can ask us at any time to delete your account and all associated data, including Google user data. Email us at the address below from the email address on your account. We will delete the data within 30 days, except where the law requires us to keep something.",
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    blocks: [
      {
        type: "p",
        text: "We protect your information with encryption in transit, encrypted storage of OAuth tokens, hashed passwords, short-lived access tokens and access controls on our systems. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    blocks: [
      {
        type: "p",
        text: "We use a single strictly necessary, secure session cookie to keep you signed in, and your browser's local storage to remember preferences such as your theme and sidebar state. We do not use advertising or cross-site tracking cookies.",
      },
    ],
  },
  {
    id: "children",
    title: "Children",
    blocks: [
      {
        type: "p",
        text: "The service is not directed to children under 16, and we do not knowingly collect personal information from them. If you believe a child has provided us with information, please contact us so we can delete it.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    blocks: [
      {
        type: "p",
        text: "Depending on where you live, you may have the right to access, correct, export or delete your personal information, and to object to or restrict certain processing. You can manage your connected accounts and files directly in the app, you can withdraw our access to your Google data at any time, and you can contact us to exercise any other right.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    blocks: [
      {
        type: "p",
        text: "We may update this policy from time to time. When we make material changes we will update the date at the top of this page and, where appropriate, notify you in the app or by email. If we change how we use Google user data, we will ask for your consent again where the law or Google's policies require it.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    blocks: [
      {
        type: "p",
        text: `Questions about this policy or your data, or want your data deleted? Email us at ${siteConfig.supportEmail}.`,
      },
    ],
  },
];
