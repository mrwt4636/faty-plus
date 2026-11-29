# Faty Plus website (React + Vite)

A landing page for the Faty Plus home maintenance app. It is built with React and Vite.
The text is Arabic and the page is right-to-left.

This guide is for a beginner on Windows. Follow the steps in order.

## Part 1. Run it on your computer

1. Install Node.js.
   - Go to https://nodejs.org
   - Download the version that says **LTS** and install it. Click Next until it finishes.
   - Restart your computer if the next steps do not work.

2. Open the project folder in a terminal.
   - Open the `faty-plus-react` folder in File Explorer.
   - Click the address bar at the top, type `cmd` and press Enter. A black window opens in that folder.
   - Use Command Prompt (cmd), not PowerShell. PowerShell can block npm on some computers.

3. Check that Node works. Type these and press Enter after each one. Each one should print a version number.
   ```
   node -v
   npm -v
   ```

4. Install the project's packages. This takes a minute and makes a `node_modules` folder. You only do it once.
   ```
   npm install
   ```

5. Start the site.
   ```
   npm run dev
   ```
   The terminal shows a link like `http://localhost:5173/`. Hold Ctrl and click it, or paste it in your browser.
   Change a file in `src` and save it. The page updates by itself.
   Press Ctrl + C in the terminal to stop.

## Part 2. Where things are

- `src/App.jsx` puts the page together
- `src/components/` the parts of the page: Navbar, Hero, Features, Services, AppBanner, Footer
- `src/data.js` the text of the services, features and menu links
- `src/styles.css` all the styling
- `public/images/` the pictures. Replace a picture with a file of the same name.
- `public/fonts/` the Arabic font
- `vite.config.js` the base path setting (see Part 3)

Things to change before you publish:
- The Google Play and App Store buttons and the social icons do not go to real pages yet.
  Put your real links in `src/components/StoreBadges.jsx` and `src/components/SocialIcons.jsx`.
- The pictures were taken from the design image, so they are a little soft.
  Export the originals from Figma and put them in `public/images/` with the same names.

## Part 3. Put it on GitHub and publish it with GitHub Pages

The easiest way is the `gh-pages` package. It is already in `package.json`.

### The base path setting

Open `vite.config.js`. It has this line:

```
base: './',
```

This means "use relative paths". It works on GitHub Pages without any change, whatever your repository is called.
Leave it as it is. If you want the other common setting, change it to your repository name with a slash on each side, for example `base: '/faty-plus-site/'`.

### Steps

1. Make a free account at https://github.com if you do not have one.

2. Install Git from https://git-scm.com/download/win (click Next until it finishes). Then close the cmd window and open a new one.

3. Tell Git who you are (once only). Use your own name and email.
   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

4. On GitHub, click the **+** at the top right, then **New repository**.
   - Repository name: `faty-plus-site` (or any name)
   - Choose **Public**
   - Do not tick "Add a README"
   - Click **Create repository**
   - Copy the address it shows. It looks like `https://github.com/YOUR-NAME/faty-plus-site.git`

5. In the cmd window, in the project folder, send the code to GitHub. Use your own address in the fifth line.
   ```
   git init
   git add .
   git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/faty-plus-site.git
   git push -u origin main
   ```
   A window may ask you to sign in to GitHub. Do it.

6. Publish the site.
   ```
   npm run deploy
   ```
   This builds the site and puts it on a branch called `gh-pages`. Wait until the terminal says `Published`.

7. Turn on GitHub Pages.
   - On your repository page, click **Settings**, then **Pages** in the left menu.
   - Under **Branch**, choose `gh-pages` and the folder `/ (root)`. Click **Save**.
   - Wait one or two minutes and refresh. The page shows your link:
     `https://YOUR-NAME.github.io/faty-plus-site/`

8. When you change something later, save your files and run these four commands:
   ```
   git add .
   git commit -m "Update"
   git push
   npm run deploy
   ```

## Other useful commands

- `npm run build` makes the final site in the `dist` folder.
- `npm run preview` shows the built site on your computer, so you can check it before you publish.
- Do not open `dist/index.html` by double-clicking it. Browsers block it. Use `npm run preview`.
- Any other static host (Netlify, Vercel, Cloudflare Pages) also works: run `npm run build` and upload the `dist` folder.
