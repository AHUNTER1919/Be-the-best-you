# Be the Best You

A calm morning app for your iPhone. It shows motivation, speaking practice, a verse of the day (NIV), the top 5 Canada and US investing stories from Yahoo Finance, a TCM tip matched to your cycle phase and the season, a cycle tracker, and a Solin workout log.

## Put it on your iPhone

1. Open **https://ahunter1919.github.io/Be-the-best-you/** in **Safari** (it has to be Safari).
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**, then **Add**.
4. Open it from the new pink flower icon. It opens full screen, like a normal app.
5. The first time you record, tap **Allow** when it asks for the microphone.

## 9 AM morning reminder (one-time setup, about 1 minute)

1. Open the **Shortcuts** app and tap **Automation** at the bottom.
2. Tap **+** (or **New Automation**), then **Time of Day**.
3. Set **9:00 AM**, choose **Daily**, and select **Run Immediately**. Turn on **Notify When Run** if you'd like a banner. Tap **Next**.
4. Tap **New Blank Automation**, then **Add Action**, search for **Open URLs**, and paste https://ahunter1919.github.io/Be-the-best-you/.
5. Tap **Done**. Every morning at 9 AM, Be the Best You opens on its own.

## How it works

- **Your data stays on your phone.** Your cycle dates, workouts and recordings are saved only in the app on your iPhone. Nothing personal is in the code or sent anywhere. Use Settings › Backup to copy a backup.
- **News** is refreshed by GitHub four times a day, around 6:15 AM, 8:15 AM, 12:15 PM and 5:15 PM Halifax time, with times one hour later during daylight time. Tap a story to read it on Yahoo Finance.
- **Cycle** estimates use a 28-day cycle until you've logged 3 periods. After that, the app uses your own average. The expected window is ± 3 days. You can change your cycle and period length in Settings.
- **Solin**: add your program link in Settings, so the "Open Solin" button goes straight to it. Tap "Mark today's workout done" after each workout to build your streak.

## Files

- `index.html`, `styles.css`, `app.js`: the app
- `content.js`: daily quotes, verses, speaking topics and frameworks, and TCM tips (edit these anytime)
- `scripts/fetch_news.py` and `.github/workflows/deploy.yml`: fetch the news and publish the app to GitHub Pages
- `sw.js`, `manifest.webmanifest`, `icons/`: let the app install on your home screen and work offline

Scripture quotations taken from The Holy Bible, New International Version® NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.™ Used by permission. All rights reserved worldwide.
