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

 
