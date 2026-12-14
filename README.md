# curriculo

My personal portfolio: projects, experience, education and skills, in Portuguese and English.

It's a static site (HTML, CSS and JavaScript, no build step).

| File | What's in it |
|---|---|
| `projects.js` | The projects (a GitHub link is enough) |
| `cv.js` | Profile, experience, education, skills, section order |
| `translations.js` | All the text, in every language |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
npx http-server -p 8080 .
```

## Run it on a server with Docker

```bash
git clone https://github.com/SantosTiago-Dias/curriculo.git
cd curriculo
docker compose up -d --build
```

The site is then on port **8080** (change it in `docker-compose.yml`).

To update it after pushing changes:

```bash
git pull
docker compose up -d --build
```

Without Compose:

```bash
docker build -t portfolio .
docker run -d -p 8080:80 --name portfolio --restart unless-stopped portfolio
```
