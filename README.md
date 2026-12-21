This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Probar desde un teléfono

Conecta el teléfono y la computadora a la misma red y abre
`http://192.168.0.154:3000` en el teléfono. Esa es la dirección local
configurada actualmente en `next.config.ts` para permitir los recursos de
desarrollo de Next.js.

Si cambia la dirección de la computadora, puedes indicarla antes de iniciar el
servidor. En PowerShell:

```powershell
$env:DEV_LAN_HOST="192.168.0.154"
npm run dev
```

Reemplaza la dirección por la IPv4 actual (consulta `ipconfig`). Reinicia el
servidor si cambias la configuración y asegúrate de que el firewall permita
conexiones al puerto 3000 desde la red local.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
