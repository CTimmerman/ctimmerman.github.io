
import requireAwaitedAsyncCalls from './require-awaited-async-calls.mjs';

export default [
    {
        ignores: ['node_modules/**']
    },
    {
        files: ['**/*.js'],
        plugins: {
            local: {
                rules: {
                    'require-awaited-async-calls': requireAwaitedAsyncCalls
                }
            }
        },
        rules: {
            'local/require-awaited-async-calls': 'error'
        }
    }
];
