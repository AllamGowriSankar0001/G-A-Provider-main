# G&A Providers

Responsive React + Vite company website for G&A Providers.

## Run locally

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env.local` to configure the public product destinations, contact details, social links and optional contact-form endpoint. The inquiry form validates its fields and only reports success after the configured endpoint returns a successful response. Without an endpoint, it clearly reports that no inquiry was sent.

## Build

```sh
npm run build
```
