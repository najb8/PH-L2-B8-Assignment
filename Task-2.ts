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
 