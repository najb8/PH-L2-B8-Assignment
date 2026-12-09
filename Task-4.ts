Problem 6: pluckValues()

solution:

        function pluckValues<T, K extends keyof T>(
         items: T[],
         key: K
         ): T[K][] {
         return items.map((item) => item[key]);
}

 Problem 7:Employee Class & Manager Subclass

 solution:

      class Employee {
      protected name: string;
      private baseSalary: number;

      constructor(name: string, baseSalary: number) {
      this.name = name;
      this.baseSalary = baseSalary;
  }

     getDetails(): string {
         return Employee: ${this.name}, Base Salary: ${this.baseSalary};
  }
}

      class Manager extends Employee {
      private department: string;

      constructor(name: string, baseSalary: number, department: string) {
        super(name, baseSalary);
       this.department = department;
  }

     getRoleInfo(): string {
       return Manager of ${this.department}: ${this.name};
  }
}

Problem 8: validateAgeAsync()

 solution:

           async function validateAgeAsync(age: number): Promise<string> {
              if (age < 18) {
              throw new Error("Access Denied: Must be 18 or older");
             }

              await new Promise<void>((resolve) => {
                  setTimeout(resolve, 1000);
             });

      return "Access Granted";
}





