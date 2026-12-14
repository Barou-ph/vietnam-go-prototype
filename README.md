# Vietnam Go — Cinematic Smart City Prototype

Web prototype built with Next.js 14 + React + TypeScript. All traffic figures and route times are **illustrative simulated data**, not live traffic data or a deployed traffic-control integration.

## Requirements
- Node.js 20 LTS (18.17+ may work)
- npm
- Git (optional, for version control)

## Run locally (Windows PowerShell)
```powershell
cd vietnam-go-prototype
npm install
npm run dev
```
Open http://localhost:3000

Stop with `Ctrl + C`.

## Production build
```powershell
npm run build
npm start
```

## Git setup
```powershell
git init
git add .
git commit -m "Build Vietnam Go interactive prototype"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/vietnam-go-prototype.git
git push -u origin main
```
Create the GitHub repository first; replace the URL placeholder with the repository URL.

## Deploy to Vercel
1. Push the repository to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import `vietnam-go-prototype`.
4. Framework: Next.js; Build command `npm run build`; Output defaults are fine.
5. Click Deploy. No environment variables are required.

## Demo flow (about 3 minutes)
1. **Tổng quan** — introduce the An Phu congestion prediction and AI insight.
2. **Lộ trình đa phương thức** — switch motorbike / Metro + feeder bus; select route A/B/C.
3. **Phân tải thông minh** — explain why everyone should not be sent to the same fastest road; run simulation.
4. **An toàn hành trình** — show intersection and road-safety warnings.
5. **Go Rewards** — show incentives for public transport and allocated routes.
6. **Trung tâm điều hành** — show traffic forecast, simulated bus priority and VMS board; finish with system architecture.

## Important demo wording
Say "prototype", "mô phỏng", "dự báo minh họa" and "đề xuất". Do not claim that the prototype is connected to real traffic cameras, live GPS, actual signal controllers, or government systems. Real deployment requires data feeds, approvals and integration with competent authorities.
