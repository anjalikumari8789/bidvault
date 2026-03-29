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

 
