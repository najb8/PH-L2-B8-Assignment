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