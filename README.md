# Michael-Angel Cevallos — portfolio

Open index.html in a browser to preview the GitHub Pages package. No build or package installation is needed.

## Publish on GitHub Pages

Keep a copy of your current site or create a branch before replacing files. Copy the contents of this package into the folder already published by Michael-AngelCevallos.github.io so index.html is at the same level as the previous homepage. Keep the existing .git folder, any custom domain configuration and unrelated project folders. Review the diff, commit, and push to your Pages publishing branch.

## Add a project

1. Put the screenshot in img, for example img/weather.webp.
2. In projects.js copy a project object, including the braces and comma. Put it first for top billing. An example is below.
3. The first image is the cover. The category automatically creates a filter. Omit repo for private work. Use your own trusted text and escape apostrophes in single-quoted strings.
4. Save, refresh index.html and check the card, gallery and repository link.

```js
{
  name: "Weather dashboard",
  category: "Web",
  areas: ["front", "api"],
  tags: ["JavaScript", "CSS"],
  summary: "One sentence about what someone can do.",
  story: "Describe your role, the main constraint, and how you solved it.",
  images: ["img/weather.webp"],
  repo: "weather-dashboard"
},
```

For OpenGL Desktop, replace desk.svg in the images array with the path to your actual render, update the caption and add repo once the source is public.

## Connect projects to your universe

Edit the **areas** array in each project in **projects.js**. One project can appear under multiple destinations. The gallery filter uses **category** separately. Project order follows the order in the file. No build is required.

| ID | Destination | Object |
| --- | --- | --- |
| full | Full-stack development | Spiral galaxy |
| front | Frontend development | Blue planet |
| back | Backend development | Red planet |
| data | Databases | Star cluster |
| security | Cybersecurity | Black hole |
| ai | Artificial intelligence | Nebula |
| graphics | Computer graphics | Ringed planet |
| algorithms | Data structures & algorithms | Binary stars |
| api | APIs & integrations | Satellite |
| architecture | Software architecture | Space station |

For example, use `areas: ["ai", "data"]` to show a machine learning project in two places. Empty destinations display “On the horizon” until they have a matching project. Counts update on reload. Edit the short introduction and tools for each discipline at the top of **universe.js** as your experience changes. Its **pos** and **mobile** coordinates are percentages from the left and top of the sky. To add a brand new discipline, copy a destination, give it a unique ID and positions, and add a matching icon style in **style.css**.

Hover or use Tab to see destination labels. Click, tap or press Enter to explore. The Explore universe directory is an alternative to the sky. Escape closes the current layer. The pause control and reduced-motion preference disable the zoom.

**index.html** holds the bio, skills, email and GitHub links. **style.css** sets the colors and layout. **cosmos.webp** is the panoramic artwork. **app.js** powers navigation, filters, project dialogs and email copying. **LICENSE.txt** covers the Inter font.
