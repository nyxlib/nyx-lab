/*--------------------------------------------------------------------------------------------------------------------*/

import { fileURLToPath, URL } from 'node:url';

import { execSync } from 'node:child_process';

import { defineConfig } from 'vite';

/*--------------------------------------------------------------------------------------------------------------------*/

import vuePlugin from '@vitejs/plugin-vue';
import eslintPlugin from 'vite-plugin-eslint';

/*--------------------------------------------------------------------------------------------------------------------*/

const GIT_RELEASE = {
    gitBranch: execSync('git branch --show-current').toString().trim(),
    gitCommit: execSync('git rev-parse --short HEAD').toString().trim(),
    date: new Date().toISOString(),
};

console.log(GIT_RELEASE);

/*--------------------------------------------------------------------------------------------------------------------*/

// noinspection JSUnusedGlobalSymbols
export default defineConfig({
    plugins: [vuePlugin(), eslintPlugin()],
    define: {
        __GIT_RELEASE__: JSON.stringify(GIT_RELEASE),
    },
    base: './',
    build: {
        chunkSizeWarningLimit: 8000,
        minify: true,
        rollupOptions: {
            output: {
                entryFileNames: 'lab.js',
                chunkFileNames: 'chunks/[hash].js',
                assetFileNames: 'assets/[hash].[ext]',
                manualChunks(id)
                {
                    if(id.endsWith('/src/assets/icons.json'))
                    {
                        return 'icons';
                    }
                },
            }
        }
    },
    esbuild: {
        legalComments: 'none'
    },
    resolve: {
        dedupe: [
            'chartjs-adapter-date-fns',
            'vanilla-calendar-pro',
            'd3-geo-projection',
            'bootstrap-icons',
            '@floating-ui/dom',
            'd3-selection',
            '@date-fns/tz',
            'vuedraggable',
            'echarts-gl',
            'vue-router',
            'bootstrap',
            'chart.js',
            'date-fns',
            'd3-zoom',
            'echarts',
            'marked',
            'pinia',
            'uuid',
            'd3'
        ],
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    server: {
        fs: {
            allow: ['../..']
        }
    }
});

/*--------------------------------------------------------------------------------------------------------------------*/
