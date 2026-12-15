# SBA 6 E Commerce System

## Reflection
### How you implemented TypeScript features and OOP principles.
In order to create the TypeScript features and OOP principles, I used interfaces, classes and functions in order to organize my code. Thhe Product class stored product information and displayed details of the products that were fetched from the API. After which since the lab asked for it, I created other files that calculated discounts and taxes. 

### The challenges you encountered and how you overcame them.
A challenge that I faced was trying to make sure the imports and exports worked. I constantly I had errors/elements underlined with red which was caused by incorrect spelling and the paths not matching. In order to fix this, I had to go through my entire code once again to check and fix the errors that were present fixing the paths and spelling. Another challenge I had was making sure that the parameter for the products that had a category of groceries had a 3% tax rate as compared to the 4.75% tax rate that the other products had. With this, it was so important for me to make sure that the calculations worked when the file was compiled as it was a main requirement for the lab.

### How you handled asynchronous operations and error management.

To handle asynchronous operations and error management, I used the async and await elements to get the information of the products from the API. I then used try and catch to handle any errors printing out messages if something went wrong when fetching. I also created custom error classes to help find any errors the API presented.