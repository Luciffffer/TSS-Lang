import tssPlugin from 'tss-vite-plugin';

export default {
    plugins: [
        tssPlugin()
    ],
    build: {
        emptyOutDir: true,
        outDir: '../dist'
    },
    root: 'src',
    publicDir: '../public'
}
