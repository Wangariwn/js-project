//arrow function

const greetUser = ( name = "Guest") => {
    return `hello ${name}`;
}
console.log(greetUser());

// class
class Student {
  constructor(name, grade) {
    this.name = name;
    this.grade = grade;
  }

  checkPass() {
    if (this.grade >= 80) {
      return `${this.name} passed.`;
    }
    return `${this.name} failed.`;
  }
}

const student1 = new Student("john", 80);
console.log(student1.checkPass());
