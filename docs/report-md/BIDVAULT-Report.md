

---

# abstract.md

In today’s rapidly growing digital environment, traditional auction processes that rely on manual record keeping, physical participation, and disconnected communication methods have become inefficient, time-consuming, and error-prone. Managing auction listings, bidder participation, bid updates, and winner declaration manually creates delays, increases paperwork, and reduces transparency for both organizers and participants. The BIDVAULT - The Real Time Auction Platform is designed to provide a centralized, web-based solution for secure and efficient auction management. The system allows sellers to register, create auctions, update listings, monitor auction statistics, and manage their auction records, while customers can register, explore live and ended auctions, place bids in real time, track bid history, view leaderboard positions, and manage profile details. The platform is developed using the MERN-based architecture with React for the frontend interface, Node.js and Express.js for backend services, and MongoDB for data storage, along with supporting technologies such as JWT authentication, bcrypt, and automated scheduling/email utilities. This project improves operational productivity by automating auction workflows, reduces manual documentation and paperwork, provides centralized and structured data management, and offers a user-friendly interface for continuous participation. Overall, the system ensures faster processing, improved accuracy, better transparency, and enhanced user experience in real-time online auction activities.



---

# acknowledgement.md

## Acknowledgement

I am using this opportunity to express my gratitude to everyone who supported me throughout the course of this project. I am thankful for their aspiring guidance and friendly advice during the project work. I am sincerely grateful to them for sharing their truthful and illuminating views on a number of issues related to the project. There are many who helped me with this project and I want to thank them all from the core of my heart.

I express my warm thanks to my respected guide [YOUR GUIDE NAME], for allowing me to use the facilities available and also helping me to coordinate my project.

Furthermore, I would also like to acknowledge with much appreciation the crucial role of faculty members on this occasion.

Last but not least, I would like to thank my friends who helped me to assemble the parts and gave valuable suggestions about the project.
 



---

# bibliography.md

## Bibliography

### For Node.js / Express.js

- https://nodejs.org/en/docs
- https://expressjs.com/
- https://www.geeksforgeeks.org/node-js/

### For PHP / Laravel (Reference Study)

- https://www.php.net/
- https://laravel.com/docs
- https://www.w3schools.com/php/

### For MongoDB / MySQL

- https://www.mongodb.com/docs/
- https://www.mongodb.com/
- https://www.mysql.com/
- https://dev.mysql.com/doc/

### For React / Tailwind / Bootstrap

- https://react.dev/
- https://tailwindcss.com/docs
- https://getbootstrap.com/docs/

### For Development Tools and Hosting

- https://code.visualstudio.com/docs
- https://www.apachefriends.org/
- https://www.wampserver.com/
- https://laragon.org/docs/

### General Learning References

- https://www.w3schools.com/
- https://www.geeksforgeeks.org/

 



---

# coding-summary.md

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

 



---

# conclusion.md

## Conclusion

The project titled **BIDVAULT - The Real Time Auction Platform** was deeply studied and analyzed to design and implement the system successfully. It was developed under the guidance of an experienced project guide. All the current requirements and possibilities were taken care of during the project development.

BIDVAULT is a **web-based application** which secures and manages important auction information including seller records, customer records, product listings, and bid history details. It helps in effective auction creation, real-time bidding, winner tracking, and centralized management.

The system has been successfully implemented and tested in a working environment, allowing both seller and customer users to access the application through a web browser with role-based authentication.

Thus, the system provides a reliable and efficient solution for real-time auction management in organizations, academic projects, and business platforms where transparency, speed, and data accuracy are essential.

 



---

# database-design.md

## Database Design

Database design defines how data is stored, linked, and managed for system operations. In BIDVAULT - The Real Time Auction Platform, MongoDB is used as the primary database. For report documentation, collection structures are presented in table-style format similar to relational design representation.

### tblseller (Seller Collection)

**Table Purpose:** This table stores seller account details and company information used for auction creation and seller profile management.

| Column Name | Data Type | Constraints | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Primary Key, Auto Generated | Unique identifier for seller record |
| username | String | Required, Unique, Min 5, Max 50 | Seller login username |
| email | String | Required, Unique | Seller email for authentication |
| password | String | Required, Min 8 | Hashed account password |
| contact | String | Required, Unique, Length 10 | Seller contact number |
| company_name | String | Required | Registered company name |
| address | String | Default "" | Seller address |
| total_auctions | Number | Default 0 | Total auctions created by seller |
| company_email | String | Default "" | Company email address |
| company_address | String | Default "" | Company address details |
| country | String | Default "" | Seller country |
| state | String | Default "" | Seller state |
| GSTIN_No | String | Default "" | Company tax registration number |

### tblcustomer (Customer Collection)

**Table Purpose:** This table stores customer account details, profile information, and customer-level auction summary data.

| Column Name | Data Type | Constraints | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Primary Key, Auto Generated | Unique identifier for customer record |
| username | String | Required, Unique, Min 3, Max 15 | Customer login username |
| email | String | Required, Unique | Customer email for authentication |
| password | String | Required, Min 8 | Hashed account password |
| contact | String | Required, Unique, Length 10 | Customer contact number |
| fullname | String | Default "" | Full name of customer |
| Gender | String | Default "" | Gender field |
| address | String | Default "" | Customer address |
| nearby_location | String | Default "" | Nearby location details |
| auctions_won | Number | Default 0 | Number of auctions won |
| totalMoney_spent | Number | Default 0 | Total amount spent by customer |
| createdAt | Date | Default Current Date | Account creation time |

### tblauction (Auction Collection)

**Table Purpose:** This table stores product-level and auction-level records including timing, pricing, status, and owner mapping.

| Column Name | Data Type | Constraints | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Primary Key, Auto Generated | Unique identifier for auction record |
| title | String | Required, Unique, Min/Max Length | Auction title / product title |
| description | String | Required | Detailed product description |
| category | String | Required | Product category |
| condition | String | Required | Product condition |
| product_image | String | Default "" | Product image path/url |
| starting_bid | Number | Default 0 | Initial bid amount |
| current_bid | Number | Default 0 | Current highest bid |
| min_increment | Number | Default 0 | Minimum bid increment amount |
| commission | Number | Default 0 | Commission amount |
| start_time | Date | Required | Auction start date and time |
| end_time | Date | Required | Auction end date and time |
| isLive | Boolean | Default false | Auction live status |
| isEnded | Boolean | Default false | Auction end status |
| created_By | ObjectId | Required, Foreign Key (Seller) | Seller reference who created auction |
| highest_bidder | ObjectId | Foreign Key (Customer), Default null | Customer reference with highest bid |

### tblbidders (Bidders Collection)

**Table Purpose:** This table stores bid transaction records for each auction and customer participation.

| Column Name | Data Type | Constraints | Description |
| --- | --- | --- | --- |
| _id | ObjectId | Primary Key, Auto Generated | Unique identifier for bidder record |
| productId | ObjectId | Foreign Key (Auction), Default null | Linked auction id |
| customerId | ObjectId | Foreign Key (Customer), Default null | Linked customer id |
| username | String | Required | Bidder username |
| email | String | Required | Bidder email |
| bidAmount | Number | Required, Default 0 | Bid value submitted |
| bidTime | Date | Default Current Date | Time of bid placement |

These tables/collections are connected through ObjectId references and together provide complete support for authentication, auction management, bidding workflow, and winner tracking.

 



---

# db-schema.md

## DB Schema

The BIDVAULT database schema is designed to support role-based authentication, auction lifecycle management, and real-time bidding records.

### Main Collections

1. **tblseller**
2. **tblcustomer**
3. **tblauction**
4. **tblbidders**

### Relationship Summary

- One Seller can create multiple Auctions.
- One Auction can contain multiple Bidders records.
- One Customer can place bids on multiple Auctions.
- One Auction stores highest_bidder as Customer reference.

### Key Fields by Collection

**tblseller:** username, email, password, contact, company_name, total_auctions, GSTIN_No.

**tblcustomer:** username, email, password, contact, fullname, auctions_won, totalMoney_spent.

**tblauction:** title, description, category, condition, starting_bid, current_bid, min_increment, start_time, end_time, isLive, isEnded, created_By, highest_bidder.

**tblbidders:** productId, customerId, username, email, bidAmount, bidTime.

### Constraint Highlights

- Unique constraints on seller/customer username, email, and contact.
- Required constraints on core account fields and auction definition fields.
- ObjectId references enforce logical links among seller, customer, auction, and bid records.

This schema ensures centralized and reliable storage for complete auction operations.

 



---

# feasibility-study.md

## Feasibility Study

Whenever we design a new system, normally the management asks for a feasibility report of the proposed system. The management wants to know the technical requirements, operational capability, and cost involved in the creation of the new system.

The feasibility study is mainly divided into:

- Technical feasibility
- Economic feasibility
- Operational / Schedule / Physical feasibility

### Technical feasibility

Technical feasibility involves a study to establish the technical capability of the system being developed to accomplish all user requirements. The system should be capable of handling the proposed volume of auction data and should provide a suitable operating environment to improve user efficiency.

For example, the system must be able to store seller and customer records, manage auction listings, process bids in real time, and display results smoothly without performance issues. It should also support secure authentication, role-based access, and reliable database operations.

### Economic feasibility

Economic feasibility involves a study to establish the cost-benefit analysis of the system. The money spent on the development of the system must be justified in the form of benefits obtained from it.

**Tangible benefits:**

- Saving manpower and reducing time spent on repetitive manual auction operations.
- Reducing paperwork and minimizing manual record maintenance cost.
- Improving transaction tracking and reducing effort in bid monitoring and winner declaration.

**Intangible benefits:**

- Improves the overall quality, transparency, and reliability of auction operations.
- Increases user confidence through centralized and secure data management.
- Enhances organizational efficiency by standardizing the complete auction workflow.

### Operational / Schedule / Physical feasibility

Operational, schedule, and physical feasibility involve a study to establish whether the new system can be operated effectively within practical time and performance limits. For example, if the new system takes too much time to load auctions, process bids, or generate final auction outcomes, whereas users expect immediate updates, then the system fails to meet the expected performance.

It should be clearly established that the new system requirements in terms of response time, availability, and user operation will be completely met. The project schedule should be realistic so that design, development, testing, and deployment are completed in planned stages. If the required performance and timeline are compromised, then the purpose of the new system may not be achieved, even if it is technically feasible.
 



---

# future-scope.md

## Future Scope

The BIDVAULT - The Real Time Auction Platform can be further enhanced in the future by adding more advanced features such as mobile application support for Android and iOS, push/email notifications for auction start-end events, and secure payment gateway integration for post-auction transactions. Additional security features and performance improvements can also be implemented for large user volumes.

The system can be extended with advanced analytics dashboards for seller performance, bidder engagement, and category-wise auction insights. Multi-role support (Super Admin, Seller Manager, Support Staff, and Auditor) can also be introduced to improve administrative control in large-scale deployments. Real-time communication features such as in-app messaging or auction-room notifications can further improve user interaction and operational transparency.

In future versions, AI-based recommendations for products and dynamic pricing intelligence may also be integrated to make the platform more intelligent and effective.

 



---

# hardware-software-requirements.md

## Software & Hardware Requirements

To run the BIDVAULT - The Real Time Auction Platform smoothly, the following hardware and software requirements are needed:

**Hardware requirements:**

Any modern processor equivalent to Intel Core i3 / AMD Ryzen 3 or above.

Any version of Windows 10/11, Linux, or macOS.

- Processor speed: 2.5 GHz or above
- RAM: 8 GB or above (Recommended)
- Hard disk: Minimum 20 GB free space (SSD Recommended)

**Software requirements:**

**Web Browser:**

Any modern browser such as Google Chrome, Mozilla Firefox, Microsoft Edge, or Brave.

**Server Environment:**

Node.js Runtime with Express.js (Primary), and local server environments such as XAMPP/WAMP/Laragon can be used for development support.

**Database:**

MongoDB (Primary database used in the project).

**Database Management Tool:**

MongoDB Compass / Mongo Shell (for database inspection and management).

**Frontend Technologies:**

React.js, HTML, CSS, JavaScript, Tailwind CSS.

**Backend Technology:**

Node.js, Express.js.

**Authentication / Security Libraries:**

JSON Web Token (JWT), bcrypt.

**IDE / Code Editor:**

Visual Studio Code (VS Code).

**Internet Connection:**

Required for real-time bidding, API communication, and deployment access.

 



---

# introduction.md

## Introduction

BIDVAULT - The Real Time Auction Platform is a web-based application which allows users to conduct and participate in online auctions in a secure, transparent, and systematic manner. In many traditional auction environments, the complete process is often handled manually, where item records are maintained on paper, bid tracking depends on verbal updates, and communication between sellers and bidders is not centralized. Such a manual process leads to delays, record mismatches, limited transparency, and difficulty in monitoring auction progress in real time. With the growing use of digital platforms, there is a strong need for an efficient auction system that can automate auction operations and provide faster decision making for all participants.

The BIDVAULT system is designed to overcome these limitations by providing an integrated platform where sellers can create auctions and customers can place bids through a user-friendly interface. The platform supports complete auction lifecycle management from auction creation to winner declaration. It also stores all auction, bidder, and profile information in a centralized database, so that data can be accessed and managed in a structured way. This system improves operational control, reduces manual intervention, and ensures that auction events are executed with better accuracy and consistency.

This project is developed as a full-stack web solution. The frontend is designed to provide a responsive and interactive user experience, while the backend handles business logic, authentication, bid processing, and auction state updates. The database layer stores user details, auction information, and bid history for future tracking and reporting. The complete solution is designed to support secure access for different users and smooth auction participation from different locations through an internet-enabled browser.

In this project, we use **React** for frontend development and **Tailwind CSS** for interface styling. For backend services, we use **Node.js** and **Express.js**. The system uses **MongoDB** as the database for storing platform data in a scalable format. Authentication and security are supported through **JSON Web Token (JWT)** and **bcrypt** for protected login and password management. Additional services such as scheduled auction state updates and email notifications are also integrated to improve automation and communication. The system consists of two main modules:

- **Seller Module (Administrative Role)**
- **Customer Module (User Role)**

The Seller Module acts as the management side of the application. This module allows the seller to register, login, create auction listings, update auction details, and monitor active as well as completed auctions. Sellers can also view statistics related to their auction performance and maintain profile information. Through this module, auction owners can control important data such as product title, category, description, bidding rules, start and end time, and current auction status. The module is designed to provide a structured and controlled environment for auction setup and execution.

The Customer Module acts as the participation side of the platform. This module allows customers to register, login, browse available auctions, view product and seller information, and place bids in real time. Customers can track their bidding records through the Your Bids section, review ranking through leaderboard view, and manage their personal profile information. This module ensures that participants can engage with auctions clearly and conveniently, while maintaining secure access to their personal and bidding data.

The purpose of this project is not only to move auction operations from manual mode to digital mode, but also to establish a reliable real-time auction workflow that supports correctness, transparency, and user confidence. In manual auctions, bid values can be missed, records can be duplicated, and the final result can be disputed due to lack of synchronized tracking. BIDVAULT addresses these issues by storing all activities in a central database and presenting updates through structured interfaces. This makes the system suitable for repeated and continuous usage in environments where many auctions and bidders need to be handled efficiently.

The system is designed to provide role-based operations, where each user performs only the actions relevant to that role. Sellers can manage auction administration activities, while customers can focus on bidding and monitoring. This separation of responsibilities improves both security and usability. In addition, the project follows a modular architecture where frontend pages, backend routes, controllers, middleware, and data models are organized in separate layers. Such organization improves maintainability and allows future enhancements without disturbing existing core functionalities.

From the technical perspective, the system supports secure request handling, data validation, authenticated routes, and structured API integration between frontend and backend. This helps in reducing unauthorized actions and preventing invalid input data from affecting the platform. The system can also be further extended with payment integration, notification dashboards, advanced analytics, and multi-category expansion, making it suitable as a practical foundation for real-world auction applications.

The complete platform is developed to be practical, efficient, and user-oriented. The user interface provides clear navigation across major pages such as registration, login, auction listing, product details, profile management, statistics, and bid history. This helps users with different technical backgrounds operate the platform without complexity. The overall objective is to improve auction management quality through automation and structured data flow, while preserving fairness and transparency in real-time bidding activities.

**Advantages:**

- It helps sellers and customers to perform auction activities efficiently on a single platform.
- Reduces time consumption in auction handling and improves operational productivity.
- Minimizes manual errors in bid recording, tracking, and winner selection.
- Automates major auction operations such as listing, bidding flow, and status updates.
- Provides centralized database management for auctions, users, and bid history.
- Offers secure authentication and protected access for different user roles.
- Provides easy and user-friendly operations through a structured web interface.
- Reduces paperwork and eliminates dependency on manual auction records.
- Improves transparency through real-time bid visibility and leaderboard-based ranking.

**Disadvantages:**

- The system requires stable internet connectivity for uninterrupted real-time participation.
- Users with very limited digital familiarity may initially require guidance to use all features effectively.

**Applications:**

This system can be used by small businesses, independent sellers, and online communities that conduct item-based auctions and need a transparent digital process. It is also suitable for institutions and marketplace platforms where multiple users need real-time participation, centralized auction records, and role-based management for regular auction activities.
 



---

# key-features.md

## Key Features

The BIDVAULT - The Real Time Auction Platform provides the following key features:

- Secure seller and customer authentication.
- Role-based access for auction administration and user participation.
- Real-time auction creation, update, and status tracking.
- Live bid placement with current highest bid monitoring.
- Category-wise, live, and ended auction filtering.
- Leaderboard view for auction-wise bidder ranking.
- User bid history management through the Your Bids section.
- Seller statistics dashboard for auction performance insights.
- Winner declaration and email notification support.
- Centralized database management with structured records.

These features help in reducing manual effort and improving auction transparency, speed, and operational reliability.

 



---

# modules-description.md

## Modules Description

In this project there are two main modules:

1. **Admin (Seller Module)**
2. **User (Customer Module)**

### Admin (Seller Module)

The Seller Module is responsible for auction administration and overall auction record maintenance.

- **Authentication**: Seller can register and login with secure credentials.
- **Dashboard**: Seller can view total auctions, live auctions, ended auctions, and related statistics.
- **Create Auction**: Seller can add product details, bidding rules, category, and auction timing.
- **Manage Auction**: Seller can update auction details and remove auctions where required.
- **Bid Monitoring**: Seller can monitor current bids and highest bidder details.
- **Winner Process**: Seller can finalize auction winner and trigger email notifications.
- **Profile Management**: Seller can update company profile and account details.

### User (Customer Module)

The Customer Module is responsible for auction participation and bid tracking.

- **Authentication**: Customer can register and login securely.
- **Auction Browsing**: Customer can view all auctions, live auctions, ended auctions, and category-wise data.
- **Bid Participation**: Customer can place bids in real time.
- **LeaderBoard**: Customer can view top bidder ranking for each auction.
- **Your Bids**: Customer can view personal bid history and active bids.
- **Profile Management**: Customer can update personal profile details.

These modules together provide complete support for secure and transparent real-time auction operations.

 



---

# project-output-screenshots.md

## Project Output / Screenshots

The following screenshots represent important output pages and module-wise user interfaces of BIDVAULT - The Real Time Auction Platform.

1. **Figure 1.1: Landing Page of BIDVAULT showing navigation to Seller and Customer modules.**
2. **Figure 1.2: Seller Registration Page for creating a new seller account.**
3. **Figure 1.3: Seller Login Page for authenticated access to seller dashboard.**
4. **Figure 1.4: Customer Registration Page for creating a bidder account.**
5. **Figure 1.5: Customer Login Page for secure user authentication.**
6. **Figure 1.6: Seller Dashboard showing auction statistics (total, live, ended auctions).**
7. **Figure 1.7: Create Auction Form with product details, pricing, and timing fields.**
8. **Figure 1.8: Seller Your Auctions Page showing all created auction listings.**
9. **Figure 1.9: Seller Profile Page showing company and contact information.**
10. **Figure 1.10: Product Display Page showing all available auction items.**
11. **Figure 1.11: Product Information Page showing detailed item and auction data.**
12. **Figure 1.12: Live Auction Interface showing current bid and bidding controls.**
13. **Figure 1.13: Bid Placement Output showing successful bid submission message.**
14. **Figure 1.14: LeaderBoard Page showing top bidders ranked by bid amount.**
15. **Figure 1.15: Customer Dashboard showing auction navigation and user actions.**
16. **Figure 1.16: Your Bids Page showing user-wise active and past bid records.**
17. **Figure 1.17: Customer Profile Page showing personal details and update options.**
18. **Figure 1.18: Category-wise Auction Filter Output showing filtered listings.**
19. **Figure 1.19: Ended Auctions Page showing completed auction records.**
20. **Figure 1.20: Winner Declaration Output showing final highest bidder details.**

**Note:** Actual screenshots for each figure are to be inserted in the final report document with corresponding figure numbers and captions.

 



---

# project-overview.md

<div align="center">

# PROJECT REPORT

## ON

## BIDVAULT - THE REAL TIME AUCTION PLATFORM

### Submitted By

**Aadarsh Kumar**  
**Roll Number:** __________

### College Name

**____________________________________________**

### Department

**____________________________________________**

### Academic Year

**2025-2026**

### Subtitle

**A web-based system for real-time auction management, secure bidding, and transparent auction monitoring.**

</div>
 



---

# scope-of-project.md

## Scope of the Project

BIDVAULT - The Real Time Auction Platform is an application software designed to manage online auction activities in a structured and centralized manner. It stores data such as seller details, customer details, product information, bid records, and auction status updates. The system works and fulfills all the functionalities as per the proposed system.

It provides reduced response time against queries made by different users and supports real-time bid participation through a web interface. This project is based on modern web technologies and follows role-based access so that each user can perform only relevant operations.

Live Project URL: Not available at present. The project can be deployed on any PHP/Apache/MySQL hosting.

All possible features such as verification, validation, security, user friendliness, and centralized data management have been considered.

**In this project there are two modules i.e.**

1. **Admin (Seller Module)**
2. **User (Customer Module)**

Admin (Seller Module):

- **Dashboard**: In this section, seller can view total auctions, live auctions, ended auctions, and performance statistics.
- **Create Auction**: In this section, seller can create a new auction by entering product details, pricing rules, category, and timing.
- **Manage Auctions**: In this section, seller can update or delete auction records.
- **Auction Monitoring**: In this section, seller can view current bid status and highest bidder details.
- **Winner and Notification**: In this section, seller can finalize winner records and trigger winner email communication.
- **Profile Management**: In this section, seller can update company and personal profile details.

Admin can also update profile information and manage account-related details.

User (Customer Module):

- **Dashboard / Auction View**: In this section, customer can browse all, live, ended, and category-wise auctions.
- **Bid Participation**: In this section, customer can place bids with real-time updates.
- **LeaderBoard**: In this section, customer can view top bidders for each auction.
- **Your Bids**: In this section, customer can track active and historical bidding records.
- **Customer Profile**: In this section, customer can update profile details and view account activity.

User can also update personal information and securely access account-specific auction data.

 



---

# system-analysis.md

## System Analysis

System analysis is an important phase in software development where user requirements, current limitations, and expected outcomes are studied in detail before implementation. In this project, analysis was carried out to understand how auction processes are commonly managed and what operational challenges occur in manual or partially digital auction environments.

The requirement gathering process included identifying the needs of two primary user roles: sellers (administrative users) and customers (bidding users). Sellers require a platform to create auctions, update product details, monitor bids, and finalize winners. Customers require a platform to view auction items, place bids in real time, and track their bidding history. Security, data consistency, response speed, and usability were also identified as major requirements.

### Existing System

In the existing manual method, auction operations are often handled through scattered records, verbal announcements, spreadsheets, and non-centralized communication. Such systems create the following problems:

- Delayed updates in bid values and auction status.
- Higher probability of record mismatch and manual error.
- Difficulty in tracking user-wise and auction-wise history.
- Limited transparency in bidder ranking and winner confirmation.
- High dependency on paperwork and repetitive manual effort.

Because of these issues, the manual method does not provide a reliable environment for frequent and large-scale auction execution.

### Proposed System

The proposed system, BIDVAULT - The Real Time Auction Platform, is designed to automate the complete auction workflow and centralize all records in a single system. The platform introduces secure authentication, role-based access, live auction updates, and structured bid management.

In the proposed method:

- Sellers can create, update, and manage auctions with controlled input fields.
- Customers can place bids and monitor leaderboard positions in real time.
- All records are stored in a centralized database for easy retrieval and reporting.
- Winner data and notifications can be managed through system-driven operations.
- User profile and bidding history can be accessed through dedicated dashboard sections.

The proposed system solves the major limitations of manual operations by reducing paperwork, improving response time, increasing transparency, and enhancing data reliability. It also supports long-term maintainability through modular architecture and separated frontend-backend components.

Overall, system analysis confirms that the proposed platform is practical, user-oriented, and technically suitable for real-time auction management with better performance and control compared to the existing manual method.

 



---

# system-design.md

## System Design

Design is the first and most important step in the development phase of any software system. It defines the system in sufficient detail so that it can be properly implemented and realized. Once the requirements are analyzed, the design phase includes major activities such as designing, coding, implementation, and testing to build and verify the software.

Design decisions directly affect the reliability, efficiency, maintainability, and scalability of the system, and the design phase serves as a blueprint for the entire development process. Software design is generally carried out in two steps: **Preliminary Design**, which focuses on the overall architecture, database, and major modules, and **Detailed Design**, which defines the internal working, interfaces, and process flow of each module.

In BIDVAULT - The Real Time Auction Platform, the system design includes planning for Seller and Customer roles, auction workflow, bid processing logic, authentication flow, and database schema so that real-time auction management can be executed effectively.

### Unified Modelling Language Diagrams (UML)

The Unified Modelling Language (UML) allows the software engineer to express an analysis and design model using standard modelling notation.

A UML system is represented using different views that describe the system from different perspectives. Each view is defined by a set of diagrams, which are as follows:

**User Model View**

- This view represents the system from the users perspective.
- The analysis representation describes usage scenarios for Seller and Customer users.

**Structural Model View**

- In this model, data entities and functional components are represented as static structures.
- This includes schema-level design for users, auctions, and bid records.

**Behavioural Model View**

- It represents the dynamic behaviour of the system.
- It describes interactions such as auction creation, bidding, winner selection, and profile update operations.

**Implementation Model View**

- In this view, structural and behavioural parts of the system are represented as they are to be built.
- It includes frontend components, backend routes/controllers, middleware, and model integration.

**Environmental Model View**

- In this view, the structural and behavioural aspects of the deployment environment are represented.
- It includes browser access, server runtime, API communication, and database connectivity.

### Use Case Diagram

Use Case Diagrams are prepared for both major roles in the system:

- **Use Case Diagram: Admin (Seller Module)**
- **Use Case Diagram: User (Customer Module)**

These diagrams are shown in the next sections and represent interactions such as login, auction creation, bidding, profile management, and reporting actions.

### Entity-Relationship Diagram (ER Diagram)

E-R (Entity-Relationship) Diagram is used to represent the relationship between system entities such as Seller, Customer, Auction, and Bidders. It defines how data is linked and how primary records interact during auction processing.

### Data Flow Diagram (DFD)

Data Flow Diagrams are used to represent the movement of information inside the system.

- **0-Level DFD**: Shows the complete BIDVAULT system as a single process with major external entities.
- **1-Level DFD**: Shows detailed process-level data flow among authentication, auction, bid, and profile modules.
- **2-Level DFD**: Shows deeper sub-process flow for specific operations such as bid placement, auction update, and winner declaration.

The diagrams are shown in the next sections to provide graphical representation of system behaviour and internal process flow.

### Diagram Code (Mermaid)

The following figures provide report-ready Mermaid definitions for direct rendering in Markdown editors.

**Figure 1.21: Use Case Diagram - Seller (Admin Module)**

```mermaid
flowchart LR
	Seller[Seller]

	subgraph System[BIDVAULT - Real Time Auction Platform]
		S1((Register))
		S2((Login))
		S3((Create Auction))
		S4((Update Auction))
		S5((Delete Auction))
		S6((View My Auctions))
		S7((View Statistics))
		S8((Monitor Live Bids))
		S9((Declare Winner))
		S10((Send Winner Notification))
		S11((Manage Profile))
		S12((Logout))
	end

	Seller --> S1
	Seller --> S2
	Seller --> S3
	Seller --> S4
	Seller --> S5
	Seller --> S6
	Seller --> S7
	Seller --> S8
	Seller --> S9
	Seller --> S11
	Seller --> S12

	S9 -. includes .-> S10
```

**Figure 1.22: Use Case Diagram - Customer (User Module)**

```mermaid
flowchart LR
	Customer[Customer]

	subgraph System[BIDVAULT - Real Time Auction Platform]
		C1((Register))
		C2((Login))
		C3((Browse Auctions))
		C4((Filter Auctions))
		C5((View Product Details))
		C6((Join Live Auction))
		C7((Place Bid))
		C8((View Leaderboard))
		C9((View Your Bids))
		C10((Manage Profile))
		C11((Logout))
	end

	Customer --> C1
	Customer --> C2
	Customer --> C3
	Customer --> C4
	Customer --> C5
	Customer --> C6
	Customer --> C7
	Customer --> C8
	Customer --> C9
	Customer --> C10
	Customer --> C11

	C6 -. includes .-> C7
	C7 -. includes .-> C8
```

**Figure 1.23: Entity-Relationship Diagram (ERD)**

```mermaid
erDiagram
	tblseller {
		ObjectId _id PK
		string username
		string email
		string password
		string contact
		string company_name
		string address
		number total_auctions
		string company_email
		string company_address
		string country
		string state
		string GSTIN_No
	}

	tblcustomer {
		ObjectId _id PK
		string username
		string email
		string password
		string contact
		string fullname
		string Gender
		string address
		string nearby_location
		number auctions_won
		number totalMoney_spent
		date createdAt
	}

	tblauction {
		ObjectId _id PK
		string title
		string description
		string category
		string condition
		string product_image
		number starting_bid
		number current_bid
		number min_increment
		number commission
		date start_time
		date end_time
		boolean isLive
		boolean isEnded
		ObjectId created_By FK
		ObjectId highest_bidder FK
	}

	tblbidders {
		ObjectId _id PK
		ObjectId productId FK
		ObjectId customerId FK
		string username
		string email
		number bidAmount
		date bidTime
	}

	tblseller ||--o{ tblauction : creates
	tblauction ||--o{ tblbidders : has_bids
	tblcustomer ||--o{ tblbidders : places
	tblcustomer o|--o{ tblauction : highest_bidder
```

**Figure 1.24: Class Diagram (System-Level)**

```mermaid
classDiagram
	direction LR

	class Seller {
		+ObjectId _id
		+string username
		+string email
		+string password
		+string contact
		+string company_name
		+number total_auctions
		+register()
		+login()
		+updateProfile()
	}

	class Customer {
		+ObjectId _id
		+string username
		+string email
		+string password
		+string contact
		+string fullname
		+number auctions_won
		+number totalMoney_spent
		+register()
		+login()
		+updateProfile()
	}

	class Auction {
		+ObjectId _id
		+string title
		+string description
		+string category
		+number starting_bid
		+number current_bid
		+number min_increment
		+date start_time
		+date end_time
		+boolean isLive
		+boolean isEnded
		+createAuction()
		+updateAuction()
		+deleteAuction()
		+declareWinner()
	}

	class Bidder {
		+ObjectId _id
		+ObjectId productId
		+ObjectId customerId
		+string username
		+string email
		+number bidAmount
		+date bidTime
		+placeBid()
	}

	class AuthController {
		+registerSeller()
		+loginSeller()
		+registerCustomer()
		+loginCustomer()
	}

	class AuctionController {
		+createAuction()
		+updateAuction()
		+deleteAuction()
		+getAuctions()
		+placeBid()
		+getLeaderboard()
		+getYourBids()
		+declareWinner()
	}

	class AuthMiddleware {
		+verifyToken()
		+authorizeRole()
	}

	class AuthRoutes
	class AuctionRoutes

	Seller "1" --> "0..*" Auction : creates
	Customer "1" --> "0..*" Bidder : places
	Auction "1" --> "0..*" Bidder : has
	Auction "0..1" --> "1" Customer : highest_bidder

	AuthRoutes --> AuthController : uses
	AuctionRoutes --> AuctionController : uses
	AuctionRoutes --> AuthMiddleware : protects
```

 



---

# system-testing.md

## System Testing

### SOFTWARE TESTING TECHNIQUES:

Software testing is a critical element of software quality assurance and represents the ultimate review of specification, designing and coding.

### TESTING OBJECTIVES:

1. Testing is process of executing a program with the intent of finding an error.
2. A good test case design is one that has a probability of finding an as yet undiscovered error.
3. A successful test is one that uncovers an as yet undiscovered error.

These above objectives imply a dramatic change in view port.

Testing cannot show the absence of defects, it can only show that software errors are present.

There are three types of testing strategies

1. Unit test
2. Integration test
3. Performance test

### Unit Testing:

Unit testing focuses verification efforts on the smallest unit of software design module. The unit test is always white box oriented. The tests that occur as part of unit testing are testing the module interface, examining the local data structures, testing the boundary conditions, execution all the independent paths and testing error-handling paths. In BIDVAULT, unit testing was carried out for modules such as seller login API, customer login API, auction creation function, bid amount validation, and profile update handlers.

### Integration Testing:

Integration testing is a systematic technique or construction the program structure while at the same time conducting tests to uncover errors associated with interfacing. Scope of testing summarizes the specific functional, performance, and internal design characteristics that are to be tested. It employs top-down testing and bottom-up testing methods for this case. In BIDVAULT, integration testing validated flow between authentication module and auction module, auction module and bidder records, leaderboard generation after bid insertion, and seller/customer dashboard data synchronization.

### Performance Testing:

Timing for both read and update transactions should be gathered to determine whether system functions are being performed in an acceptable timeframe. In BIDVAULT, performance testing was focused on auction list loading, bid placement response, leaderboard retrieval speed, and profile fetch/update requests under repeated usage.

 



---

# tech-stack.md

## Tech Stack

The BIDVAULT - The Real Time Auction Platform is developed using the following technologies:

### Frontend

- React.js
- HTML5
- CSS3
- JavaScript (ES6+)
- Tailwind CSS
- React Router
- Framer Motion

### Backend

- Node.js
- Express.js

### Database

- MongoDB

### Authentication and Security

- JSON Web Token (JWT)
- bcrypt
- express-validator

### Utility and Support Libraries

- Node-Cron
- Nodemailer
- Cloudinary
- Cookie Parser
- CORS

### Development Tools

- Visual Studio Code
- Vite
- Git and GitHub

This technology stack provides a scalable, secure, and maintainable architecture for real-time auction operations.

 

