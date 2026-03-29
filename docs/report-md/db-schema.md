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

 
