# Tina Mobile Lab

This project has six JavaScript lessons and four React Native lessons. The React Native exercises for Lessons 7–10 follow the linked GeeksforGeeks tutorials. Each exercise includes its source article.

## JavaScript

Run a Node.js exercise from the project folder:

```powershell
node Part-1-JavaScript-ES6/Lesson-01/node-es6-demo/index.js
node Part-1-JavaScript-ES6/Lesson-05/node-es6-demo/modules/app.js
```

Lessons 2 and 3 have an `index.html` you can open directly. Lesson 5 uses browser modules and needs an HTTP server. With Python installed, run:

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory Part-1-JavaScript-ES6
```

Open `http://localhost:8000/Lesson-05/browser-es6-demo/`.

## React Native

```powershell
cd mobile
npm.cmd ci
npm.cmd run web
```

Pick lesson 7, 8, 9, or 10, then open an exercise. Run `npm.cmd start` for Expo on a compatible phone or emulator. See the [practice notes](docs/study-guide/README.md) for changes you can try in each example.

The lesson sequence and Expo project setup were adapted from [YarbCry/HybridApp](https://github.com/YarbCry/HybridApp). The lesson browser and layout were redesigned for this version. Expo template materials retain their [MIT license](mobile/LICENSE).
