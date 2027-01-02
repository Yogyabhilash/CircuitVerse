const STYLE_EXTENSION_RE = /\.(css|less|sass|scss)(\?.*)?$/;
const VIRTUAL_STYLE_ID = '\0virtual:circuitverse-style-stub';

/**
 * Vite plugin that stubs stylesheet and webfont imports during Vitest runs,
 * matching the previous identity-obj-proxy mapper in jest.config.js.
 */
function stubStylesPlugin() {
    return {
        name: 'circuitverse-stub-styles',
        enforce: 'pre',
        resolveId(id) {
            if (STYLE_EXTENSION_RE.test(id) || id === 'typeface-nunito') {
                return VIRTUAL_STYLE_ID;
            }
            return null;
        },
        load(id) {
            if (id === VIRTUAL_STYLE_ID) {
                return 'export default {};';
            }
            return null;
        },
    };
}

module.exports = {
    plugins: [stubStylesPlugin()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./vitest.jquery-globals.js', './vitest.setup.js'],
        include: ['simulator/spec/**/*.spec.js'],
        exclude: [
            '**/node_modules/**',
            '**/cv-frontend-vue/**',
        ],
        css: false,
        maxWorkers: '50%',
    },
};
