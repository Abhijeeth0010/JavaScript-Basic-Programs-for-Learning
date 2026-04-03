// const emp = {
//     eid: 101,
//     ename: "Bhupendra Jogi",
//     esal: 45000,
//     work: function() {
//         console.log(emp.ename + " Employee Works.");
//     },

//     meeting: function() {
//         console.log(emp.ename + " Attends Meeting");
//     }
// };

// console.log(emp.eid);
// console.log(emp.ename);
// console.log(emp.esal);
// emp.work();
// emp.meeting();

class Employee {
    constructor(name, id, sal) {
        this.id = id;
        this.name = name;
        this.sal = sal;
    }

    work() {
        console.log(this.name + ", Kaam kar lwde.");
    }

    meeting() {
        console.log(this.name + ", Meeting attend kar lwde.")
    }
}

const e = new Employee("Randkumar", 69, 69000);


console.log(e.id);
console.log(e.name);
console.log(e.sal);
e.work();
e.meeting();