# Investment Calculator

**Live demo:** https://ziadhanii.github.io/Investment-Calculator/

An interactive investment calculator web application that computes annual investment projections—including interest earned, total interest, invested capital, and end-of-year value—based on user-provided initial investment, annual contribution, expected return, and duration.

## Technologies Used

- **Angular 22** (`@angular/core`, `@angular/forms`, `@angular/router`)
- **TypeScript** (~6.0)
- **RxJS** (~7.8.0)
- **Angular CLI** (22.3.2)

## Project Structure

- `src/app/header/` — Application header component
- `src/app/user-input/` — Form component and module for entering investment parameters
- `src/app/investment-results/` — Table component displaying year-by-year investment results
- `src/app/investment.service.ts` — Service handling investment calculation logic
- `src/app/investment-input.model.ts` — TypeScript model for investment input data

## Screenshots

The calculator, annotated. Images live in `docs/screenshots`.

| | |
|:--:|:--:|
| <img src="docs/screenshots/calculator-form.png" alt="Fill in the four values, then press Calculate." width="420"> | <img src="docs/screenshots/results-table.png" alt="The table gives investment value, interest per year, total interest and invested capital for each year." width="420"> |

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/` in your browser.

3. **Build for production:**
   ```bash
   npm run build
   ```
