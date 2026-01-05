// User function Template for javascript
/**
 * @param {number[]} arr
 * @param {number} target
 * @returns {number[]}
 */

class Solution {
    subarraySum(arr, target) {
        // code here
        let minIndex = 0;
        let sum = 0;
        for(let i = 0; i<=arr.length; i++) {
            sum += arr[i];
            while(sum > target) {
                sum -= arr[minIndex];
                minIndex++;
            }

            if(sum == target) {
                return [minIndex + 1, i + 1];
            } 
        }
        return [-1];
    }
}

const obj1 = new Solution();

let result = obj1.subarraySum([1, 2, 3, 7, 5], 12);

console.log(result);