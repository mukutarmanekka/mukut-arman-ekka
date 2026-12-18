# Mukut Arman Ekka — Portfolio

A lightweight, responsive personal portfolio built with plain HTML, CSS and JavaScript. No framework or build step is required.

## Run locally

Open `index.html` in a browser, or from this folder run:

```powershell
python -m http.server 5500
```

Then visit http://localhost:5500.

## Update your details

- **Name, email and profile links:** edit `data/site-config.js`.
- **Projects:** edit `data/projects.js`. Add a new object to `window.PORTFOLIO_PROJECTS`, or update/remove an existing one.
- **Styling:** edit `styles.css`.
- **Page structure:** edit `index.html`.

### Add a project

Copy an existing object in `data/projects.js` and update:

- `number`: display number
- `title`: project name
- `category`: Data Engineering, Machine Learning, or Software
- `year`: project year
- `description`: short project summary
- `tags`: array of technology labels
- `link`: repository or live demo URL (leave empty when no public link is available)

The project list and category filters update automatically from this data file.

## Before publishing

1. Verify the email, GitHub and LinkedIn destinations in `data/site-config.js`.
2. Keep the latest resume PDF in `assets/` and update the relative `resume` path in the config when replacing it.
3. Verify project descriptions, dates, technologies and repository links in `data/projects.js`. The AI Career Guidance project currently has no public repository link.
4. Deploy the contents of this folder to GitHub Pages, Netlify, Vercel static hosting, or any static web host.
5. After deployment, test the resume download, external links and contact form on the public domain. Activate FormSubmit using its confirmation email before relying on contact submissions.

The site is plain HTML, CSS and JavaScript. There is no package manager, build step, or server-side runtime requirement.

## Contact form

The contact form uses FormSubmit's standard HTML POST endpoint and sends submissions to the address configured in the form action in `index.html`. This avoids cross-origin AJAX/CORS dependencies. No API keys, SMTP credentials, backend, or environment variables are required by this static site.

Before the form can deliver its first message, deploy the site and submit a real test message. FormSubmit sends an activation email to the recipient address; confirm that email to activate delivery. After FormSubmit accepts a submission, it redirects visitors back to the portfolio with a success status. If the service is not activated or rejects a submission, FormSubmit displays its own error or activation response instead of showing a false success message.

The form includes required-field and email validation plus a honeypot spam field. To change the recipient, update the FormSubmit AJAX URL in the form's `action` attribute in `index.html`.

## Design notes

The visual direction combines an editorial portfolio layout, oversized typography, restrained lime accents, an abstract data-orbit illustration, a selected-work list, and small interaction details. It is responsive and respects reduced-motion preferences.
