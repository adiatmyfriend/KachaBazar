KachaBazar

KachaBazar is a web-based marketplace that connects local vegetable vendors with nearby restaurants. It allows vendors to list surplus vegetables at discounted prices and enables restaurants to browse and purchase available products.

The platform includes a freshness classification system that categorizes listed products into three levels: Green, Yellow, and Red.

Project Overview

- Project Name: KachaBazar
- Category: Agriculture / Agritech
- Focus: Reducing food waste and connecting local vegetable suppliers with restaurants.
- SDG: 12 – Responsible Consumption and Production
- SDG Target: 12.3

Live Demo: https://adiatmyfriend.github.io/KachaBazar/

Problem Statement

Local vegetable vendors often have unsold produce at the end of the day, resulting in financial losses and food waste. At the same time, restaurants need affordable sources of fresh vegetables but may have difficulty finding nearby suppliers with surplus stock.

KachaBazar aims to address this problem by providing a marketplace where vendors can list surplus produce and restaurants can discover available products.

Current Development Status

The current implementation is a static frontend prototype developed using:

- HTML
- CSS
- JavaScript

The application runs entirely in the browser. It does not currently use a backend server, database, external API, or authentication service.

Backend, database, and AI integration are planned for future development.

Features

Buyer Interface

- Browse available vegetable listings.
- Search products by name.
- Filter products by category.
- Sort available listings.
- Add products to a shopping basket.
- Adjust product quantities.
- Complete a simulated checkout.
- View product freshness indicators.
- Interact through a demo chat interface.

Seller Interface

- Access a seller dashboard.
- Create product listings.
- Enter product information.
- Upload product images with browser-based previews.
- Display freshness classifications.

Freshness Classification

Products are displayed using three freshness indicators:

- Green: Fresh produce.
- Yellow: Produce with moderate remaining freshness.
- Red: Produce with limited remaining freshness.

These indicators are part of the current prototype and are not yet generated through an automated freshness detection system.

Project Structure

KachaBazar/
│
├── index.html
├── kachabazar.css
├── kachabazar.js
├── LICENSE
└── README.md

Running Locally

1. Clone or download the repository.

git clone https://github.com/adiatmyfriend/KachaBazar.git

2. Navigate to the project directory.

cd KachaBazar

3. Open "index.html" in a modern web browser.

No additional dependencies or build tools are required.

Current Limitations

The current version is intended for demonstration purposes.

- Authentication is simulated. No actual user accounts are created.
- No user credentials are stored or transmitted.
- Product listings are not connected to a persistent database.
- Basket and order information are handled as demo interactions.
- Checkout does not process real payments.
- Chat functionality is a frontend demonstration.
- Freshness classifications are not produced by an AI model.
- The application does not currently support real-time communication between buyers and sellers.

Note: Do not enter real passwords, payment information, or other sensitive personal information into the prototype.

Tools and Resources

- Claude (Anthropic): Assistance with frontend code generation.
- Unsplash: Product and hero images.
- Google Fonts: DM Sans and Manrope typefaces.

License

This project is licensed under the MIT License. See the "LICENSE" (LICENSE) file for details.