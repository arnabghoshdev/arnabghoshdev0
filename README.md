# Arnab Ghosh — Portfolio

A personal portfolio for Arnab Ghosh, a Full Stack Developer with enterprise application experience and hands-on software and Generative AI projects. The site includes selected work, technical skills, professional experience, and contact details.

**Live portfolio:** [arnabghoshdev-20.vercel.app](https://arnabghoshdev-20.vercel.app)

## Pages

- **Home** (`/`) — professional introduction, experience highlights, featured project, selected work, and technical expertise.
- **About** (`/about`) — career story, professional experience, education, current learning, and engineering philosophy.
- **Engineering** (`/skills`) — technical skills grouped by discipline and experience level.
- **Work** (`/projects`) — Kanai, selected projects, and the Engineering Playground.
- **Contact** (`/contact`) — contact details and a message form.

## Featured work

- **Kanai — Personal AI Companion:** a Python application exploring multi-provider LLMs and persistent conversation history.
- **EazyBuy:** full-stack e-commerce application.
- **VibeCheck:** YouTube comment sentiment analysis.
- **ShadowConnect:** anonymous feedback application.
- **Music Academy:** course discovery interface.
- **JavaScript Projects Collection:** browser-based JavaScript applications and experiments.
- **Currency Converter** and **Game of Life:** independent browser projects.

The project cards link to their repositories and live applications where available.

## Built with

- Next.js 14 and React 18
- TypeScript, HTML, and CSS
- Tailwind CSS
- Nodemailer and Google APIs for the contact form’s Gmail OAuth2 flow
- Vercel for hosting

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To make the contact form send email, configure these environment variables in a local environment file and in the deployment environment:

```text
CLIENT_ID=
CLIENT_SECRET=
REDIRECT_URI=
REFRESH_TOKEN=
```

Keep real credentials private; do not commit them to the repository.

## Useful commands

```bash
npm run dev    # Start the development server
npm run lint   # Run Next.js lint checks
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Repository structure

```text
src/
├── app/                 # Routes and API handlers
├── components/          # Shared UI and portfolio components
├── helper/              # Server-side helpers
├── Certificates.json    # Certificate data
└── CountryCodes.json    # Country calling codes for the contact form
public/                  # Project previews, certificates, résumé, and site assets
```

## Contact

- Email: [arnabghoshdev0@gmail.com](mailto:arnabghoshdev0@gmail.com)
- GitHub: [github.com/arnabghoshdev](https://github.com/arnabghoshdev)
- LinkedIn: [linkedin.com/in/arnabghoshdev](https://www.linkedin.com/in/arnabghoshdev/)
