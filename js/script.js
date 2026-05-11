alert("connected")

let age = 14;
if (age >= 18){
    console.log( "right" );
}
else{
    console.log ( "wrong" );
    }

// matrimonial site start
let age1 = 25;
let area = "dhaka";
let height = 5.5;

if (age1 >=25) {
    console.log("you can marry");
    if (area == "dhaka") {
        console.log("right area");
        if (height >=5.5) {
            console.log("you are perfect");
        }
        else {
            console.log("you are not perfect");
        }
    }
    else {
        console.log("wrong area");
    }
}
else {
    console.log("you can not marry");
}

// matrimonial site end

// age category chart start

let age2 = 15;

if (age2 >= 1 && age2 <= 12 ){
    console.log("you are a child");
}
else if (age2 >= 13 && age2 <= 19) {
    console.log("you are a teenager");
}
else if (age2 >= 20 && age2 <= 35) {
    console.log("you are an young adult");
}
else if (age2 >= 36 && age2 <= 59) {
    console.log("you are an adult");
}
else if (age2 >= 60) {
    console.log("you are an senior citizen");
}
else {
    console.log("wrong age");  
}

// age category chart end
