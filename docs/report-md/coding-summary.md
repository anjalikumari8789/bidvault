## Coding (Source Code) Summary

This section provides a high-level summary of the source code organization and major functional files used in BIDVAULT - The Real Time Auction Platform. Full source code is maintained in the project repository and is organized module-wise for better readability and maintenance.

### Project Folder Structure Overview

- **Backend/**: Contains server configuration, routes, controllers, middleware, and database models.
- **Frontend/**: Contains React application pages, components, styling files, and routing logic.
- **docs/report-md/**: Contains report chapter files and project documentation content.

### Backend Major Files and Purpose

- **Backend/server.js**: Initializes backend server and starts API services.
- **Backend/app.js**: Configures middleware, route mounting, and core app settings.
- **Backend/Database/db.js**: Handles MongoDB connection setup.
- **Backend/Routes/auth.route.js**: Defines customer and seller registration/login APIs.
- **Backend/Routes/auction.route.js**: Defines auction management and bidding-related APIs.
- **Backend/controller/auth.controller.js**: Implements authentication logic for seller and customer modules.
- **Backend/controller/auction.controller.js**: Implements auction creation, update, bid, leaderboard, profile, and winner flow logic.
- **Backend/middleware/auth.middleware.js**: Handles authorization and protected route access.
- **Backend/models/seller.model.js**: Defines seller schema and collection structure.
- **Backend/models/customer.model.js**: Defines customer schema and collection structure.
- **Backend/models/auction.model.js**: Defines auction schema with pricing, timing, and status fields.
- **Backend/models/bidders.model.js**: Defines bidder transaction schema for auction bids.

### Frontend Major Files and Purpose

- **Frontend/src/main.jsx**: Entry point for React rendering.
- **Frontend/src/App.jsx**: Central routing configuration for all pages.
- **Frontend/src/ProductContext.jsx**: Manages shared product/auction state across components.
- **Frontend/src/Pages/LandingPage/LandingPage.jsx**: Displays project landing and navigation entry.
- **Frontend/src/Pages/Seller/Seller.jsx**: Seller module container with nested pages.
- **Frontend/src/Pages/Seller/CreateAuction.jsx**: Handles auction creation form and submission.
- **Frontend/src/Pages/Seller/YourAuctions.jsx**: Displays seller auction records and controls.
- **Frontend/src/Pages/Seller/Statistics.jsx**: Displays seller-side auction analytics.
- **Frontend/src/Pages/Seller/Profile.jsx**: Handles seller profile display and update.
- **Frontend/src/Pages/Customer/Customer.jsx**: Customer module dashboard.
- **Frontend/src/Pages/Customer/LeaderBoard.jsx**: Displays auction-wise bidder ranking.
- **Frontend/src/Pages/Customer/YourBids.jsx**: Displays customer bid history.
- **Frontend/src/Pages/Customer/CustomerProfile.jsx**: Handles customer profile details.
- **Frontend/src/Pages/Products/ProductDisplay.jsx**: Displays available auction products.
- **Frontend/src/Pages/Products/ProductInfo.jsx**: Displays detailed product and auction information.
- **Frontend/src/Pages/Auction/Auction.jsx**: Handles real-time auction and bid participation screen.

### Important Functional Flows (Code-Level)

- Authentication flow for seller and customer accounts.
- Auction CRUD flow for seller operations.
- Real-time bid insertion and highest-bidder tracking flow.
- Auction status transitions (live/ended) and winner processing.
- User profile retrieval and update operations.
- User-specific bid history and leaderboard retrieval APIs.

This coding summary reflects the source code organization used for implementation in place of full code printing in report format.

 
