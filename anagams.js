function isAnagams(str1,str2){
 
    let strone=str1.toLowerCase().replace(/[^a-z0-9]/g, "")
     let strtwo=str2.toLowerCase().replace(/[^a-z0-9]/g, "")
     if(strone.length !== strtwo.length){
        return false
     }
   let compare =strone.split("").sort().join("")===strtwo.split("").sort().join("")
    return  compare
        
    
}

console.log(isAnagams("listen","slient"))
