let arr =[10,20,30,40,50];
let highest= arr[0];
let smallest=arr[0];
for(let i=1;i<arr.length;i++){
    if( arr[i]>highest ){
        highest=arr[i];}
    
        if(arr[i]<smallest)
    {
        smallest=arr[i];
    } 
    }
     console.log("Highest;" ,highest);
         console.log("Smallest:", smallest)
