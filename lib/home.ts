import { liveSales, productIdentity, site } from "./site";

export const helpTasks = {
  title: "What are you trying to do?",
  introduction: "Start with the question on your mind. We’ll take you straight to the steps, including the options already on your Mac.",
  items: [
    {
      label: "I copied something earlier. Can I get it back?",
      description: "Check what was saved, and what a history tool can’t recover.",
      href: "/guides/clipboard-history-on-mac#recover-earlier-copy",
    },
    {
      label: "How do I attach files from different folders?",
      description: "Gather an email’s attachments without one long drag.",
      href: "/guides/move-files-between-mac-apps#collect-files-from-folders",
    },
    {
      label: "Can I save the replies I keep typing?",
      description: "Write a snippet, edit it later and reuse it with copy and paste.",
      href: "/guides/save-reusable-replies-on-mac#create-a-reply",
    },
    {
      label: "Can I keep saved replies off iCloud?",
      description: "Choose local storage in Notes or Kopy, with the limits explained.",
      href: "/guides/save-reusable-replies-on-mac#keep-replies-local",
    },
    {
      label: "Which Mac clipboard or shelf app fits my work?",
      description: "Compare the options by task, including tools you can download today.",
      href: "/guides/clipboard-manager-vs-file-shelf-mac",
    },
  ],
};

export const home = {
  availability: liveSales ? "Made for Mac. Ready when you are." : "Made for Mac. Coming soon.",
  title: ["Keep it close.", "Keep going."],
  description:
    "A clipboard manager and file shelf for Mac. Find earlier copies, save the words you reuse, and set files down while you switch apps. Your useful things, kept close.",
  note: `${liveSales ? "" : "Planned "}${site.price} USD, paid once. No account. No subscription.`,
  shortcutCaption: "Your shelf, one shortcut away.",
  featuresLabel: "The little things, handled",
  featuresTitle: ["A place for everything", "between apps."],
  featuresIntroduction:
    "Kopy sits at the edge of your screen, ready for the small handoffs that fill your day.",
  workflowLabel: "A simple handoff",
  workflowTitle: ["Set it down.", "Pick it up elsewhere."],
  workflowSteps: [
    {
      title: "Bring it to the edge.",
      text: "Drop a Finder file or image onto the shelf.",
    },
    {
      title: "Find your next window.",
      text: "Your shelf stays within reach as you switch apps.",
    },
    {
      title: "Take it with you.",
      text: "Drag files and images out, or copy and paste saved text.",
    },
  ],
  detailCaption: "Preview the details. Move just what you need.",
  privacyTitle: ["Useful things.", "Kept on your Mac."],
  privacy:
    "Your clipboard history is encrypted locally. No cloud sync, no account to create, and no advertising SDK. Licence checks and the image downloads you request are explained in our privacy policy.",
  faqLabel: "Before you get Kopy",
  faqTitle: "A few useful details.",
  faqs: [
    {
      question: "What is Kopy for Mac?",
      answer: productIdentity,
    },
    {
      question: "Which Kopy is this?",
      answer: `This is Kopy by Karthik Nadar, the clipboard manager and file shelf at kopy.live. Other apps with a similar name are separate products. ${liveSales ? "Use this site’s purchase page for our download and activation instructions." : "Our Kopy is in prelaunch. We have not published a public signed installer or an App Store listing; a listing for another developer’s Kopy does not mean this app has launched."}`,
    },
    {
      question: "Can I download Kopy today?",
      answer:
        liveSales ? "Yes. Download Kopy from the purchase page and activate it with the licence key delivered by Dodo Payments after purchase. Requires macOS 14 or later." : "Not yet. This is a prelaunch preview. Signing and final release checks are still pending. The test checkout is for integration testing, not a live purchase.",
    },
    {
      question: "Is it a subscription?",
      answer:
        `No. The ${liveSales ? "" : "planned "}direct-download price is $2.99 USD, paid once, with applicable taxes shown at checkout. One active Mac, transferable by deactivating the old installation.`,
    },
    {
      question: "Do I need an account?",
      answer:
        "No. A direct purchase delivers a licence by email. Paste the key into the app to activate it. The Mac App Store version uses Apple’s purchase mechanism.",
    },
    {
      question: "Can I drag saved text into another app?",
      answer:
        "Saved text uses copy and paste. File and image cards can be dragged to compatible destinations. The Store build copies a selected card for manual Command-V; the direct build also offers optional automatic paste.",
    },
    {
      question: "What if I delete something by mistake?",
      answer:
        "Kopy keeps the last 20 manual delete or clear actions for Undo, including after relaunch. This is bounded recovery, not a backup service. Pins and notes protect items from automatic cleanup and bulk clearing.",
    },
  ],
  closingTitle: "A little more room to think.",
  closing: "Kopy for macOS 14 and later. No account required.",
};

export const features = [
  {
    title: "Set files down for a moment.",
    text: "Drop files onto the edge shelf, group them into a stack, then drag them into the next app.",
    symbol: "shelf",
  },
  {
    title: "Find the thing you copied.",
    text: "Search saved text, links, images and file references. Filter by kind or time, and keep useful items pinned.",
    symbol: "search",
    guide: {
      label: "See how clipboard history works",
      href: "/guides/clipboard-history-on-mac",
    },
  },
  {
    title: "Keep the words you reuse.",
    text: "Write and edit text snippets, add a note, and find them again without hunting through documents.",
    symbol: "text",
    guide: {
      label: "Save and edit reusable replies",
      href: "/guides/save-reusable-replies-on-mac",
    },
  },
  {
    title: "An undo you can come back to.",
    text: "Recover the last 20 manual delete or clear actions, even after quitting Kopy and restarting your Mac.",
    symbol: "undo",
  },
] satisfies {
  title: string;
  text: string;
  symbol: "shelf" | "search" | "text" | "undo";
  guide?: { label: string; href: string };
}[];

export const comparison = {
  label: "Kopy vs. Spotlight Clipboard",
  title: "Why Kopy if your Mac has clipboard history?",
  introduction:
    "Spotlight gives you a history of what you copied. Kopy gives you a shelf for what you’re working on: files to move, snippets to reuse and useful items to keep close.",
  spotlightSummary: "Find something you copied.",
  kopySummary: "Collect, organise and reuse it.",
  rows: [
    {
      task: "Find a recent copy",
      spotlight: "Search recent copies",
      kopy: "Search history by content, kind or time",
    },
    {
      task: "Move files between apps",
      spotlight: "Copy and paste",
      kopy: "Collect files on the edge, group into stacks and drag into the next app",
    },
    {
      task: "Reuse your words",
      spotlight: "Copy a previous item",
      kopy: "Create, edit and pin reusable text snippets",
    },
    {
      task: "Keep things organised",
      spotlight: "Search the history",
      kopy: "Pin important items, add notes and group files",
    },
    {
      task: "Recover a manual clear",
      spotlight: "No restore action documented",
      kopy: "Undo the last 20 delete or clear actions, even after restart",
    },
    {
      task: "Price and macOS",
      spotlight: "Included with macOS 26 and later",
      kopy: `macOS 14 and later. ${liveSales ? "$2.99" : "Planned $2.99"}, once.`,
    },
  ],
  note: "Comparing Spotlight’s Clipboard view with Kopy’s current build, checked November 21, 2026. Apple’s column follows its published Clipboard guide; undocumented controls are not claims about every macOS app. Kopy’s recovery is bounded, and file references still depend on their originals.",
  conclusion:
    "Build a stack of files for an email. Pin a reply you use every day. Switch windows without gathering everything again.",
  takeawayTitle: "Make the next handoff easier.",
  source: {
    label: "Apple’s Clipboard guide",
    href: "https://support.apple.com/guide/mac-help/mchl40d5b86b/mac",
  },
};
