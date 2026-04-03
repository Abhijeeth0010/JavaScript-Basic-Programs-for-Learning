class Employee {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    displayDetails() {
        console.log(`Name: ${this.name}, ID: ${this.id}, Salary: ${this.salary}`);
    }

    skillsInfo() {
        console.log(`${this.name}'s Skills: ${this.skills.join(", ")}`);
    }
}

class Developer extends Employee {
    constructor(name, id, salary, skills) {
        super(name, id, salary);
        this.skills = skills;
    }

    skillsInfo() {
        console.log(`${this.name}'s developer skills: ${this.skills.join(", ")}`);
    }

    project(projectName) {
        console.log(`${this.name} is working on project ${this.projectName}`);
    }
}

class Tester extends Employee {
    constructor(name, id, salary, tools) {
        super(name, id, salary);
        this.tools = tools;
    }

    skillsInfo() {
        console.log(`${this.name} tests using ${this.tools.join(", ")}`);
    }

    project(projectName) {
        console.log(`${this.name} is testing projects: ${projectName}`);
    }
}