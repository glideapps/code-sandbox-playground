# Instructions for Coding Agents

This is a Glide JS Code Sandbox environment. Follow these instructions when writing code in this repository.

## Core Requirements

### The `run` Function
- Edit ONLY `code.js` to implement your logic
- The file MUST export a function named `run`
- The function can be `async` or synchronous
- The function takes exactly ONE parameter: a JSON object
- The function MUST return a JSON-serializable object
- All code logic must be in `code.js` - no other code files can be imported

### Available Packages
You can ONLY import these packages:
- `lodash` - Full lodash utility library
- `date-fns` - Date manipulation and formatting
- `ms` - Convert time strings to milliseconds (e.g., "2 days" -> 172800000)
- `uuid` - Generate UUIDs
- `fast-deep-equal` - Deep equality comparison

Import syntax:
```javascript
import _ from 'lodash';
import { format, addDays } from 'date-fns';
import ms from 'ms';
import { v4 as uuidv4 } from 'uuid';
import equal from 'fast-deep-equal';
```

### Restrictions
- NO other npm packages can be added or used
- NO other local files can be imported
- NO file system operations
- NO network requests (unless using allowed packages)
- Input and output must be JSON-serializable (no functions, undefined, symbols, etc.)

## Testing Your Code

### Running Code
Use this command to test your implementation:
```bash
npm start -- '{ "your": "input" }'
```

The JSON input must be properly quoted and escaped for the shell.

### Running Tests
```bash
npm test
```

### Writing Tests
Add tests to `code.test.js` using Node's built-in test runner:

```javascript
import { test, describe } from 'node:test';
import assert from 'node:assert';
import { run } from './code.js';

describe('feature name', () => {
  test('should do something', async () => {
    const result = await run({ input: 'value' });
    assert.strictEqual(result.expected, 'value');
  });
});
```

### Available Assertions
- `assert.strictEqual(actual, expected)` - Strict equality (===)
- `assert.deepStrictEqual(actual, expected)` - Deep equality
- `assert.ok(value)` - Truthy check
- `assert.notStrictEqual(actual, expected)` - Not equal
- `assert.throws(() => code)` - Expect error

## Development Workflow

1. **Understand the requirements** - Read what the user wants the function to do
2. **Plan the implementation** - Think about which packages to use
3. **Write the code** - Edit `code.js` with the `run` function
4. **Write tests** - Add tests to `code.test.js`
5. **Run tests** - Execute `npm test` to verify
6. **Test with real input** - Use `npm start` with example JSON
7. **Iterate** - Fix any issues and re-test

## Example Implementation

```javascript
import _ from 'lodash';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

export async function run(input) {
  // Process input
  const processed = _.mapValues(input, (value) => {
    if (typeof value === 'string') {
      return _.upperCase(value);
    }
    return value;
  });

  // Return JSON output
  return {
    id: uuidv4(),
    timestamp: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    originalInput: input,
    processedData: processed
  };
}
```

## Common Patterns

### Working with dates
```javascript
import { format, addDays, subDays, differenceInDays } from 'date-fns';

const now = new Date();
const future = addDays(now, 7);
const formatted = format(future, 'yyyy-MM-dd');
```

### Working with lodash
```javascript
import _ from 'lodash';

const grouped = _.groupBy(items, 'category');
const unique = _.uniq(array);
const sorted = _.sortBy(items, ['date', 'name']);
```

### Generating IDs
```javascript
import { v4 as uuidv4 } from 'uuid';

const id = uuidv4(); // '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
```

### Time conversions
```javascript
import ms from 'ms';

const milliseconds = ms('2 days'); // 172800000
const str = ms(60000); // "1m"
```

### Deep equality
```javascript
import equal from 'fast-deep-equal';

if (equal(obj1, obj2)) {
  // Objects are deeply equal
}
```

## Debugging

Use `console.log()` in your code - output will appear when running:
```bash
npm start -- '{ "debug": true }'
```

## Error Handling

Handle errors gracefully:
```javascript
export async function run(input) {
  try {
    // Your logic
    return { success: true, result: data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
```

## Before Committing

Always run both commands to ensure everything works:
```bash
npm test && npm start -- '{ "test": "input" }'
```

## Key Reminders

- ✅ Export a function named `run` from `code.js`
- ✅ Take one JSON object parameter
- ✅ Return a JSON-serializable object
- ✅ Only use allowed packages
- ✅ Write tests in `code.test.js`
- ❌ Don't modify `runner.js` or `package.json`
- ❌ Don't import other local files
- ❌ Don't add new packages
- ❌ Don't use file system or network operations (unless via allowed packages)
