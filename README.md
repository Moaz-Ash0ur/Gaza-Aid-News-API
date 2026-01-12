# Aid News API

## 📌 Project Description

This project is a **simple university web application** developed to apply and practice **Node.js concepts**, **MongoDB**, and the **MVC (Model–View–Controller) architecture**.

The application automatically collects and displays the **latest aid-related news in Gaza** by scraping data from an external website, storing it in a database, and exposing it through RESTful APIs.

---

## 🎯 Project Objectives

- Practice backend development using **Node.js**
- Apply **MVC Architecture**
- Work with **MongoDB** database
- Implement **Web Scraping**
- Build **RESTful APIs**
- Apply basic data filtering, sorting, and pagination

---

## 🔗 Data Source

The news is scraped from the following website:

https://www.motqdmon.com/search/label/المساعدات

The application:

- Scrapes **news titles and published dates only**
- Reads data from the **first 10 pages**
- Prevents duplicate records from being stored in the database

---

## 🛠️ Technologies Used

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **Axios**
- **Cheerio** (for web scraping)

---

## 📡 API Features

### 🔹 Get News (with filtering)

- Retrieve news from the database
- Supports:
  - Sorting by date
  - Sorting by number of likes
  - Pagination

### 🔹 Like a News Item

- Visitors can add a **like** to any news item
- Each request increases the like counter by 1

---
## How to Run

1. Install Node.js
2. Run: npm install
3. Create .env file using .env.example
4. Run: npm run dev


