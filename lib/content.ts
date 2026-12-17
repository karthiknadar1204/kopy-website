import { home, features, comparison, helpTasks } from "./home";
import { liveSales, productAvailability, productIdentity, site } from "./site";
import { demoDisclosure } from "./demo";
import { clipboardManagerVsFileShelf } from "./guides/clipboard-manager-vs-file-shelf";
export { features } from "./home";

export type ContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string; id?: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: string[] }
  | { kind: "table"; caption: string; headings: [string, string]; rows: [string, string][] }
  | {
      kind: "image";
      src: `/images/${string}`;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }
  | {
      kind: "links";
      links: { label: string; href: string; description: string }[];
    };

export type PublicDocument = {
  path: string;
  title: string;
  description: string;
  updated: string;
  category: "product" | "help" | "guide" | "legal";
  blocks: ContentBlock[];
};

export const documents: PublicDocument[] = [
  {
    path: "/",
    title: "Kopy — Clipboard Manager & File Shelf for Mac",
    description:
      `A clipboard manager for Mac with local history, editable text snippets and a file shelf for switching apps. ${liveSales ? "$2.99 one-time purchase." : "Prelaunch; planned $2.99 one-time purchase."}`,
    updated: "2026-12-17",
    category: "product",
    blocks: [
      { kind: "paragraph", text: home.availability },
      { kind: "paragraph", text: home.title.join(" ") },
      { kind: "paragraph", text: home.description },
      { kind: "paragraph", text: home.note },
      { kind: "heading", text: "Try the interactive demo" },
      {
        kind: "paragraph",
        text:
          "Explore Kopy’s shelf inside an interactive Mac desktop: search, filter, pin, preview, write snippets, or watch files move between Finder and Mail. " +
          demoDisclosure,
      },
      { kind: "heading", text: home.featuresTitle.join(" ") },
      { kind: "paragraph", text: home.featuresIntroduction },
      ...features.flatMap((feature): ContentBlock[] => [
        { kind: "heading", text: feature.title },
        { kind: "paragraph", text: feature.text },
        ...(feature.guide ? [{
          kind: "links" as const,
          links: [{ ...feature.guide, description: "Follow the workflow and check its limits." }],
        }] : []),
      ]),
      { kind: "heading", text: home.workflowTitle.join(" ") },
      {
        kind: "steps",
        items: home.workflowSteps.map((step) => `${step.title} ${step.text}`),
      },
      { kind: "heading", text: comparison.title },
      { kind: "paragraph", text: comparison.introduction },
      {
        kind: "paragraph",
        text: `Spotlight Clipboard: ${comparison.spotlightSummary} Kopy: ${comparison.kopySummary}`,
      },
      ...comparison.rows.map((row): ContentBlock => ({
        kind: "paragraph",
        text: `${row.task}. Spotlight Clipboard: ${row.spotlight}. Kopy: ${row.kopy}.`,
      })),
      { kind: "heading", text: comparison.takeawayTitle },
      { kind: "paragraph", text: comparison.conclusion },
      { kind: "paragraph", text: comparison.note },
      {
        kind: "links",
        links: [
          {
            ...comparison.source,
            description: "Apple’s documented search, copy and clear workflow.",
          },
        ],
      },
      { kind: "heading", text: home.privacyTitle.join(" ") },
      { kind: "paragraph", text: home.privacy },
      { kind: "heading", text: helpTasks.title },
      { kind: "paragraph", text: helpTasks.introduction },
      { kind: "links", links: helpTasks.items },
      { kind: "heading", text: home.faqTitle },
      ...home.faqs.flatMap((faq): ContentBlock[] => [
        { kind: "heading", text: faq.question },
        { kind: "paragraph", text: faq.answer },
      ]),
      { kind: "heading", text: home.closingTitle },
      { kind: "paragraph", text: home.closing },
      {
        kind: "links",
        links: [
          {
            label: "How to see clipboard history on Mac",
            href: "/guides/clipboard-history-on-mac",
            description: "Use the Spotlight shortcut or find saved copies in Kopy.",
          },
          {
            label: "Use a file shelf between Mac apps",
            href: "/guides/move-files-between-mac-apps",
            description:
              "Use a temporary file shelf and understand file references.",
          },
          {
            label: "Support",
            href: "/support",
            description: "Setup, permissions and troubleshooting.",
          },
          {
            label: "Privacy policy",
            href: "/privacy",
            description: "Storage, permissions, purchases and deletion.",
          },
        ],
      },
    ],
  },
  {
    path: "/privacy",
    title: "Kopy privacy policy",
    description:
      "How Kopy handles clipboard history, local storage, licences, website visits, permissions and deletion.",
    updated: "2026-12-15",
    category: "legal",
    blocks: [
      {
        kind: "paragraph",
        text: "Kopy is a clipboard history and file shelf for macOS, developed by Karthik Nadar. This policy covers the app and this website. For privacy questions, email karthiknadar1204@gmail.com. Do not include clipboard contents or private files in a public issue.",
      },
      { kind: "heading", text: "Clipboard history and local storage" },
      {
        kind: "paragraph",
        text: "When you enable automatic capture, Kopy saves supported copied text, links, images and file references on this Mac, along with the notes, pins and preferences you choose. Automatic capture starts paused in both the direct-download and Store builds until you enable it. You can pause it again in Settings. Manual imports and file drops are explicit actions and remain available while capture is paused.",
      },
      {
        kind: "paragraph",
        text: "History contents and Undo recovery records are encrypted within a local SQLite database. Its key is stored in the Mac’s Keychain. Preferences, recent emoji and file-transfer metadata are local. Original files remain in their original locations. Kopy may retain encrypted contents for supported files supplied by another app through a file promise.",
      },
      {
        kind: "paragraph",
        text: "Kopy skips clipboard formats marked concealed, transient or sensitive by their source app. This depends on those apps supplying the markers. Ordinary copied text can still contain passwords or private information; pause automatic capture before copying anything you do not want retained.",
      },
      { kind: "heading", text: "Network activity and purchases" },
      {
        kind: "paragraph",
        text: "Kopy has no customer account, cloud sync, analytics SDK or advertising SDK. Clipboard history and search are processed on your Mac. Dropping a supported image URL requests that image from its host, which receives the URL and normal connection information such as your IP address. That request uses an ephemeral session without cookies or stored credentials, rejects redirects and limits response size.",
      },
      {
        kind: "paragraph",
        text: `Direct-download activation sends the entered licence key and the generic installation name ‘Kopy on Mac’ to Dodo Payments. Validation and deactivation send the key and activation-instance identifier. Dodo also receives normal connection information such as your IP address. Credentials and the validation date are kept in a separate Keychain item. No clipboard contents, notes, searches or file contents accompany licence requests. A validated licence can work for up to 30 days during a connection failure; an explicit invalid or revoked result locks access. Successful deactivation removes licence credentials without deleting history or its encryption key. ${liveSales ? "Live purchases and production activation use Dodo’s live environment. Test builds use its separate test environment." : "Current checkout testing uses Dodo’s test environment; live purchasing is not enabled."} The Mac App Store build contains no Dodo activation or validation.`,
      },
      {
        kind: "paragraph",
        text: "Opening a saved link or support page opens your browser. The Store build receives updates through the Mac App Store. The direct build can use Sparkle with a configured update host; that host receives normal connection metadata. Sparkle system profiling is disabled.",
      },
      { kind: "heading", text: "Retention, deletion and Undo" },
      {
        kind: "paragraph",
        text: "You can choose a history limit and automatic cleanup interval. Pinned items and items with notes are protected from automatic cleanup and bulk clearing; delete them individually when you want them removed. Kopy keeps the last 20 manual delete or clear actions for Undo across app launches and Mac restarts. Recovery records are encrypted in the same local database; restoring an action removes its recovery record, and newer actions replace the oldest after the limit.",
      },
      {
        kind: "paragraph",
        text: "If the database contains damaged encrypted records, Kopy may retain them locally for recovery instead of discarding them. These records are separate from the last 20 manual Undo actions.",
      },
      {
        kind: "paragraph",
        text: "Transfers can create readable temporary files for the destination app. Expired transfer sessions are cleaned after 24 hours when Kopy runs. A session still used by the current clipboard transfer remains until the clipboard changes and cleanup runs again. Exported Downloads files, copies in other apps and macOS backups must be managed separately. Deleting history is not a promise of forensic erasure from storage, snapshots or backups.",
      },
      { kind: "heading", text: "Permissions and choices" },
      {
        kind: "paragraph",
        text: "Automatic reading follows macOS clipboard permissions. The direct build offers optional automatic paste, which needs macOS event-posting permission. Without it, use manual Command-V. The Store build does not request Accessibility access. File access comes from files you choose, copy or drop; image exports use Downloads. Launch at login is optional.",
      },
      { kind: "heading", text: "This website" },
      {
        kind: "paragraph",
        text: "The production website uses Vercel Web Analytics for aggregate visits to its public pages and purchase-information page. This can include page paths, referring websites, approximate location, device and browser information. Our page-view filter removes query strings and fragments, excludes checkout-return and unknown/private routes, and sends no custom events, clipboard contents, licence keys or customer profiles. Vercel describes its analytics as cookie-free, using a temporary request-derived identifier rather than a permanent visitor profile. Preview deployments do not send these analytics. The native Kopy app still has no analytics SDK.",
      },
      {
        kind: "paragraph",
        text: "There is no advertising, signup form or mailing list on this site. The hosting provider also processes normal request information, including IP addresses, for delivery and security. Following a Dodo checkout link opens Dodo’s site and its policies apply. Contacting support sends the information you choose to include to the support email provider. This site does not set account or analytics cookies.",
      },
      {
        kind: "paragraph",
        text: "We update this policy when data handling changes. Its updated date reflects a content revision, not each deployment. Purchase records may be retained by Dodo for its payment, accounting and legal obligations; contact support about purchase-data requests.",
      },
      {
        kind: "links",
        links: [
          {
            label: "Dodo Payments privacy policy",
            href: "https://dodopayments.com/privacy-policy",
            description: "Checkout, receipts and licence delivery.",
          },
          {
            label: "Vercel privacy policy",
            href: "https://vercel.com/legal/privacy-policy",
            description: "Website hosting and request processing.",
          },
          {
            label: "Vercel Web Analytics privacy",
            href: "https://vercel.com/docs/analytics/privacy-policy",
            description: "Aggregate website measurement and its data practices.",
          },
        ],
      },
    ],
  },
  {
    path: "/support",
    title: "Kopy support",
    description:
      "Kopy for Mac compatibility, first-use setup, licence activation, permissions, clipboard capture, file handoffs and persistent Undo.",
    updated: "2026-12-17",
    category: "help",
    blocks: [
      {
        kind: "paragraph",
        text: "Need a hand? Email karthiknadar1204@gmail.com. Include your Kopy version, macOS version, whether you use the direct or Store build, and the steps that went wrong. Keep private clipboard contents, licence keys and file paths out of public reports.",
      },
      { kind: "heading", text: "Compatibility and availability", id: "compatibility" },
      { kind: "paragraph", text: productAvailability },
      {
        kind: "table",
        caption: "Kopy for Mac: product facts",
        headings: ["Question", "Answer"],
        rows: [
          ["Supported system", site.minimumMacOS],
          ["Product and maker", "Native Mac clipboard manager and screen-edge file shelf, made by Karthik Nadar."],
          ["Release status", liveSales ? "Direct download available through the purchase page." : "Prelaunch. No public signed installer or App Store listing yet; checkout is test-only."],
          ["Direct licence", `${liveSales ? "" : "Planned: "}${site.price} USD once for one active Mac. Applicable taxes appear at checkout. Deactivate the old installation to transfer it.`],
          ["Account and connection", "No Kopy account or Google sign-in. Direct licence activation and validation contact the licensing service; a successfully validated licence allows up to 30 days offline if the network fails."],
          ["History and sync", "Encrypted local history. No clipboard cloud sync, iPhone app or public file-sharing links. Pasted or exported copies follow the destination’s storage rules."],
          ["Direct build paste", "Manual Command-V, with optional automatic paste after macOS Accessibility approval."],
          ["Store build paste", "Manual Command-V; automatic capture starts paused. This describes the sandboxed build variant, not a currently published App Store release."],
          ["File compatibility", "Original-file references must remain available and authorised. The receiving app controls accepted formats, attachment display and upload limits."],
          ["Delete recovery", "Last 20 manual delete or clear actions, retained across relaunch. Automatic cleanup is not a manual recovery action."],
        ],
      },
      { kind: "heading", text: "First-use setup", id: "first-use" },
      {
        kind: "paragraph",
        text: liveSales ? "Download the official Kopy app from the purchase page, then follow these steps on your Mac. The homepage’s browser demo is a separate preview and does not install Kopy or read your clipboard." : "For the public signed release, follow these steps once the installer is available. Today you can explore the homepage’s browser demo; it does not install Kopy or read your Mac’s clipboard.",
      },
      {
        kind: "steps",
        items: [
          liveSales ? "Download the official app from kopy.live/buy, extract the ZIP, move Kopy.app to Applications and open it." : "Get the official signed installer from kopy.live when released, install Kopy and open it. Do not treat the website demo or a test-mode purchase as a public app download.",
          "Enter the licence from your purchase email and choose Activate Kopy while connected. You do not need to create a Kopy account.",
          "Open the shelf from its screen edge, the menu bar or the configured shortcut. Choose the edge and display you want in Settings.",
          "Decide whether to enable clipboard history. When capture is paused, you can still import the current clipboard deliberately. Enable capture before copying anything you expect to find later.",
          "Copy harmless sample text, search for it in the shelf, preview it and choose Copy. Return to TextEdit or another destination and press Command-V.",
          "For a file handoff, try a disposable file first. All shows both file and image cards; a PNG may appear under Images while a PDF appears under Files. Check the destination’s attachment preview before sending anything.",
          "Review Privacy and capture controls. Optional automatic paste in the direct build requires Accessibility; manual copy/paste does not. Pause capture before copying material you do not want saved.",
        ],
      },
      { kind: "heading", text: "Open the shelf" },
      {
        kind: "paragraph",
        text: "Move the pointer to the configured screen edge, choose Show Shelf from the menu bar, or use the shortcut shown in Settings. The default is Control-Option-V. Settings lets you choose the edge, display and shortcut.",
      },
      { kind: "heading", text: "Enable or pause capture" },
      {
        kind: "paragraph",
        text: "In Settings → Behavior, change Pause automatic capture. The Mac App Store build starts paused. Import clipboard and file drops still work while paused. If macOS blocks automatic capture, review the app’s clipboard permission in System Settings.",
      },
      { kind: "heading", text: "Paste text and drag files" },
      {
        kind: "paragraph",
        text: "Select a saved card, return to the destination and press Command-V. The direct build also offers Allow automatic paste under Settings → System. File and image cards can be dragged to compatible apps. Saved text uses copy/paste; it is not a draggable file. An original file must remain available and authorised. If it moved or was removed, drop it onto Kopy again.",
      },
      { kind: "heading", text: "Activate the direct download" },
      {
        kind: "paragraph",
        text: "Use the licence from your purchase email. Paste it into Kopy’s activation screen and choose Activate Kopy. The personal licence allows one active Mac. To move it, open Settings → System → Manage licence → Deactivate this Mac on the old installation, then activate the new one. Initial activation needs a connection. Following successful validation, a connection failure allows up to 30 days of offline use.",
      },
      {
        kind: "paragraph",
        text: "If an activation fails, check that the full key was pasted, reconnect and try again. If you reached the installation allowance, no longer have the old Mac or lost the purchase email, contact support using the purchase email address. Do not post your key in a public issue. An invalid or refunded licence locks the direct app after its next online verification; offline grace does not override that rejection. Licensing errors and deactivation do not delete saved clipboard history.",
      },
      { kind: "heading", text: "Undo a delete or clear" },
      {
        kind: "paragraph",
        text: "Click Undo in the recovery bar, use the history controls, or press Command-Z while the history area has focus. Kopy keeps the last 20 manual delete or clear actions across relaunches. Text fields keep their own typing Undo. Recovery does not replace the current clipboard or erase newer history.",
      },
      { kind: "heading", text: "Remove a time filter" },
      {
        kind: "paragraph",
        text: "Choose Show all time to remove a time filter. Clear shown history is a separate action with confirmation. Pins and notes protect items from bulk clearing, so delete protected items individually.",
      },
      {
        kind: "links",
        links: [
          {
            label: "Clipboard history guide",
            href: "/guides/clipboard-history-on-mac",
            description: "A practical first workflow.",
          },
          {
            label: "File shelf guide",
            href: "/guides/move-files-between-mac-apps",
            description: "Move files with fewer window switches.",
          },
          { label: "Saved replies guide", href: "/guides/save-reusable-replies-on-mac", description: "Create and edit a reply without making a duplicate." },
          { label: "Kopy source and build instructions", href: "https://github.com/karthiknadar1204/kopy", description: "The source repository for Kopy by Karthik Nadar, linked to this official site. Development builds are separate from a public signed release." },
          {
            label: "Report an issue",
            href: "https://github.com/karthiknadar1204/kopy/issues",
            description: "Public reports must not contain private content.",
          },
        ],
      },
    ],
  },
  {
    path: "/terms",
    title: "Kopy purchase and licence terms",
    description:
      liveSales ? "Purchase information and personal licence terms for Kopy’s direct Mac download." : "Prelaunch purchase information and proposed personal licence terms for Kopy’s direct Mac download.",
    updated: "2026-12-17",
    category: "legal",
    blocks: [
      {
        kind: "paragraph",
        text: liveSales ? "Kopy is available as a direct Mac download. Buy a personal licence through Dodo Payments and use the key from your purchase email to activate the app. Downloading alone does not grant a licence." : "Kopy is currently in prelaunch testing. There is no public signed download or live payment offer on this website. Test checkout is explicitly labelled and does not grant a production licence. These terms describe the planned direct-download offer and will be reviewed before sales open.",
      },
      { kind: "heading", text: "One-time personal purchase" },
      {
        kind: "paragraph",
        text: `The ${liveSales ? "" : "planned "}base price is $2.99 USD for a non-expiring personal licence. Applicable taxes and currency adjustments will be shown at checkout. The ${liveSales ? "personal" : "proposed"} licence permits one active Mac at a time and can be moved by deactivating the old installation. It is not a subscription. We do not promise a fixed support lifetime, every future major upgrade or perpetual service availability.`,
      },
      { kind: "heading", text: "Delivery and activation" },
      {
        kind: "paragraph",
        text: `Dodo Payments processes the direct purchase and delivers its receipt and licence by email. Downloading the installer does not itself grant a licence. Activation requires a connection; ${liveSales ? "the" : "the proposed"} offline allowance is up to 30 days following successful validation. Do not share or resell your personal key. The Mac App Store build uses Apple’s purchase mechanism and does not require a Dodo key.`,
      },
      { kind: "heading", text: "Refunds and support" },
      {
        kind: "paragraph",
        text: liveSales ? "To request a refund or report a purchase issue, email karthiknadar1204@gmail.com from your purchase email address and include your receipt or payment ID. Do not send your full licence key. Refund requests are reviewed individually; mandatory consumer rights apply. A completed refund can revoke the associated licence. This is a one-time purchase with no subscription to cancel; deactivation moves the licence and is not a refund request." : "For purchase, licence or refund questions, contact karthiknadar1204@gmail.com using the purchase email address. Any refund policy will be displayed with the live offer before purchasing begins. Nothing in these terms removes mandatory consumer rights. A completed refund can revoke the associated direct-download licence.",
      },
      { kind: "heading", text: "Your content and original files" },
      {
        kind: "paragraph",
        text: "Keep backups of important material. Kopy is a convenience shelf, not a backup service. File references depend on their original files remaining available and authorised. You retain responsibility for what you copy, store or transfer and for respecting the rights of others. Licence changes do not authorise us to delete your clipboard history.",
      },
      {
        kind: "links",
        links: [
          {
            label: "Privacy policy",
            href: "/privacy",
            description: "How app and website information is handled.",
          },
          {
            label: "Support",
            href: "/support",
            description: "Help with installation and day-to-day use.",
          },
        ],
      },
    ],
  },
  {
    path: "/changelog",
    title: "Kopy changelog",
    description:
      "Release status and preparation notes for Kopy, the native Mac clipboard and file shelf.",
    updated: "2026-12-17",
    category: "help",
    blocks: [
      ...(liveSales ? [
        { kind: "heading" as const, text: "December 17, 2026 · Kopy 0.1.0" },
        { kind: "paragraph" as const, text: "Kopy is available as a signed and notarised direct download for Apple silicon and Intel Macs running macOS 14 or later. A personal licence costs $2.99 USD once for one active Mac, with applicable taxes shown at checkout. Download the app and activate it with the key delivered by email. The Mac App Store release is still in preparation." },
      ] : []),
      { kind: "heading", text: "December 17, 2026 · Private release verification" },
      { kind: "paragraph", text: "The direct Mac app passed private Developer ID signing, Apple notarisation, installation and paid-licence activation checks. At this earlier verification stage, public downloads and live checkout were still on hold. Notarisation is separate from App Store review. The guides also added instructions for the current clipboard and built-in setup for reusable replies." },
      { kind: "heading", text: "December 9, 2026 · Native guide walkthroughs" },
      { kind: "paragraph", text: "The clipboard and file guides now include real native-app screenshots with disposable sample content: recovery after relaunch and a two-folder handoff into an unsent Mail draft. Support now brings compatibility and first-use setup together. This is a website documentation update, not a signed app release." },
      { kind: "heading", text: "November 21, 2026 · Prelaunch preparation" },
      {
        kind: "paragraph",
        text: "The public website and Dodo test-mode licensing are being prepared. No production download or live payment has been released through this site. Apple signing, notarisation and submission remain pending.",
      },
      { kind: "heading", text: "Already in the app" },
      {
        kind: "list",
        items: [
          "Searchable clipboard history with kind and time filters, pins and notes.",
          "A file shelf with native drag in/out and stacks.",
          "Text snippets with editing in place.",
          "Persistent Undo for the last 20 manual delete or clear actions.",
          "Custom screen placement and shortcuts.",
          "Separate direct and sandboxed Store build paths.",
        ],
      },
      {
        kind: "paragraph",
        text: `${liveSales ? "Future release notes will be added here." : "Release notes will be added here when a distributable version is ready."} Homepage interface images use the app’s native Store screenshot renderer. Guide walkthrough images are actual native-app captures using harmless test content.`,
      },
    ],
  },
  {
    path: "/guides",
    title: "Mac clipboard history and file shelf guides",
    description:
      "Find clipboard history with the Spotlight shortcut, save reusable text snippets, or use a temporary file shelf to carry files between Mac apps.",
    updated: "2026-12-17",
    category: "guide",
    blocks: [
      {
        kind: "paragraph",
        text: "Looking for something you copied? Start with the clipboard guide and your Mac’s built-in option. Writing the same replies? Follow the saved-replies guide to create and edit snippets. Moving files between apps? The file shelf guide covers the handoff. Each explains where Kopy helps and which tasks macOS already handles.",
      },
      {
        kind: "links",
        links: [
          {
            label: "How to see clipboard history on Mac",
            href: "/guides/clipboard-history-on-mac",
            description: "Find the Spotlight shortcut, understand older-copy limits and recover items Kopy actually saved.",
          },
          {
            label: "Save and edit reusable replies on Mac",
            href: "/guides/save-reusable-replies-on-mac",
            description: "Create a reply, edit the existing snippet and copy the updated words into another app. Includes real native screenshots.",
          },
          {
            label: "File shelf for Mac: move files between apps",
            href: "/guides/move-files-between-mac-apps",
            description:
              "Release a drag, switch windows, then attach a file or stack. Includes copy-versus-move and drop troubleshooting.",
          },
          {
            label: "Clipboard manager or file shelf? Compare Mac options",
            href: clipboardManagerVsFileShelf.path,
            description: `Choose by task, compare downloadable alternatives and see where ${liveSales ? "" : "prelaunch "}Kopy fits. Sources and real app screenshots included.`,
          },
        ],
      },
      { kind: "heading", text: helpTasks.title },
      { kind: "paragraph", text: helpTasks.introduction },
      { kind: "links", links: helpTasks.items },
      { kind: "heading", text: "About Kopy for Mac" },
      { kind: "paragraph", text: productIdentity },
      { kind: "paragraph", text: productAvailability },
      {
        kind: "links",
        links: [{
          label: "Explore Kopy and its desktop demo",
          href: "/",
          description: `See the actual interface, ${liveSales ? "price" : "planned offer"} and release status.`,
        }],
      },
    ],
  },
  {
    path: "/guides/clipboard-history-on-mac",
    title: "How to see clipboard history on Mac",
    description:
      "Press Command-Space, then Command-4 for Spotlight clipboard history on macOS Tahoe 26+. Learn older-Mac options, recovery limits and Kopy’s saved snippets.",
    updated: "2026-12-17",
    category: "guide",
    blocks: [
      {
        kind: "paragraph",
        text: "On macOS Tahoe 26 and later, press Command-Space to open Spotlight, then Command-4 to open Clipboard. Enable clipboard history if prompted. You can then find an item that Spotlight has saved, copy it and paste it into your app.",
      },
      { kind: "heading", text: "Where is the clipboard on Mac?", id: "view-current-clipboard" },
      {
        kind: "paragraph",
        text: "To see what is on your clipboard now, make Finder the active app and choose Edit → Show Clipboard. This displays the current copy. To look for an earlier retained copy on macOS Tahoe 26 or later, use Spotlight’s Clipboard view instead.",
      },
      { kind: "steps", items: [
        "Click the desktop or a Finder window. Check that Finder appears beside the Apple menu.",
        "Choose Edit → Show Clipboard in the menu bar. The clipboard window displays the current contents it can show.",
        "If you copied something else afterward, check an already-enabled history or return to the original source. Show Clipboard does not list previous copies.",
      ] },
      { kind: "table", caption: "Current clipboard, saved history and reusable snippets", headings: ["What do you need?", "Where to look"], rows: [
        ["See the item copied most recently", "Finder → Edit → Show Clipboard. Command-V pastes that current item into a compatible app."],
        ["Find an earlier copy", "Spotlight → Clipboard on macOS Tahoe 26+, or a clipboard manager that was already retaining it. Capture must have been enabled."],
        ["Write a reply to keep and edit", "A local note, TextEdit document or saved snippet. Creating a snippet does not require copying the words first."],
      ] },
      { kind: "links", links: [
        { label: "Sindre Sorhus: See what is on the Mac clipboard", href: "https://sindresorhus.com/guides/see-clipboard-mac", description: "Finder’s current-clipboard viewer and its limits; a separate developer’s guide." },
      ] },
      { kind: "heading", text: "Mac clipboard history shortcut: Command-Space → Command-4" },
      {
        kind: "steps",
        items: [
          "Press Command-Space to open Spotlight, then Command-4 to select Clipboard.",
          "If this is your first use, choose Enable. Copy a harmless piece of text in another app, then return to Spotlight’s Clipboard view.",
          "Search or browse for the saved item and select it. Use its Copy button or press Command-C.",
          "Return to the destination app and press Command-V to paste. To clear Spotlight’s saved clipboard history, use More → Clear History in that view.",
        ],
      },
      { kind: "heading", text: "What about macOS Sequoia 15 or Sonoma 14?" },
      {
        kind: "paragraph",
        text: "Those releases do not include Tahoe’s Spotlight clipboard-history view. Command-V pastes the current clipboard item; viewing earlier copies needs a clipboard manager that was already recording them. Kopy supports macOS 14 and later and keeps a searchable local history after you enable capture. It cannot recover content copied before it was running and authorised to save it.",
      },
      { kind: "heading", text: "Can I recover something I copied earlier?", id: "recover-earlier-copy" },
      {
        kind: "paragraph",
        text: "Only if it is still on the current clipboard or was saved somewhere, such as an enabled clipboard history or the original document. Enabling a history tool now does not reconstruct previous copies. If Kopy saved the item, search its history; if you manually deleted it in Kopy, check Undo.",
      },
      { kind: "heading", text: "Can I undo deleting clipboard history after reopening the app?", id: "restore-deleted-history" },
      {
        kind: "paragraph",
        text: "Use Undo in the recovery bar or history controls. The last 20 manual delete or clear actions survive quitting and reopening Kopy. This is a bounded recovery history, not a backup of everything you ever copied. An item removed by automatic cleanup is not the same as a manual delete action.",
      },
      { kind: "heading", text: "A real recovery: find a reply after copying something else", id: "tested-recovery" },
      {
        kind: "paragraph",
        text: "We checked this in the native Kopy app on December 9, 2026, using disposable sample text. With capture enabled, we copied “Your files are ready. I will review them tomorrow.” from TextEdit, then copied different meeting notes. Searching for tomorrow still found the earlier reply.",
      },
      { kind: "image", src: "/images/guides/clipboard-find.jpg", width: 724, height: 826, alt: "Native Kopy search for tomorrow finds the earlier reply after different meeting notes were copied.", caption: "Search retrieves a retained copy even after the current clipboard has changed. This sample was captured before we needed to recover it." },
      {
        kind: "paragraph",
        text: "Next, we deleted that reply, quit Kopy and reopened it. Undo was still available. It restored the same saved item, rather than making a duplicate. We then used its Copy action and Command-V in a new TextEdit document; the saved document contained the original reply exactly.",
      },
      { kind: "image", src: "/images/guides/clipboard-undo.jpg", width: 724, height: 826, alt: "Kopy reopened after a sample reply was deleted, with Item deleted and Undo still visible below the remaining meeting notes.", caption: "The recovery bar survived quitting and reopening. Undo here restores a manual deletion; it cannot reconstruct a copy that was never captured." },
      { kind: "image", src: "/images/guides/clipboard-restored.jpg", width: 724, height: 826, alt: "Kopy’s native preview shows the restored reply: Your files are ready. I will review them tomorrow.", caption: "Preview the restored words, choose Copy, then paste into the destination with Command-V. This check used manual paste and required no Accessibility permission." },
      {
        kind: "paragraph",
        text: `${productAvailability} These are actual native-app captures with sample content, supplied by Kopy’s maker, Karthik Nadar. The isolated test build does not prove signed installation or a production purchase.`,
      },
      {
        kind: "paragraph",
        text: `The instructions below describe the tested app workflow. You can try the interactive desktop demo on the homepage. If Spotlight already covers your needs, you may not need another utility.`,
      },
      { kind: "heading", text: "Find and paste an earlier copy in Kopy" },
      {
        kind: "steps",
        items: [
          "Open Kopy and enable clipboard history. In the Store build it starts paused; use the empty-state action or Settings → Behavior.",
          "Copy harmless example text in another app. Avoid passwords and sensitive content while learning the workflow.",
          "Open the shelf using the configured edge, the menu bar or Control-Option-V.",
          "Search a few words from the copied text. Use Text, Links or another kind filter to narrow the result.",
          "Select the card. Return to your destination and press Command-V. Optional automatic paste is available in the direct build after you grant the relevant macOS permission.",
        ],
      },
      { kind: "heading", text: "Notes, text replacements or saved snippets?" },
      {
        kind: "list",
        items: [
          "For a few replies that need substantial editing, a note or TextEdit document may be enough: edit the text, copy it and paste into your destination.",
          "For short phrases inserted by typing an abbreviation, macOS Text Replacements can help. Configure them in System Settings → Keyboard → Text Replacements. This substitution feature is not supported in every app.",
          "For replies you want to search, pin and edit beside your copied items, use Kopy’s saved snippets. You choose a snippet and copy/paste it; Kopy does not expand typed abbreviations.",
        ],
      },
      { kind: "heading", text: "Save and edit reusable text snippets on Mac", id: "saved-text-snippets" },
      {
        kind: "paragraph",
        text: "To keep a reply deliberately, open Text → New snippet, write it and choose Save snippet. Later, choose Edit snippet from its menu and Save changes to update the same item. A snippet is different from clipboard history: you can write it directly instead of waiting to copy it from another app.",
      },
      {
        kind: "paragraph",
        text: "The dedicated guide below shows the actual create, edit and preview screens, then walks through manual copy and paste into another app. Kopy does not automatically expand typed abbreviations.",
      },
      {
        kind: "links",
        links: [{ label: "Save and edit reusable replies on Mac", href: "/guides/save-reusable-replies-on-mac", description: "Follow a tested reply from its first draft to an edit of the same saved item, then paste the updated words." }],
      },
      { kind: "heading", text: "Keep saved replies on this Mac", id: "local-replies" },
      {
        kind: "paragraph",
        text: "For a built-in local option, open Notes → Settings, enable the On My Mac account, and create your reply note under that account. Apple documents that these notes are stored locally rather than in iCloud. A document saved in an iCloud Drive folder follows that folder’s sync settings. Kopy’s snippets stay in its encrypted local history; copies you paste or export are managed by their destination.",
      },
      {
        kind: "links",
        links: [{ label: "Choose local storage for saved replies", href: "/guides/save-reusable-replies-on-mac#keep-replies-local", description: "Compare a local Notes account with Kopy’s snippets and understand network and destination limits." }],
      },
      {
        kind: "links",
        links: [
          {
            label: "Apple: Store notes in the On My Mac account",
            href: "https://support.apple.com/en-ae/guide/notes/not85d6f7b58/mac",
            description: "Enable and use the local Notes account.",
          },
          {
            label: "Apple: Create and use text replacements",
            href: "https://support.apple.com/guide/mac-help/replace-text-punctuation-documents-mac-mh35735/mac",
            description: "Automatic substitutions in supported Mac apps.",
          },
        ],
      },
      {
        kind: "links",
        links: [{
          label: "Use Kopy’s file shelf between apps",
          href: "/guides/move-files-between-mac-apps",
          description: "Collect a screenshot or file, change windows, then drag it into an attachment area.",
        }],
      },
      { kind: "heading", text: "Keep useful copies close" },
      {
        kind: "paragraph",
        text: "Pin a frequently used item or add a note to make it easier to recognise. Pins and notes protect items from automatic cleanup and bulk clearing. Kopy keeps history encrypted locally; it does not sync clipboard content between Macs.",
      },
      { kind: "heading", text: "Filter without losing history" },
      {
        kind: "paragraph",
        text: "The history controls can show the last hour, six hours or 24 hours. A filter changes what is visible; it does not delete other items. Choose Show all time to remove it. Clear shown history is a separate action with a confirmation.",
      },
      { kind: "heading", text: "Why is my clipboard history empty?" },
      {
        kind: "list",
        items: [
          "In Spotlight, check that Clipboard is enabled, then copy a harmless test item. Content from before history was enabled may not be available.",
          "In Kopy, check whether capture is paused. Enable clipboard history before copying a new test item; the Store build starts paused.",
          "Clear the search field, select All and remove a time filter with Show all time. A hidden result is different from a deleted item.",
          "Some source apps mark sensitive content so it is not saved. Do not disable a privacy protection just to capture passwords; try ordinary test text instead.",
        ],
      },
      { kind: "heading", text: "Keep sensitive copying out" },
      {
        kind: "paragraph",
        text: "Pause automatic capture before copying material you do not want saved. Kopy recognises some source-app sensitivity markers, but ordinary copied text can still contain secrets. History stays encrypted locally; readable temporary transfer files and copies pasted into other apps have their own lifecycles.",
      },
      {
        kind: "links",
        links: [
          {
            label: "Apple: Search your clipboard history",
            href: "https://support.apple.com/guide/mac-help/search-your-clipboard-history-mchl40d5b86b/mac",
            description:
              "The built-in Spotlight workflow on supported macOS releases.",
          },
          {
            label: "Kopy support",
            href: "/support",
            description: "Permissions and troubleshooting.",
          },
          {
            label: "Privacy policy",
            href: "/privacy",
            description: "Retention and deletion details.",
          },
          {
            label: "Explore Kopy",
            href: "/",
            description: "See the clipboard and file shelf.",
          },
        ],
      },
    ],
  },
  {
    path: "/guides/save-reusable-replies-on-mac",
    title: "How to save and edit reusable replies on Mac",
    description: "Save replies you type repeatedly, edit the same snippet without duplicating it, and copy it into another app. Compare Notes, Text Replacements and Kopy.",
    updated: "2026-12-17",
    category: "guide",
    blocks: [
      { kind: "paragraph", text: "You can keep a few editable replies in Notes or TextEdit and copy them when needed. For short phrases you want to insert by typing an abbreviation, use macOS Text Replacements in supported apps. Kopy is another option when you want to write, search, pin and edit replies beside your copied items, then choose one to copy and paste." },
      { kind: "paragraph", text: productAvailability },
      { kind: "paragraph", text: "A product guide from Karthik Nadar, Kopy’s maker. The screenshots below show the actual native Mac app with harmless sample text. Creating, editing, searching and manual paste into TextEdit were checked on December 9, 2026; the edited reply kept the same saved item." },
      { kind: "heading", text: "Choose how you want to reuse a reply" },
      { kind: "list", items: [
        "Notes or TextEdit: useful for a small collection you open and edit as a document. Copy the words you need into your destination.",
        "Text Replacements: useful when you prefer a short trigger that expands into a longer phrase. Configure it in System Settings → Keyboard → Text Replacements. Support depends on the app you type in.",
        "Kopy snippets: useful when you want a searchable list of replies at the screen edge. You select a saved item; Kopy does not expand typed abbreviations or sync snippets to another device.",
      ] },
      { kind: "heading", text: "Set up a short reply with Text Replacements", id: "set-up-text-replacements" },
      { kind: "steps", items: [
        "Open System Settings → Keyboard → Text Replacements. The control is in the Text Input section on supported macOS versions.",
        "Add a replacement. Put a distinctive abbreviation such as ;received in Replace and Thanks, I have received your files. in With, then save it.",
        "Try the abbreviation in a supported app such as TextEdit. If it does not expand, check Edit → Substitutions → Text Replacement in that app. Some apps use their own substitution settings.",
        "Edit the saved entry in the same Text Replacements settings when the reply changes. Check your Apple Account and sync settings if you want the text to stay on one device.",
      ] },
      { kind: "heading", text: "Keep an editable reply in a local note", id: "set-up-a-local-note" },
      { kind: "steps", items: [
        "Open Notes → Settings and enable the On My Mac account. Create the note inside that account rather than inside iCloud.",
        "Give the note a useful title, write a harmless sample reply and edit its wording when needed.",
        "Select the reply, copy it, switch to your message and press Command-V. A local note stores the original locally; the destination controls the text you paste into it.",
      ] },
      { kind: "links", links: [
        { label: "Apple: Configure and use text replacements", href: "https://support.apple.com/guide/mac-help/replace-text-punctuation-documents-mac-mh35735/mac", description: "System Settings, app-specific substitutions and supported text replacement." },
        { label: "Apple: Use the On My Mac account in Notes", href: "https://support.apple.com/en-ae/guide/notes/not85d6f7b58/mac", description: "Create the note in the local account when you do not want an iCloud note." },
      ] },
      { kind: "heading", text: "Create a reply in Kopy", id: "create-a-reply" },
      { kind: "steps", items: [
        "Open Kopy and choose Text. Select New snippet, the writing icon beside the filters or the action in an empty Text section.",
        "Write a reply. Our example is: Thanks, I have received your files. I will review them today.",
        "Choose Save snippet. The new snippet appears as a pinned item, ready to find again.",
      ] },
      { kind: "image", src: "/images/guides/new-reply.jpg", width: 724, height: 822, alt: "Kopy’s native New snippet editor containing the sample reply ending with review them today, with Save snippet available.", caption: "Write a reply directly in the Text section. Save snippet keeps it as a pinned item; copying from another app first is not required." },
      { kind: "heading", text: "Edit the saved reply without a duplicate", id: "edit-a-reply" },
      { kind: "steps", items: [
        "Open the saved card’s item menu and choose Edit snippet. You can also use Edit snippet from its preview.",
        "Change the example’s last word from today to tomorrow.",
        "Choose Save changes. Return to history and confirm the updated words are on the original card, with one item rather than a second copy.",
      ] },
      { kind: "image", src: "/images/guides/edit-reply.jpg", width: 724, height: 822, alt: "Kopy’s native Edit snippet editor showing the changed reply ending with review them tomorrow and the Save changes button.", caption: "Edit snippet updates an existing item. In this check, Save changes preserved the item’s identity and pin, and history still contained one reply." },
      { kind: "heading", text: "Find, check and paste the updated reply", id: "find-and-paste" },
      { kind: "steps", items: [
        "Return to Text and search for a distinctive phrase. We searched for review them and found the edited card.",
        "Open Preview to check the complete reply, then choose Copy.",
        "Switch to your message or document, click its text field and press Command-V. Read the words before sending anything.",
      ] },
      { kind: "image", src: "/images/guides/saved-reply.jpg", width: 724, height: 822, alt: "Kopy’s native text preview displays the full edited reply ending with review them tomorrow, above its Copy button.", caption: "Preview the complete text before copying. Manual Command-V into our disposable TextEdit document pasted the edited reply ending in tomorrow." },
      { kind: "paragraph", text: "Manual copy and paste does not require Kopy’s optional Accessibility permission. The direct build also offers automatic paste when that permission is granted; the Store build uses manual Command-V. Saved text is not a draggable file attachment. To attach a document or image, use a file card instead." },
      { kind: "heading", text: "Keep saved replies on this Mac", id: "keep-replies-local" },
      { kind: "paragraph", text: "For a built-in local library, enable the On My Mac account in Notes → Settings, then create your reply note inside that account. If you use TextEdit, choose a local folder; Desktop or Documents may sync when configured with iCloud Drive. Check the account or folder you actually save into." },
      { kind: "paragraph", text: "Kopy stores saved snippets in its encrypted local history and has no customer account or cloud sync. Direct-download licence activation and validation still contact Dodo Payments. When you paste a reply into email, chat or a cloud document, that destination handles the resulting text under its own storage and sharing settings." },
      { kind: "links", links: [
        { label: "Apple: Store notes in the On My Mac account", href: "https://support.apple.com/en-ae/guide/notes/not85d6f7b58/mac", description: "Choose the local Notes account rather than an iCloud note." },
        { label: "Apple: Create and use text replacements", href: "https://support.apple.com/guide/mac-help/replace-text-punctuation-documents-mac-mh35735/mac", description: "Use automatic substitutions where your Mac app supports them." },
        { label: "Kopy privacy policy", href: "/privacy", description: "Local history, licence requests, exports and deletion." },
      ] },
      { kind: "heading", text: "If your reply is missing" },
      { kind: "list", items: [
        "Clear the search field, choose Text and use Show all time to remove a time filter. A hidden result is different from a deleted one.",
        "Check Pinned. New snippets stay pinned; pins protect them from automatic cleanup and bulk clearing.",
        "If you manually deleted the snippet, use Kopy’s Undo controls. Recovery covers the last 20 manual delete or clear actions, including after reopening; it is not a permanent backup.",
      ] },
      { kind: "links", links: [
        { label: "Find an earlier copied item", href: "/guides/clipboard-history-on-mac#recover-earlier-copy", description: "Clipboard history can recover only content it retained; creating a new snippet is a separate task." },
        { label: "Move files between Mac apps", href: "/guides/move-files-between-mac-apps", description: "Use file and image cards when the destination expects an attachment." },
        { label: "Explore Kopy’s desktop demo", href: "/", description: liveSales ? "Try the sample interface before downloading Kopy for your Mac." : "Try the sample interface while the public release remains on hold." },
        { label: "Get help with Kopy", href: "/support", description: "Setup, filters, permissions and reproducible issues." },
      ] },
    ],
  },
  {
    path: "/guides/move-files-between-mac-apps",
    title: "File shelf for Mac: move files between apps",
    description:
      "Use a temporary file shelf on your Mac: drop files, release the drag, switch apps and attach them. Includes stacks, Finder copy vs move and drop fixes.",
    updated: "2026-12-17",
    category: "guide",
    blocks: [
      {
        kind: "paragraph",
        text: "A file shelf is a temporary place to collect files on your Mac before dropping them into another app. Drop a file onto Kopy’s shelf and release the mouse; you can then switch windows, collect more files or find the destination before dragging them out. This is a handoff on one Mac, not a transfer between computers.",
      },
      {
        kind: "paragraph",
        text: "An ordinary file card references its original file. Adding it to Kopy does not move or delete the original, and the shelf is not a backup. The receiving app decides what a drop does and which files it accepts.",
      },
      {
        kind: "paragraph",
        text: `Kopy requires macOS 14 or later. ${productAvailability} This guide describes the tested app workflow; you can explore the interactive desktop demo on the homepage.`,
      },
      { kind: "heading", text: "Copy or move files between Finder folders" },
      {
        kind: "paragraph",
        text: "For a single transfer between Finder folders, select a file and press Command-C. In the destination folder, press Command-V to copy it, or Option-Command-V to move it from its original location. You can also drag straight between two visible windows. Apple’s keyboard guide below documents these shortcuts.",
      },
      {
        kind: "paragraph",
        text: "A shelf helps when the destination is hidden or you want to gather files from several folders before attaching them. You can let go of a drag while navigating. For a straightforward folder-to-folder copy or move, Finder may be all you need.",
      },
      { kind: "heading", text: "Carry a file to another app" },
      {
        kind: "steps",
        items: [
          "Choose a disposable file in Finder to practise. Start dragging it toward Kopy’s configured screen edge.",
          "Wait for the shelf to open, then release inside it. If you want to cancel the drag, press Escape while still holding it and then release.",
          "Move to the destination app and open Kopy from its edge or shortcut.",
          "Drag the file card into a destination that accepts that file type, such as a Finder folder or a compatible attachment area.",
        ],
      },
      { kind: "heading", text: "Collect files from several folders before attaching them", id: "collect-files-from-folders" },
      {
        kind: "paragraph",
        text: "For a few attachments, you do not need a shelf: in Apple Mail, click Attach, choose Attach Files and select a file. Repeat for files in other folders; they stay in their original locations. Repeated Command-C in separate folders replaces the current clipboard selection rather than accumulating a list. Use a shelf when you want to collect and review the files together before choosing where to drop them.",
      },
      {
        kind: "links",
        links: [{
          label: "Apple: Send attachments in Mail on Mac",
          href: "https://support.apple.com/guide/mail/send-attachments-mlhlp1050/mac",
          description: "Use the Attach button or drag files into a message; your mail provider’s attachment limits still apply.",
        }],
      },
      {
        kind: "steps",
        items: [
          "Drag a harmless PDF from one Finder folder onto Kopy’s open shelf, then release the mouse. You no longer need to hold that drag while navigating.",
          "Open a different Finder folder and add an image the same way. Review the two shelf cards; the original files stay in their folders.",
          "If you want one group, combine the file cards into a stack. You can also leave them separate for individual attachments.",
          "Switch to Mail or another app that accepts the files, reopen the shelf and drag the cards out individually, or use the stack grip for the group. Confirm the filenames or attachment previews before sending.",
        ],
      },
      { kind: "heading", text: "Tested example: collect a PDF and PNG, then paste into Mail", id: "tested-mail-handoff" },
      {
        kind: "paragraph",
        text: "We checked this separate copy/paste route in native Kopy and Apple Mail on December 9, 2026. It is useful when you prefer keyboard copying or a destination does not accept your drag. Automatic capture must be enabled before collecting the files this way.",
      },
      {
        kind: "steps",
        items: [
          "In Finder, open the Briefs folder, select Project brief.pdf and press Command-C. Then open a different Images folder, select Moodboard.png and press Command-C.",
          "Open Kopy and choose All. Both files remain available even though the second copy replaced the current clipboard. Files shows the PDF; Images shows the PNG.",
          "In Mail, create a disposable draft with no recipient. In Kopy, use the PDF card’s menu → Copy, then click the message body and press Command-V. Repeat with the PNG card.",
          "Check both attachments before doing anything else. Mail may show the PNG inline. In this test we saved the received attachments to a disposable folder and verified that both matched the originals byte for byte. We did not send the draft.",
        ],
      },
      { kind: "image", src: "/images/guides/files-collected.jpg", width: 724, height: 826, alt: "Native Kopy All view retains Project brief.pdf and Moodboard.png from separate Finder folders, alongside two sample text cards.", caption: "All brings file and image cards together. The PDF and PNG came from separate folders; the sample text cards are unrelated retained copies." },
      { kind: "image", src: "/images/guides/files-in-mail.jpg", width: 1458, height: 1846, alt: "An unsent Apple Mail sample draft has a blank recipient, a Project brief.pdf attachment and an inline orange Moodboard PNG.", caption: "Mail received both files through Kopy’s Copy action and manual Command-V. We verified the received bytes against the originals and left the message unsent. Mail controls whether an image appears inline." },
      {
        kind: "paragraph",
        text: "These native captures use harmless fixtures and were supplied by Kopy’s maker, Karthik Nadar. The example verifies individual copy/paste attachments, not a physical drag or a stack transfer. The earlier drag instructions describe a different route; test the destination you actually use. Both source files remained unchanged in their original folders.",
      },
      { kind: "heading", text: "Example: attach a screenshot in chat" },
      {
        kind: "steps",
        items: [
          "Choose a harmless PNG screenshot in Finder. Drag it toward Kopy’s configured edge, wait for the shelf to open and release it inside the shelf.",
          "Release the drag before switching to your chat window. Open the shelf again using the edge handle, menu bar or configured shortcut.",
          "Drag the screenshot’s card into the chat’s file-attachment area. Wait for the chat to show its attachment preview before sending anything.",
          "If the chat rejects the drop, use its Attach file button and select the original file instead. To send words rather than an attachment, select a saved text card, return to the chat composer and press Command-V.",
        ],
      },
      {
        kind: "paragraph",
        text: "The expected result is an attachment preview in the destination, not an automatically sent message. The chat controls uploads, accepted formats and size limits. Kopy does not bypass them or send the message for you.",
      },
      { kind: "heading", text: "Group files into a stack" },
      {
        kind: "paragraph",
        text: "Drop file cards together to form a stack. Open the stack to inspect its members. Drag the stack grip to carry the group, or open its preview and select individual members for a smaller transfer. The destination app still decides which file types it accepts.",
      },
      { kind: "heading", text: "Images and text behave differently" },
      {
        kind: "paragraph",
        text: "File and image cards have native drag-out behaviour. Saved text, links and colour values use copy/paste. To reuse saved text in a chat composer, select its card and paste with Command-V rather than expecting a file attachment. A chat app may reject a file type even when Finder accepts it.",
      },
      { kind: "heading", text: "When an original file is missing" },
      {
        kind: "paragraph",
        text: "If the file moved, was deleted or is no longer authorised, Kopy may be unable to transfer its reference. Find the current file in Finder and drop it onto the shelf again. Supported files supplied as promises by another app can have encrypted retained contents; this differs from an ordinary original-file reference.",
      },
      { kind: "heading", text: "If the drop does not work" },
      {
        kind: "list",
        items: [
          "Shelf does not open: check the edge and display selected in Settings, or open it from the menu bar. When dragging to a closed shelf, wait for it to open and release inside the panel, not on the thin handle.",
          "Shelf disappears in a fullscreen app: check the fullscreen-hiding setting. An ordinary window and a fullscreen Space can follow different visibility settings.",
          "Text does not attach: saved text and links use copy/paste. Drag a file or image card when the destination needs an attachment.",
          "File will not transfer: verify that the original still exists and is authorised, then try a disposable file of the same type in Finder. If Finder accepts it but the chat does not, inspect the chat’s format and upload limits.",
          "Want to cancel: press Escape while still holding the incoming drag, then release. Cancelling should add no item. For a reproducible failure, report the source app, destination app, macOS and Kopy versions without sharing private file contents.",
        ],
      },
      { kind: "heading", text: "After the transfer" },
      {
        kind: "paragraph",
        text: "Kopy can stage a readable temporary file when a destination needs one. Expired staging sessions are cleaned when Kopy runs. Files you export to Downloads or copy into another app remain there until managed in that destination. Undo in Kopy does not reverse a transfer performed by another app.",
      },
      { kind: "heading", text: "Do I need a MacBook notch or a cloud account?" },
      {
        kind: "paragraph",
        text: "No. Kopy’s shelf uses the screen edge selected in Settings and does not require a camera notch or a Kopy account. It does not create public file-sharing links. If you drag a file into a chat or email, that destination handles any upload or sharing under its own settings.",
      },
      {
        kind: "links",
        links: [
          {
            label: "Clipboard history guide",
            href: "/guides/clipboard-history-on-mac",
            description: "Save and reuse text.",
          },
          {
            label: "Support",
            href: "/support",
            description: "Report a reproducible transfer issue.",
          },
          {
            label: "Explore Kopy",
            href: "/",
            description: "See the native shelf.",
          },
          {
            label: "Apple: Mac keyboard shortcuts",
            href: "https://support.apple.com/en-us/102650",
            description: "Finder copy and paste and other built-in shortcuts.",
          },
        ],
      },
    ],
  },
  clipboardManagerVsFileShelf,
];

export function documentAt(path: string): PublicDocument | undefined {
  return documents.find((document) => document.path === path);
}

export function markdownPath(path: string): string {
  return path === "/" ? "/index.md" : `${path}.md`;
}

export function documentMarkdown(
  document: PublicDocument,
  origin: URL,
): string {
  const url = new URL(document.path, origin).href;
  const body = document.blocks
    .map((block) => {
      switch (block.kind) {
        case "paragraph":
          return block.text;
        case "heading":
          return `## ${block.text}`;
        case "list":
          return block.items.map((item) => `- ${item}`).join("\n");
        case "steps":
          return block.items
            .map((item, index) => `${index + 1}. ${item}`)
            .join("\n");
        case "table":
          return `${block.caption}\n\n${[block.headings, ["---", "---"], ...block.rows].map((row) => `| ${row.map((cell) => cell.replaceAll("|", "\\|").replaceAll("\n", "<br>")).join(" | ")} |`).join("\n")}`;
        case "image":
          return `![${block.alt}](${new URL(block.src, origin).href})\n\n${block.caption}`;
        case "links":
          return block.links
            .map(
              (link) =>
                `- [${link.label}](${new URL(link.href, origin).href}): ${link.description}`,
            )
            .join("\n");
        default: {
          const exhaustive: never = block;
          return exhaustive;
        }
      }
    })
    .join("\n\n");
  return `# ${document.title}\n\n> ${document.description}\n\nCanonical: ${url}\nLast updated: ${document.updated}\n\n${body}\n`;
}
