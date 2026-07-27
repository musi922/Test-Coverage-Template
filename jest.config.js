export const clearMocks = true;
export const collectCoverage = true;
export const collectCoverageFrom = ['srv/**/*.js'];
export const coveragePathIgnorePatterns = ['/node_modules/', '/gen/', '/dist/', '/srv/external/', '/srv/backend-service/'];
export const coverageReporters = ['clover', 'text', 'lcov', 'html'];
export const coverageThreshold = {
    global: {
        lines: 70,
        functions: 70,
        branches: 60,
        statements: 70
    }
};
export const globalSetup = './test/setup.js';
export const reporters = [
    'default',
    [
        'jest-html-reporters',
        {
            filename: 'test-report.html',
            openReport: false,
            pageTitle: 'Test Report',
            publicPath: './coverage',
        },
    ],
];
export const testEnvironment = 'node';
export const testPathIgnorePatterns = ['/node_modules/', '/dist/', '/gen/', '/app/'];
export const testTimeout = 60000;