 Problem 1: multiplyValue()

solution:

   funcation multiplyvalue(value:number, multiplier?: number): number
{
       if (multiplier !==undefined){
          return value * multiplier;
      }

    return value * 2;

}

 Problem 2: processInput()

 solution:

    function processInput(value: string | number | boolean): string | number {

       if (typeof value === "string") {
          return value.trim().toLowerCase();
       }

        else if (typeof value === "number") {
          return value * 10;
        }

        else {
          return value ? "Active" : "Inactive";
        }
} 

 Problem 3: formatCoorditate()

 solution:

        function formatCoordinate(
             coordinate: readonly [number, number, string]
         ): string {

      const [latitude, longitude, locationName] = coordinate;

      return Location: ${locationName} (${latitude}, ${longitude});
}
 

 Problem 4: concatenateArrays()

solution:

      function concatenateArrays<T>(...arrays: T[][]): T[] {
  return arrays.flat();
}

 Problem 5: getpopularCourses

 solution:


    interface Course {
     title: string;
     students: number;
     isPublished: boolean;
}

    function getPopularCourses(
     courses: Course[],
    minStudents: number
): Course[] {
     return courses.filter(
      (course) => course.isPublished === true && course.students >= minStudents
  );
}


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






 
                                   

