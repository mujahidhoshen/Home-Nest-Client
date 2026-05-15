# Testing Guide

## Unit Testing

### Testing Utilities
```javascript
// Example unit test for a utility function
import { formatPrice } from "../utils/formatters";

describe("formatPrice", () => {
  it("should format price correctly", () => {
    expect(formatPrice(1000)).toBe("$1,000");
  });

  it("should handle rent category", () => {
    expect(formatPrice(500, "rent")).toBe("$500/mo");
  });
});
```

## Component Testing

### Testing React Components
```javascript
import { render, screen } from "@testing-library/react";
import Button from "../components/ui/Button";

describe("Button Component", () => {
  it("renders button with children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    screen.getByText("Click").click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## Integration Testing

### Testing API Calls
```javascript
import { propertyApi } from "../services/api";
import axios from "axios";

jest.mock("axios");

describe("Property API", () => {
  it("fetches all properties", async () => {
    const mockData = [{ id: 1, title: "Property 1" }];
    axios.get.mockResolvedValue({ data: mockData });

    const result = await propertyApi.all();
    expect(result).toEqual(mockData);
  });
});
```

## E2E Testing

### Testing User Flows
```javascript
describe("Property Creation Flow", () => {
  it("user can create a new property", () => {
    cy.visit("/add-property");
    cy.get("input[name=title]").type("New Property");
    cy.get("input[name=price]").type("1000");
    cy.get("button[type=submit]").click();
    cy.contains("Property created successfully").should("be.visible");
  });
});
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test -- formatters.test.js

# Run with coverage
npm test -- --coverage
```

## Test Coverage Goals

- Utilities: 90%+
- Components: 80%+
- Pages: 70%+
- Services: 85%+

## Best Practices

1. Test behavior, not implementation
2. Use descriptive test names
3. One assertion per test when possible
4. Mock external dependencies
5. Keep tests isolated
6. Use fixtures for test data
