// Demonstrate the differences between var, let, and const.

//var : function scope
function test() {
    if (true) {
        var message = "Hello";
    }
    console.log(message);
}
test();


//let : Block Scoped
function test() {
    if (true) {
        let message = "Hello";
    }
    console.log(message);
}
test();


//const : Block Scoped
function test() {
    if (true) {
        const message = "Hello";
        console.log(message);
    }
}
test();
