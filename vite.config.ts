import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Third Thief',
      shortName: 'Loop',
      description: 'A heist shared with your own earlier attempts.',
      bar: '#1e4275',
      paper: '#eff3f8',
    }),
  ],
})
