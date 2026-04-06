KN FinSight – Finance Dashboard UI

Overview:
KN FineSight is a finance dashboard application that I developed to manage and visualize financial data in a structured and user-friendly way. The goal of this project was to build a clean and interactive interface where users can track their balance, income, and expenses.
While building this project, I occasionally used AI tools for guidance, but the implementation, design decisions, and logic were done by me.

Features:

Financial Summary:
The dashboard displays key financial metrics such as total balance, total income, and total expenses. These values are calculated dynamically based on the transaction data and updated in real time.

Data Visualization:

To make the data more understandable, I implemented charts:
A trend chart to show how the balance changes over time
A category-based chart to represent spending distribution
These charts help users quickly analyze their financial activity.

Transaction Management:
The application includes a transaction section where all records are listed.
Users can search transactions by name or category
Filtering helps in quickly locating specific entries
Role-Based Access

I implemented a simple role-based system:
Viewer mode allows only viewing data
Admin mode enables adding, editing, and deleting transactions

This helped me understand basic access control in frontend applications.

Insights Section:
The app provides basic insights such as identifying the highest spending category and simple comparisons. This adds more value beyond just displaying data.

Theme Support:
The dashboard supports both light and dark themes. Users can switch between them, and the preference is maintained.

Data Persistence:
I used localStorage to store the data so that it remains available even after refreshing the page. This simulates basic persistence without using a backend.

Tech Stack:
React (with Vite)
Material UI for components and styling
Custom CSS for additional design
Redux Toolkit for state management
Recharts for data visualization
Framer motion for some transition

Project Structure
src/
  components/   - Header, Sidebar, reusable UI parts
  pages/        - Dashboard, Transactions, Insights
  store/        - Redux slices for UI and transactions
  assets/       - Images and icons
  main.jsx      - Entry point
Pages in the Application
Dashboard

Displays overall financial summary and charts.

Transactions:
Shows the list of transactions with search and filter functionality. Admin actions are also handled here.

Insights:
Displays calculated observations based on user data.

What I Learned:
Through this project, I improved my understanding of:

Managing application state using Redux
Structuring a React project properly
Working with charts and visualizing data
Handling user interactions and conditional UI
Implementing responsive layouts
Conclusion

This project helped me gain practical experience in building a complete frontend application with structured data, reusable components, and interactive UI.

Developed by:
Kirubhanidhi T