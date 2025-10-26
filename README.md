React Native Inventory & Sales App
A mobile application built with React Native and SQLite for managing inventory, customers, and sales transactions.

📱 Features
🔐 Authentication
Login screen with email/password validation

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
