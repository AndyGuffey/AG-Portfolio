# Andy Guffey: portfolio

Personal developer portfolio for **andyguffey.forwardsoftware.co.nz**, styled after
[forwardsoftware.co.nz](https://www.forwardsoftware.co.nz).

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # Vitest + React Testing Library
npm run lint
npm run build
```

- Projects: `lib/projects.ts` (featured client work links to its case study on forwardsoftware.co.nz)
- Experience: `lib/experience.ts` (copied from `forward-software/lib/about.ts`; keep them in step)
- Site details and nav: `lib/site.ts`

## Deploying

1. Import the repo into Vercel as its own project.
2. In the project, go to Settings → Domains and add `andyguffey.forwardsoftware.co.nz`.
3. In AWS Route 53, add a CNAME record for `andyguffey` pointing at the target Vercel shows.

A project demo on its own subdomain works the same way: its own Vercel project, one CNAME, then its URL goes in `links.live`.
