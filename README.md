# APEX GARAGE

Premium automotive service website built with React, TypeScript, Vite, Three.js / React Three Fiber and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Configuration

Edit `src/config.ts` to replace the demonstration address, phone, messaging links and opening hours. Demonstration stats, reviews and photos in `src/App.tsx` must be replaced with verified business information and licensed assets before public launch.

## Booking form / backend

The booking form validates its fields in the browser. Without `VITE_BOOKING_ENDPOINT`, it runs in demo mode and logs the payload to the browser console; no message is sent to a real operator. To receive requests, implement a secure server endpoint and set `VITE_BOOKING_ENDPOINT` in your deployment environment. Keep Telegram bot tokens and other secrets on the server only. The server should validate and rate-limit requests before forwarding them to Telegram.

## 3D scene

The hero car is a procedural Three.js model made from 3D geometry, materials and lights. It does not depend on a remote model file. On low-power devices, reduce Canvas DPR in `src/components/CarScene.tsx` or replace the scene with a static poster fallback.

## Before launch

- Replace all demo contact details, reviews and performance statistics.
- Replace Unsplash demo photos with images you own or have permission to use.
- Connect the booking endpoint and add a real privacy policy / personal-data consent flow appropriate to your jurisdiction.
- Verify map location, messaging links and phone number.


## Deploy to GitHub Pages

1. Upload the complete project source to your repository. Keep the `.github/workflows/deploy.yml` file and the `src` folder. This workflow runs on every branch, so it does not depend on the branch being named `main`.
2. In GitHub open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**. Do not select `Deploy from a branch` for this Vite project.
4. Open the **Actions** tab and wait for **Deploy APEX GARAGE to GitHub Pages** to finish successfully.
5. Open the Pages URL shown in **Settings → Pages**.

The Vite `base: './'` setting is intentional: it keeps generated JS/CSS asset paths valid on a repository subpath such as `https://USERNAME.github.io/REPOSITORY/`. The deployment workflow installs dependencies, builds the site, and publishes the `dist` folder automatically.


## Публикация на GitHub Pages (репозиторий feWs)

1. Распакуйте архив и загрузите **содержимое архива** в корень репозитория `klyx-devs/feWs`, заменив старые файлы. Не загружайте папку проекта целиком внутрь репозитория.
2. В GitHub откройте **Settings → Pages** и выберите **Source: GitHub Actions**.
3. Откройте **Actions** и дождитесь успешного выполнения `Deploy APEX GARAGE to GitHub Pages`.
4. Сайт будет опубликован по адресу `https://klyx-devs.github.io/feWs/`.

Сборка выполняется в GitHub Actions: workflow устанавливает зависимости, запускает `npm run build` и публикует только папку `dist`. Не выбирайте публикацию из корня репозитория или из папки `src`.
