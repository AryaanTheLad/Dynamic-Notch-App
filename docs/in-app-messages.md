# Sending a message to everyone using Dynamic Notch

You edit one file on the website. Every running copy of the app (5.0 or newer) picks it up by itself.

## How fast is it?

The app **checks** the website; the website does not push to the app. A message arrives:

- within about **15 minutes** on a Mac that is on and online (at most about 20),
- a few seconds after the app starts, the Mac wakes, or the internet comes back,
- straight away when someone opens What's New.

It does not check in the background in Low Power Mode or on a metered or Low Data connection. When
nothing has changed the check costs almost nothing (an empty "304" reply). Nothing about the person
or their Mac is sent.

**Versions before 5.0 cannot see messages.** That code did not exist yet. Those people hear about 5.0
through the normal Sparkle update window.

## Sending a message

1. Open `public/announcements.json` and add your message at the **top** of the list. Give it a new `id`.
2. Check it: `node scripts/check-announcements.js`
3. Publish it: `npm run deploy`
4. Make sure it is live:

```bash
curl -s https://www.dynamicnotch.tech/announcements.json | head -20
curl -sI https://www.dynamicnotch.tech/announcements.json | grep -i -E "^HTTP|etag|cache-control"
```

You want `HTTP/2 200` and an `etag` line.

## What people see

- The notch shows a short note, once. Clicking it opens What's New.
- The menu bar icon keeps its dot until they open What's New.
- `important` and `update` messages also open the What's New window, once.
- Someone who installs the app later sees older messages as history, without a dot. `update` messages
  are the exception: if they apply to that person's version, they count as new.

## Examples to copy

**Please update** (only for people still on 5.0 or 5.0.1):

```json
{
  "id": "2027-01-update-5-0-2",
  "kind": "update",
  "title": "Please update to 5.0.2",
  "body": "Version 5.0.1 could lose a note if your Mac went to sleep while you were typing. **5.0.2 fixes this.**",
  "publishedAt": "2027-01-10T09:00:00Z",
  "maxVersion": "5.0.1"
}
```

An `update` message gets an "Update now" button by itself. It opens the normal Sparkle updater, so the
new version must already be in `appcast.xml`. `maxVersion` is the newest version that **still has to**
update: people drop out of the audience the moment they have updated.

**A feature note:**

```json
{
  "id": "2027-02-tips",
  "title": "Three things you may have missed",
  "body": "Small touches that are easy to overlook.",
  "publishedAt": "2027-02-01T09:00:00Z",
  "items": [
    { "icon": "pin.fill", "title": "Pin it open", "detail": "The pin keeps the notch open while you work." },
    { "icon": "quote.bubble.fill", "title": "Lyrics", "detail": "Open Now Playing and choose the lyrics button." }
  ],
  "action": { "type": "open", "label": "Read more", "url": "https://www.dynamicnotch.tech/blog" }
}
```

**A known problem** (removes itself on the date in `expiresAt`):

```json
{
  "id": "2027-03-lyrics-down",
  "kind": "important",
  "title": "Lyrics may be missing today",
  "body": "Our lyrics provider is having trouble.\n\n- Playback is not affected\n- You do not need to do anything",
  "publishedAt": "2027-03-04T15:00:00Z",
  "expiresAt": "2027-03-07T00:00:00Z"
}
```

Put a comma between messages, and none after the last one.

## All the fields

| Field | Needed | What it does |
| --- | --- | --- |
| `id` | yes | The message's name, never shown. "Already read" is remembered by it, so you can fix a typo later without alerting everyone again. **Never reuse an old one for a new message.** |
| `title` | yes | Headline, up to 140 characters. |
| `body` | yes | The text. `**bold**`, `[link](https://…)`, lines starting with `- ` for a list, `\n\n` for a new paragraph. |
| `publishedAt` | recommended | Date, in UTC. Sorts the list. A date in the future schedules the message. |
| `expiresAt` | no | The message disappears after this. |
| `kind` | no | `normal`, `important`, `update` or `release`. |
| `minVersion`, `maxVersion` | no | Only for these app versions, both ends included. |
| `minOS` | no | Only for this macOS or newer, such as `"26.0"`. |
| `items` | no | Feature rows: `icon` (an [SF Symbol](https://developer.apple.com/sf-symbols/) name), `title`, `detail`. |
| `image` | no | An `https` picture, shown at 16:9. Keep it below 4 MB, and host it on your own site. |
| `action` | no | A button: `{"type": "open", "label": "…", "url": "https://…"}` or `{"type": "update"}`. |

If a version or `expiresAt` cannot be read, the app hides that message rather than showing it to the
wrong people. The check script tells you before that happens.

## Taking a message back

Delete it from the file and deploy. It leaves What's New at the next check. A note already shown in the
notch cannot be unshown.
