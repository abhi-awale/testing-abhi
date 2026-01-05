class Solution {
    // Function to rotate an array by d elements in counter-clockwise direction.
    rotateArr(arr, d) {
        // code here
        d = d % arr.length;
        this.reverse(arr, 0, arr.length - 1);
        this.reverse(arr, 0, arr.length - d -1);
        this.reverse(arr, arr.length-d , arr.length-1)
        
        return arr;
        
    }
    
    reverse(arr,start,end) {
        while(start<end) {
            [arr[start], arr[end]] = [arr[end], arr[start]];
            start++;
            end--;
        }
    }
}

const obj1 = new Solution();

console.log(obj1.rotateArr([1,2,3,4,5], 2));