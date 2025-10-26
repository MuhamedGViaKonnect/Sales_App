React Native Inventory & Sales App
A mobile application built with React Native and SQLite for managing inventory, customers, and sales transactions.

📱 Features
🔐 Authentication
Login screen with email/password validation
using mock api to create authentication

Local authentication (no backend required)

📊 Dashboard
Summary statistics:

Total number of items

Total number of invoices

Total number of customers

Navigation menu to access all features

📦 Inventory Management
Add Items: Name, category, price, quantity

Item List: View all items with details

Categories: Add, edit, delete item categories

Inventory: Stock quantity tracking

👥 Customer Management
Add, edit, and delete customers

Customer details: Name, Phone, Email (optional)

SQLite storage with invoice linking

💰 Sales & Invoicing
Sale Invoice List: View all saved invoices

Create Sale Invoice:

Customer selection dropdown

Date picker for invoice date

Auto-generated invoice numbers

Category-based item selection

Quantity and price input

Automatic calculations:

Extended amount (qty × price)

Total amount

VAT calculation

Due amount

🛠 Technical Stack
React Native with TypeScript

SQLite for local data storage

React Navigation (Bottom Tabs + Stack)

CRUD Operations for all entities

🚀 Installation & Setup
Prerequisites
Node.js (v14 or higher)

npm or yarn

React Native CLI

Android Studio (for Android) / Xcode (for iOS)

Installation Steps
Clone the repository

bash
git clone <repository-url>
cd react-native-inventory-sales
Install dependencies

bash
npm install

# or

yarn install
Install iOS dependencies (macOS only)

bash
cd ios && pod install && cd ..
Start the application

bash

# For Android

npx react-native run-android

# For iOS

npx react-native run-ios
📁 Project Structure
text
src/
├── components/ # Reusable UI components
├── screens/ # Application screens
│ ├── Auth/ # Login screen
│ ├── Dashboard/ # Home dashboard
│ ├── Inventory/ # Item management
│ ├── Customers/ # Customer management
│ └── Transactions/ # Invoicing system
├── database/ # SQLite database setup & operations
├── navigation/ # React Navigation configuration
├── types/ # TypeScript type definitions
└── utils/ # Helper functions & calculations
🗃 Database Schema
Tables
users - User authentication

items - Product inventory

categories - Item categories

customers - Customer information

invoices - Sales invoices

invoice_items - Invoice line items

💳 Invoice Calculations
The application automatically calculates:

Extended Amount: quantity × unitPrice

Subtotal: Sum of all extended amounts

VAT: subtotal × 0.15 (15% VAT rate)

Total Due: subtotal + VAT

🎨 UI/UX Design
Clean, professional business-style interface

Intuitive navigation with bottom tabs

Form validation and user feedback

Responsive design for various screen sizes

🔧 Development
Adding New Features
Create screen components in src/screens/

Define TypeScript interfaces in src/types/

Add database operations in src/database/

Update navigation in src/navigation/

Database Operations
All database operations are handled through the SQLite service with proper error handling and TypeScript support.

📱 Screens
Login Screen - Email/password authentication

Dashboard - Summary and navigation

Items - Inventory management

Customers - Customer CRUD operations

Transactions - Invoice creation and listing
-------------------
Screen Shoots: --------->
<img width="1206" height="2622" alt="Simulator Screenshot - iPhone 16 Pro - 2025-10-26 at 22 40 33" src="https://github.com/user-attachments/assets/f421ff82-afeb-433e-a376-53d4b41c64d8" />
<img width="1206" height="2622" alt="Simulator Screenshot - iPhone 16 Pro - 2025-10-26 at 22 40 40" src="https://github.com/user-attachments/assets/ecb4f393-e595-44e9-84c7-95c85e3fd439" />
<img width="1206" height="2622" alt="simulator_screenshot_3F721718-AFE9-45CB-849F-DC15A8F3F0DC" src="https://github.com/user-attachments/assets/2a429031-27e1-478d-8b95-bc13827674bb" />
<img width="1206" height="2622" alt="simulator_screenshot_F2EFB291-21AC-4719-B17E-CB0AA8C0FC6D" src="https://github.com/user-attachments/assets/0a02e95d-7db1-4532-9a76-8b32a4e3c53e" />
<img width="1206" height="2622" alt="simulator_screenshot_734E4FA4-5B78-4248-B917-E3C2D44E5A5A" src="https://github.com/user-attachments/assets/4a9a2040-cda7-4071-b326-858ab23d1413" />
<img width="1206" height="2622" alt="simulator_screenshot_F0F5D1CF-449F-422E-82EB-A4A7BFB7075B" src="https://github.com/user-attachments/assets/5fe14f87-ee74-4de8-8ed8-fa3fed66303f" />
<img width="1206" height="2622" alt="simulator_screenshot_088D92CF-026D-42CF-A641-4FE235D36E98" src="https://github.com/user-attachments/assets/b2276cdb-8df4-4a86-9590-444927dbf398" />
<img width="1206" height="2622" alt="simulator_screenshot_C621753F-B599-46A3-871E-1A7016BF160B" src="https://github.com/user-attachments/assets/2bf06270-8997-4683-8fd5-4321cce0ff42" />

-------------
Demo Video:-------> https://drive.google.com/file/d/1OLtGhqrBdvijncALBTS_LdKA6WO91_IC/view?usp=sharing
