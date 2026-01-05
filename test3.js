class Solution {
    /**
    * @param number[] prices

    * @returns number
    */
    maximumProfit(prices) {
        // code here
        let stack = [];
        
        let i = 0, sum = 0;
        
        while(i<prices.length) {
            console.log(stack, sum, i, prices[i]);
            
            if(stack.length > 0 && prices[i]< stack[stack.length - 1]) {
                console.log('-------- SUM --------');

                sum = sum + (stack[stack.length - 1] - stack[0]);
                stack = [];

                console.log(sum, stack);
            } else if(i==prices.length-1 && stack.length > 0){
                console.log('-------- Final SUM --------');

                console.log(sum, stack[0], prices[i]);
                sum = sum + ( prices[i] - stack[0] )
                stack = [];
                break;
            }

            if(i == prices.length - 1) {}
            stack.push(prices[i]);
            i++;
        }
        
        return sum;
    }
}

const obj1 = new Solution();

let result = obj1.maximumProfit([31, 2, 49, 29, 9, 79, 66, 29, 90, 36, 72, 28, 14, 44, 63, 84, 34, 96, 49, 23, 84, 86, 68, 14, 72, 30, 70, 51, 30, 15, 37, 46, 58, 48, 65, 29, 43, 80, 99, 10, 71, 99, 63, 30, 45, 22, 20, 52, 12, 82, 62, 24, 75, 35, 72, 40, 73, 98, 51, 66, 28, 93, 11, 36, 24, 67, 68, 68]);

console.log(result);