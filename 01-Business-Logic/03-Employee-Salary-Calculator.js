const employees = [
    { name: "Ali", salary: 50000, bonus: 5000 },
    { name: "Ahmed", salary: 60000, bonus: 7000 },
    { name: "Sara", salary: 45000, bonus: 3000 },
    { name: "Usman", salary: 70000, bonus: 10000 }
];


function calculateEmployeeSalaries(employees) {

    const updatedEmployees = employees.map((employee) => {
        return {
            ...employee,
            totalSalary: employee.salary + employee.bonus
        };
    });
    return updatedEmployees ;

}
console.log(calculateEmployeeSalaries(employees));
