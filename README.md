# Module-Based Workflow UI

![View Mode](./src/assets/screeshot1.png)
![Edit Mode](./src/assets/screenshot2.png)
![Highlights](./src/assets/screenshot3.png)

## Tech Stack & Setup

I chose the most common and widely used tools for building this application for speed and simplicity.

- **React 18 & TypeScript:** For building robust, type-safe UI components.
- **Vite:** Chosen over Create React App (CRA) for its blazing-fast HMR (Hot Module Replacement) and optimized build process, ensuring quick development cycles.
- **Tailwind CSS (v4):** Utilized for utility-first styling, enabling rapid UI prototyping and consistent design systems without leaving the HTML/JSX.
- **Formik & Yup:** Used for form state management and schema-based validation, ensuring data integrity (e.g., enforcing at least one role selection per category).

### Running Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

## 🛠️ Implementation Decisions & Assumptions

During development, several choices were made to align the implementation closely with the provided UI reference screenshots while ensuring a functional data flow.

### 1. Data Structure & State Management

I opted to use the actual data structures seen in the reference screenshots (e.g., Beneficiaries, Bills, Payments) rather than generic placeholder data. This made it easier to verify the UI against the design.

For state persistence, **Local Storage** is used.

- On initial load, the app hydrates from Local Storage.
- If no data is found, it falls back to a predefined `initialWorkflowData` object.
- Upon clicking "Update", the Formik state is validated and written back to Local Storage.

### 2. Change Highlighting (The Amber UI)

To implement the requirement of highlighting newly edited fields, the app maintains a "snapshot" of the last saved state. While in "Edit Mode", any deviation from this snapshot triggers the conditional Tailwind classes on the specific checkbox or toggle switch.

### 3. The "Subscripts" (Executor Count)

In the reference screenshots, certain L3 Executor fields displayed a blue superscript number (e.g., L3²).

- **Assumption:** I interpreted this to represent an `executorCount` (e.g., requiring 2 executors for a specific module).
- **Implementation:** I added an `executorCount` property to the `Module` data model. If this count is greater than 1, a small absolute-positioned badge renders next to the L3 label in both view and edit modes.

### 4. Category-Level Interactivity

The screenshots indicated that the category headers themselves possessed checkboxes and mandate toggles.

- **Implementation:** I implemented the category header to act as a summary/aggregate control.
- In View Mode, the category header displays a checkmark if _any_ of its child modules have that role enabled.
- In Edit Mode, clicking the category-level Mandate toggle acts as a "Select All / Deselect All" switch for all child modules within that category.

### 5. Custom UI Elements

Standard HTML checkboxes and radio buttons were insufficient to match the provided design.

- I used Heroicons for the checkmark icon and the toggle switch.
