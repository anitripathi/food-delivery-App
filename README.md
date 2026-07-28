# Food Delivery App 🍔

A full-stack web application for ordering food online. Users can browse a menu, select items, place orders; the admin can manage payment/items/orders. Contains separate frontend and backend systems.

---

## Table of Contents

- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Getting Started](#getting-started)  
  - [Prerequisites](#prerequisites)  
  - [Setup](#setup)  
  - [Running Locally](#running-locally)  
- [Project Structure](#project-structure)  
- [Environment Variables](#environment-variables)  
- [Usage](#usage)  
- [Author](#author)  

---

## Features

- Browse available food items / menu  
- Add to cart & remove from cart  
- Place orders  
- Separate frontend (UI) and backend (API)  
- Admin panel (or endpoints) to manage menu items/orders (if implemented)  
- Error handling & basic validation  

---

## Tech Stack

| Layer      | Technologies                            |
|-------------|-----------------------------------------|
| Frontend    | React / JavaScript / CSS / HTML        |
| Backend     | Node.js / Express                      |
| Database    | (If present) MongoDB / any other DB     |
| Deployment  | (Not deployed yet / Your choice)       |

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (version >= **X.Y.Z**)  
- npm or yarn  
- MongoDB / or access to a database if backend needs it  

### Setup

1. Clone the repo:

   ```bash
   git clone https://github.com/anitripathi/food-delivery-App.git
   cd food-delivery-App
   # Backend
    cd backend
    npm install

    # Frontend
    cd ../frontend
    npm install
   # In one terminal:
    cd backend
    npm start     # or `node server.js` / `nodemon` if configured

    # In another terminal:
    cd frontend
    npm start     # runs the React front-end


