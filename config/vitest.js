import { defineConfig } from 'vitest/config';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    test: {
        // Force the root to be the base project folder (RecipeMaster)
        root: path.resolve(__dirname, '..'), 
        globals: true,
        environment: 'node',
        setupFiles: ['./test/setup.js'], // Paths are now relative to the project root
        include: ['./**/*.{test,spec}.js'], 
        coverage: {
            provider: 'v8',
            reporter: ['text', 'html'],
            include: ['modules/**/*.js', 'routes/**/*.js', 'app.js'],
        }
    }
});