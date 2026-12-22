# Student Project Hub

A responsive, frontend-only academic services website built with React, Vite, Tailwind CSS, React Router, Lucide, React Hot Toast and Framer Motion. Service, pricing and FAQ content is stored locally in JavaScript. Inquiry forms open a pre-filled WhatsApp message; the site does not store or submit form data to a backend.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL after startup. To create a production build, run `npm run build`.

## Set your WhatsApp number

The WhatsApp coordinators are configured in `src/utils/whatsapp.js`: the female coordinator is `917028232975` and the male coordinator is `919370668268`. Replace only the values if you need different full international numbers with country code and digits only. Also replace the sample email address and Instagram handle in `src/components/Footer.jsx` with your contact details.
