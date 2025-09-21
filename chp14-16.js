
    // Q1
    var studentNames1 = [];

    // Q2
    var studentNames2 = new Array();

    // Q3
    var stringsArray = ["Ali", "Ahmed", "Sara"];

    // Q4
    var numbersArray = [10, 20, 30, 40];

    // Q5
    var booleanArray = [true, false, true];

    // Q6
    var mixedArray = ["Ali", 25, true, 5.5];

    // Q7
    var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];
    document.write("<h2>Qualifications in Pakistan:</h2>");
    for (var i = 0; i < qualifications.length; i++) {
      document.write((i+1) + ") " + qualifications[i] + "<br>");
    }

    // Q8
    var students = ["Ali", "Sara", "Ahmed"];
    var scores = [320, 450, 400];
    var totalMarks = 500;
    document.write("<h2>Student Scores & Percentages</h2>");
    for (var i = 0; i < students.length; i++) {
      var percentage = (scores[i] / totalMarks) * 100;
      document.write("Score of " + students[i] + " is " + scores[i] +
                     ". Percentage: " + percentage + "%<br>");
    }

    // Q9
    var colors = ["Red", "Green", "Blue"];
    document.write("<h2>Colors Array Manipulations</h2>");
    document.write("Initial: " + colors + "<br>");
    colors.unshift("Purple");
    document.write("After adding at beginning: " + colors + "<br>");
    colors.push("Yellow");
    document.write("After adding at end: " + colors + "<br>");
    colors.unshift("Orange", "Pink");
    document.write("After adding two at beginning: " + colors + "<br>");
    colors.shift();
    document.write("After deleting first: " + colors + "<br>");
    colors.pop();
    document.write("After deleting last: " + colors + "<br>");
    colors.splice(2, 0, "Brown");
    document.write("After adding at index 2: " + colors + "<br>");
    colors.splice(1, 2);
    document.write("After deleting 2 from index 1: " + colors + "<br>");

    // Q10
    var scores2 = [320, 230, 480, 120];
    document.write("<h2>Sorted Scores</h2>");
    document.write("Scores: " + scores2 + "<br>");
    scores2.sort();
    document.write("Ordered Scores: " + scores2 + "<br>");

    // Q11
    var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
    var selectedCities = cities.slice(1, 4);
    document.write("<h2>Cities</h2>");
    document.write("All cities: " + cities + "<br>");
    document.write("Selected cities: " + selectedCities + "<br>");

    // Q12
    var arr = ["This", "is", "my", "cat"];
    document.write("<h2>Join Array into String</h2>");
    document.write("Array: " + arr + "<br>");
    document.write("String: " + arr.join(" ") + "<br>");

    // Q13
    var fifo = [];
    fifo.push("Keyboard");
    fifo.push("Mouse");
    fifo.push("Printer");
    fifo.push("Monitor");
    document.write("<h2>FIFO (Queue)</h2>");
    for (var i = 0; i < fifo.length; i++) {
      document.write(fifo[i] + "<br>");
    }

    // Q14
    var lifo = [];
    lifo.push("Keyboard");
    lifo.push("Mouse");
    lifo.push("Printer");
    lifo.push("Monitor");
    document.write("<h2>LIFO (Stack)</h2>");
    for (var i = lifo.length - 1; i >= 0; i--) {
      document.write(lifo[i] + "<br>");
    }

    // Q15
    var phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
    document.write("<h2>Phone Manufacturers Dropdown</h2>");
    document.write("<select>");
    for (var i = 0; i < phoneManufacturers.length; i++) {
      document.write("<option>" + phoneManufacturers[i] + "</option>");
    }
    document.write("</select>");
 