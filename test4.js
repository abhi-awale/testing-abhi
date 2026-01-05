// User function Template for javascript
/**
 * @param {number[]} prices
 * @returns {number}
 */

class Solution {
    // Function to find the maximum profit.
    maximumProfit(prices) {
        // your code here
       let i = 0;
       let stack = [];
       let maxProfit = [];

       while(i<prices.length) {
        while(stack.length > 0 && stack[stack.length - 1] > prices[i]) {

            stack.pop();
        }
        stack.push(prices[i]);
        maxProfit.push(stack[stack.length - 1] - stack[0]);
        i++;
       }
       return Math.max(...maxProfit);
    }
}


const obj1 = new Solution();

let result = obj1.maximumProfit([7,1,5,3,6,4]);

console.log(result);