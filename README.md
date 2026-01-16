🧪 Playwright Automation Testing — OrangeHRM
📄 Overview

This repository contains a UI Automation Testing project built using Playwright with JavaScript.
The automation covers end-to-end CRUD (Create, Read, Update, Delete) functionality on the OrangeHRM demo application, implemented using the Page Object Model (POM) design pattern.

🛠️ Tech Stack
- Playwright
- JavaScript (Node.js)
- Page Object Model (POM)
- OrangeHRM Demo Application

tests/
├─ pages/
│  ├─ LoginPage.js        # Login actions & locators
│  └─ EmployeePage.js    # Employee CRUD actions
└─ specs/
   └─ employee.spec.js   # End-to-end test scenario

✅ Automated Test Scenarios
- Login using valid credentials
- Create a new employee
- Update employee information
- Search employee data
- Delete employee record
- Verify deleted data is no longer displayed

▶️ How to Run the Test
1️⃣ Install dependencies
- npm install
2️⃣ Run Playwright test
- npx playwright test --headed
3️⃣ View HTML report
- npx playwright show-report
🔐 Test Credentials
- Username: Admin
- Password: admin123

🧩 Key Implementation Details
- Page Object Model for better code maintainability
- Reusable page methods and locators
- Clear separation between test logic and UI interactions
- End-to-end CRUD flow validation

🌐 Application Under Test
OrangeHRM Demo
https://opensource-demo.orangehrmlive.com

👤 Author
Agung Priyadi
Junior QA Automation Engineer
Playwright | UI Automation | Manual & Automation Testing
GitHub: https://github.com/agungpriyadi97

🎯 Why This Project Matters
This project demonstrates:
- Real-world automation scenario
- Clean test architecture
- Practical Playwright implementation
- Readiness for professional QA Automation roles