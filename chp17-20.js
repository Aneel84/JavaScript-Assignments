
    // Q1
    var multiArray = [[], [], []];

    // Q2
    var matrix = [
      [0, 1, 2, 3],
      [1, 0, 1, 2],
      [2, 1, 0, 1]
    ];
    document.write("<h2>Q2. Matrix</h2>");
    for (var i = 0; i < matrix.length; i++) {
      document.write(matrix[i] + "<br>");
    }

    // Q3
    document.write("<h2>Q3. Counting 1 to 10</h2>");
    for (var i = 1; i <= 10; i++) {
      document.write(i + "<br>");
    }

    // Q4
    var tableNum = +prompt("Enter a number for multiplication table:");
    var tableLength = +prompt("Enter length of table:");
    document.write("<h2>Q4. Multiplication Table of " + tableNum + "</h2>");
    for (var i = 1; i <= tableLength; i++) {
      document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
    }

    // Q5
    var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
    document.write("<h2>Q5. Fruits</h2>");
    for (var i = 0; i < fruits.length; i++) {
      document.write(fruits[i] + "<br>");
    }

    // Q6
    document.write("<h2>Q6. Series</h2>");
    document.write("Counting:<br>");
    for (var i = 1; i <= 15; i++) {
      document.write(i + ", ");
    }
    document.write("<br>Reverse counting:<br>");
    for (var i = 10; i >= 1; i--) {
      document.write(i + ", ");
    }
    document.write("<br>Even:<br>");
    for (var i = 0; i <= 20; i += 2) {
      document.write(i + ", ");
    }
    document.write("<br>Odd:<br>");
    for (var i = 1; i < 20; i += 2) {
      document.write(i + ", ");
    }
    document.write("<br>Series:<br>");
    for (var i = 2; i <= 20; i += 2) {
      document.write(i + "k, ");
    }

    // Q7
    var A = ["cake", "apple pie", "cookie", "chips", "patties"];
    var search = prompt("Welcome! What do you want to order?");
    var found = false;
    for (var i = 0; i < A.length; i++) {
      if (A[i] === search.toLowerCase()) {
        document.write("<h2>Q7. Search</h2>");
        document.write(search + " is available at index " + i + "<br>");
        found = true;
        break;
      }
    }
    if (!found) {
      document.write("<h2>Q7. Search</h2>");
      document.write("We are sorry. " + search + " is not available<br>");
    }

    // Q8
    var numbers = [24, 53, 78, 91, 12];
    var largest = numbers[0];
    for (var i = 1; i < numbers.length; i++) {
      if (numbers[i] > largest) {
        largest = numbers[i];
      }
    }
    document.write("<h2>Q8. Largest Number</h2>");
    document.write("Array items: " + numbers + "<br>");
    document.write("The largest number is " + largest + "<br>");

    // Q9
    var smallest = numbers[0];
    for (var i = 1; i < numbers.length; i++) {
      if (numbers[i] < smallest) {
        smallest = numbers[i];
      }
    }
    document.write("<h2>Q9. Smallest Number</h2>");
    document.write("Array items: " + numbers + "<br>");
    document.write("The smallest number is " + smallest + "<br>");

    // Q10
    document.write("<h2>Q10. Multiples of 5 (1-100)</h2>");
    for (var i = 5; i <= 100; i += 5) {
      document.write(i + ", ");
    }

