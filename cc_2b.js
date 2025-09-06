// Coding Challange 2 B

// Declare variable for the item name
const itemName = "Toothpaste"

// Create number variables

// sets the cost of toothpaste to $5.99
let unitCost = 5.99;
// sets the stock of toothpaste to 300
let currentStock = 300;
// sets the target to reoder stock to 100
let reorderLevel = 100;
// sets the target stock after reordering
let targetStock = 1000;
// sets the demand of toothpaste per week
let weeklyDemand = 200;
// sets weeks to recieve an order
let supplierLeadTimeWeeks = 2;

// Calculate inventory metrics

// calculates how many weeks are covered with our current stock
const weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity
// calculates the deficit in the stock 
const stockDeficit = Math.max(0, targetStock - currentStock)
// calculates the quantity needed to reorder 
const reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0
// Calculates the reorder costs
const estimatedReorderCost = reorderQuantity * unitCost
// calculates if it is needed to reorder now 
const reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks

// Print to console
console.log('Item name:' , itemName)
console.log('Weeks of cover:' , weeksOfCover.toFixed(2))
console.log('Reorder now?:' , reorderNow)
console.log('Recommended reorder quantity' , reorderQuantity)
console.log('Estimated reorder cost: $' , estimatedReorderCost.toFixed(2))
