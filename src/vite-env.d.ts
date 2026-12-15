/// <reference types="vite/client" />

declare const __APP_VERSION__: string

declare module '*&as=picture' {
  import type { Picture } from 'vite-imagetools'
  const picture: Picture
  export default picture
}
