# EmployeeList Testing Guide

## Setup

Testing libraries have been added to `package.json`:
- **Jest**: Test runner
- **React Testing Library (RTL)**: Component testing utilities
- **@testing-library/user-event**: User interaction simulation
- **Babel**: JSX transformation for tests

## Files Created

1. **EmployeeList.test.jsx** - Test file with 6 test cases
2. **jest.config.js** - Jest configuration
3. **.babelrc** - Babel configuration for JSX support
4. **jest.setup.js** - Jest setup with RTL extensions

## How to Run Tests

```bash
# Install dependencies first
npm install

# Run all tests
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run specific test file
npm test EmployeeList.test.jsx
```

## Test Cases Explained

### ✅ Test 1: Renders Employee Management Heading
- Verifies the page loads and displays the title
- Ensures component renders without crashing

### ✅ Test 2: Add Employee Button Exists
- Checks that the "Add Employee" button is present
- Uses accessible role-based queries

### ✅ Test 3: Displays Fetched Employees
- Mocks the API service to return employee data
- Verifies employees are rendered in the table
- Uses `waitFor` to handle async data fetching

### ✅ Test 4: Shows "No Employees" Message
- Tests empty state handling
- Ensures proper UX when no data exists

### ✅ Test 5: Shows Error Message on API Failure
- Mocks API error scenario
- Verifies error message is displayed to user
- Tests error handling flow

### ✅ Test 6: Navigate on Button Click
- Tests user interaction (button click)
- Verifies navigation is triggered
- Uses `userEvent.setup()` for realistic user simulation

## Key Testing Concepts Used

### RTL Queries
```javascript
screen.getByText('text')              // Find by text
screen.getByRole('button')            // Find by accessibility role
screen.getByText(/regex pattern/)     // Find by regex
```

### Async Testing
```javascript
await waitFor(() => {
  expect(screen.getByText('...')).toBeInTheDocument();
});
```

### Mocking
```javascript
jest.mock('../services/employeeService');
employeeService.default.mockResolvedValue(mockData);
```

### User Events
```javascript
const user = userEvent.setup();
await user.click(button);
```

## Tips for Writing More Tests

1. **Test behavior, not implementation** - Focus on what users see/do
2. **Mock external dependencies** - API calls, router navigation
3. **Use data-testid for complex queries** - When role/text isn't sufficient
4. **Keep tests readable** - Clear test names describe what's being tested
5. **Test edge cases** - Empty states, errors, loading states

## Troubleshooting

If tests fail:
1. Run `npm install` to ensure all dependencies are installed
2. Check that `.babelrc` and `jest.config.js` exist
3. Verify mocks are set up before render
4. Use `screen.debug()` to see rendered output
