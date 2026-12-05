// Vite 以相對網址打包，讓 GitHub Pages 的子資料夾也能正常讀取資源。
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {offlineBuild} from './build/pwa.js';
import {skyEventsPlugin} from './build/sky-events.js';
export default defineConfig({ base:'./',plugins:[react(),offlineBuild(),skyEventsPlugin()],publicDir:'public' });
