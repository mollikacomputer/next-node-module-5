// (()=>)() this is iife

(()=>{
    var a = 20;
    console.log(a)
}
)();

(()=>{
    var a = 50;
    console.log(a)
})();

// function iife
(
    function f1(){
        console.log("Rament Mandal");
    }
)();

(
    function f1(){
        console.log("Kamal Khan");
    }
)();

( function func1(){
    console.log("function 1")
})();
