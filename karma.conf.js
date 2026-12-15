// Los reducers son TypeScript puro, por eso se prueban en Chrome sin emulador
module.exports = (config) => {
  config.set({
    frameworks: ['jasmine'],
    files: [{ pattern: 'tests/**/*.spec.ts', watched: false }],
    preprocessors: { 'tests/**/*.spec.ts': ['esbuild'] },
    esbuild: { target: 'es2020' },
    plugins: ['karma-jasmine', 'karma-chrome-launcher', 'karma-junit-reporter', 'karma-esbuild'],
    reporters: ['progress', 'junit'],
    junitReporter: { outputDir: 'test-results', outputFile: 'resultados.xml', useBrowserName: false },
    browsers: ['ChromeHeadless'],
    singleRun: true,
  });
};
