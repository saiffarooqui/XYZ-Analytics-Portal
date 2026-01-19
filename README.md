# XYZ Retail Chain - Sales & Quality Analytics Portal

### 1. Project Overview

This project delivers a unified analytics solution for XYZ Retail Chain, consolidating sales performance and operational quality metrics into a seamless web application.

The solution consists of:

Sales Performance Dashboard (Tableau): Analysis of revenue, profit trends, and outlet efficiency.

Quality Control Dashboard (Tableau): Monitoring of defects, returns, complaints, and supplier compliance.

Web Application (React): A branded, responsive wrapper that embeds these dashboards for easy executive access.

### 2. Design Choices

##### A. Architecture & Tech Stack

Framework: React (Vite) was chosen for its lightweight architecture and fast rendering capabilities.

Routing: react-router-dom enables a Single Page Application (SPA) experience, allowing users to switch between Sales and Quality views instantly without reloading the page.

Embedding Engine: The application uses the Tableau JavaScript API (v2) to handle the secure embedding, sizing, and disposal of visualizations.

##### B. UI/UX Strategy

Navigation: A Fixed Sidebar layout was implemented to maximize screen real estate for the data while keeping navigation accessible. This mimics professional SaaS tools (e.g., Jira, Slack).

Branding: The design strictly follows the XYZ Brand Guidelines

Layout Logic: The application uses a Fluid Flexbox Layout. The sidebar is fixed width (240px), and the content area takes up the remaining 100% width. This prevents the "double scrollbar" issue often seen in embedded analytics.

##### C. Tableau Dashboard Design

Sizing: Dashboards utilize Automatic Sizing. This ensures the visualizations reflow and resize dynamically to fit the user's screen, whether they are on a 13-inch laptop or a 27-inch monitor.

Interactivity: A "Card" design pattern was used within Tableau (white containers on grey background) to match the web app's CSS, creating a seamless visual integration.

### 3. Assumptions Made

Data Completeness: The dataset provided (Jan 2024 - Dec 2024) is assumed to represent the full fiscal year.

Environment: The application is designed primarily for Desktop/Laptop usage (1366x768 and above). While responsive, the complex nature of the data is best viewed in landscape mode.

### 4. How to Run the Web App

Prerequisites
Ensure Node.js (v18 or higher) is installed on your machine.
Check by running: node -v

## Installation Steps

Unzip the Source Code (or clone the repository).

Open your terminal or command prompt.

Navigate to the project directory:

Bash

```
cd xyz-analytics
```

Install Dependencies:

Bash

```
npm install
```

Start the Local Server:

Bash

```
npm run dev
```

View the App:

Open your browser and navigate to the URL shown in the terminal (usually http://localhost:5173).
