import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/booking': {
                target: 'https://restful-booker.herokuapp.com',
                changeOrigin: true,
                rewrite: path => path.replace(/^\/booking/, '/booking'),
            },
            '/auth': {
                target: 'https://restful-booker.herokuapp.com',
                changeOrigin: true,
                rewrite: path => path.replace(/^\/auth/, '/auth'),
            },
        },
    },
});
