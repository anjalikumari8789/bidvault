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

 
