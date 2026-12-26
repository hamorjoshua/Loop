import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Night Mail',
      shortName: 'Loop',
      description: 'There is one train. Every dispatch starts where the other player left it.',
      bar: '#244f87',
      paper: '#faf9f5',
    }),
  ],
})
