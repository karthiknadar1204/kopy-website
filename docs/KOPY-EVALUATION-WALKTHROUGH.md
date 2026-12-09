# Reproduce the Kopy guide examples

Use the official signed evaluation build when it becomes available. This is a walkthrough script, not a recorded video or an independent review. The December 9 maker check used isolated native QA access, macOS 27.2.1 and harmless fixtures. It did not verify production payment entitlement.

## Recover a retained reply

1. Enable capture before copying sample content. Copy “Your files are ready. I will review them tomorrow.” from a disposable TextEdit document.
2. Copy different meeting notes. Open the shelf and search for `tomorrow`. The earlier reply should remain available.
3. Delete only that sample reply. Quit Kopy and reopen it. The recovery bar should still offer Undo.
4. Choose Undo, preview the restored words and use the card's Copy action. Paste into a new disposable TextEdit document with Command-V. Save it and compare the text.
5. Show the native search, recovery bar and complete preview. Do not describe a staged screenshot as a continuous recording.

Recorded result: same original item ID, one reply after restoration, and exact saved destination text. Manual paste required no Accessibility permission. Recovery covers the last 20 manual delete or clear actions; it cannot recreate copies that were never retained.

## Collect files from separate folders

1. Put a harmless PDF in a Briefs folder and a harmless PNG in a different Images folder. Record both originals' hashes.
2. With capture enabled, select the PDF in Finder and press Command-C. In the second folder, select the PNG and press Command-C.
3. Open Kopy and choose All. It should show both file references. Files may show only the PDF; Images shows the PNG.
4. Create a disposable Mail draft with no recipient. Use the PDF card's Copy action, then Command-V in the message body. Repeat for the PNG.
5. Confirm both attachments. Save the received attachments to an owned test folder and compare their bytes to the source files. Keep the draft unsent and discard it after the check.

Recorded result: both attachments exactly matched their originals; the source files stayed unchanged. Mail displayed the PNG inline. This example verifies individual copy/paste, not a physical drag, stack transfer or delivery of an email.

## Prepare a future native recording

Record only owned fixture windows. Start with the configured edge and show the complete task and destination receipt without cuts that hide a failure. Do not expose licence keys, inboxes, customer history or unrelated clipboard contents. For a drag recording, first obtain a real received file and verify its bytes; a cursor animation is not proof.

Before publishing, check current build, OS, release availability, price and image accuracy against the [reference pack](KOPY-REFERENCE-PACK.md). Confirm the destination's submission rules and obtain authorization for the specific delivery. No outreach or upload has been sent.
