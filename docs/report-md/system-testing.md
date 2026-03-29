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

 
