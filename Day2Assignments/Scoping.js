let genderType="male" 
/*
Need to specify genderType=female to access if block, Need to specify genderType=male to access else block
*/

console.log("let GenderType is declared globally")

function printGender(){
    console.log("****Function Block Starts*****")
    
    let color="brown"
    console.log("let color=brown is declared inside Function block")
    
    if (genderType.startsWith("female")){
       console.log("****If Block Starts*****")
       var age=30
       console.log("var age=30 is declared inside If block")
       
       let color = "pink" 
       console.log("let color=pink is declared inside If block")
       
       console.log("****printed details***")
      console.log("var age="+age+ " is printed inside If block")
       console.log("let color=pink is printed inside If block")
       console.log("This indicates let key word does not leak data outside if block")
       console.log("****If Block ends*****")        
    }
    
    else{
        console.log("****Else Block Starts*****")
        
        var age = 35
                        
        console.log("let color="+color+ " which is declared inside function can be printed inside else block.This indicates that let keyword is function scoped.")
        
        console.log("var age="+age+ " which is declared twice within both if and else blocks gets over written with latest value")
        
            console.log("****Else Block Ends*****")
    }
    
    console.log("***********Outside If/Else block,but within Function block**********")
    
    console.log("var age="+age+ " which is declared inside if block is printed outside if/else block.This indiecates that var  leaks data outside if/else block" )
        console.log("****Function Block Ends*****")
}
printGender()

console.log("***********Oustside Function Block*****************")

console.log(" let genderType= "+genderType+"  which is declared globally is printed globally")



