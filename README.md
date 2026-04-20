# AP Chem Trainer — Desktop App

An adaptive AP Chemistry practice program that runs as a native app on Windows 11. Pulls from a pool of MC and multi-part FRQ-style questions across all 9 College Board units, explains wrong answers, serves similar problems until the concept sticks, and tracks mastery per concept over time.

Built on **Electron + React + Vite**. The source is fully editable — everything is plain `.jsx` / `.js` / `.json`, no build obfuscation.

# URL link 

https://ap-chem-trainer.vercel.app/ 



---

## Where is my progress saved?

Electron's localStorage, which on Windows lives in:
```
%APPDATA%\AP Chem Trainer\Local Storage\
```

To completely wipe progress outside the app, delete that folder while the app is closed. Or just use the **Reset All Progress** button at the bottom of the Mastery view inside the app.



---

## Version

1.0.0 — Initial desktop release. 35 concepts, 75 questions across all 9 AP Chem units, including 3 multi-part FRQs.
