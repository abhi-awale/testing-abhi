
    function peakElement(arr) {
        // Code here
        
        for(let i = 0; i<arr.length; i++) {
            // console.log(arr[i], arr[i-1], arr[i+1])
            if(arr[i+1] == undefined) {
                
            }
            if(arr[i] > arr[i-1] && arr[i] > arr[i+1]) {
                return true
            }
        }
        
        return false;
        
    }


console.log(peakElement([1,2,3]))