const movies = [
    {
        title:"deadpool",
        director:"wayne",
        year:2020,
        genre:"action",
        rating:7.8
    },
    actors=["jame, kane, robert"]
]

let sentance = "Hello world, I am Sabelo"
//console.log(sentance[3])

let i =0;
for(i=0; i<6;i++){
  //  console.log(sentance[i])
}

let listBooks = ['jame','kane','robert']

for (i = 0; i < 3;) {
  //console.log(listBooks[i][0]);
  i++;
}

for(x of sentance){
  //  console.log(x)
}
for (x of listBooks) {
//  console.log(x);
}

let marks= {
    sabelo:14,
    zama:25,
    sbu:55,
    menzi:90
}
for (y in marks){
   // console.log(marks[y])
}

while(i < 4){
    //console.log(i)
}

let condition = false;

do {
  console.log("do while is running")
  condition=false;
}
while(condition);

let j=0;

do {
  console.log("this is another do while is running");
  j++;
} while (j <6);
