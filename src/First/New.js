const Person{
    firstName:"Maha",
    lastName:"KG"
}
const Person1={
    firstName:"kalai",
    lastName:"kavi"
}
function data(){
    console.log(this.firstName+" "+this.lastName);
}
const fetch=data.bind(Person1);
fetch();