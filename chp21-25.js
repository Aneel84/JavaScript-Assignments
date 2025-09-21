
    // Q1
    var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");
    var fullName = firstName + " " + lastName;
    alert("Hello " + fullName);

    // Q2
    var mobile = prompt("Enter your favorite mobile phone model:");
    document.write("<h2>Q2</h2>My favorite phone is: " + mobile +
                   "<br>Length of string: " + mobile.length);

    // Q3
    var word = "Pakistani";
    document.write("<h2>Q3</h2>String: " + word +
                   "<br>Index of 'n': " + word.indexOf("n"));

    // Q4
    var word2 = "Hello World";
    document.write("<h2>Q4</h2>String: " + word2 +
                   "<br>Last index of 'l': " + word2.lastIndexOf("l"));

    // Q5
    var word3 = "Pakistani";
    document.write("<h2>Q5</h2>String: " + word3 +
                   "<br>Character at index 3: " + word3.charAt(3));

    // Q6
    var fullName2 = firstName.concat(" ", lastName);
    document.write("<h2>Q6</h2>Hello " + fullName2);

    // Q7
    var city = "Hyderabad";
    var newCity = city.replace("Hyder", "Islam");
    document.write("<h2>Q7</h2>City: " + city +
                   "<br>After replacement: " + newCity);

    // Q8
    var message = "Ali and Sami are best friends. They play cricket and football together.";
    var newMessage = message.replace(/and/g, "&");
    document.write("<h2>Q8</h2>" + newMessage);

    // Q9
    var str = "472";
    var num = Number(str);
    document.write("<h2>Q9</h2>Value: " + str + " (type: " + typeof str + ")" +
                   "<br>Value: " + num + " (type: " + typeof num + ")");

    // Q10
    var userInput = prompt("Enter any text:");
    document.write("<h2>Q10</h2>User input: " + userInput +
                   "<br>Upper case: " + userInput.toUpperCase());

    // Q11
    var userInput2 = prompt("Enter any text for title case:");
    var titleCase = userInput2.charAt(0).toUpperCase() + userInput2.slice(1).toLowerCase();
    document.write("<h2>Q11</h2>User input: " + userInput2 +
                   "<br>Title case: " + titleCase);

    // Q12
    var num2 = 35.36;
    var strNum = num2.toString().replace(".", "");
    document.write("<h2>Q12</h2>Number: " + num2 +
                   "<br>Result: " + strNum);

    // Q13
    var username = prompt("Enter username:");
    var invalid = ["@", ".", ",", "!"];
    var valid = true;
    for (var i = 0; i < username.length; i++) {
      if (invalid.includes(username[i])) {
        valid = false;
        break;
      }
    }
    if (!valid) {
      alert("Please enter a valid username (no special symbols @ . , !)");
    } else {
      alert("Username accepted: " + username);
    }

    // Q14
    var A = ["cake", "apple pie", "cookie", "chips", "patties"];
    var search = prompt("Welcome to ABC Bakery. What do you want?");
    var found = false;
    for (var i = 0; i < A.length; i++) {
      if (A[i].toLowerCase() === search.toLowerCase()) {
        document.write("<h2>Q14</h2>" + search + " is available at index " + i + " in our bakery.");
        found = true;
        break;
      }
    }
    if (!found) {
      document.write("<h2>Q14</h2>We are sorry. " + search + " is not available in our bakery.");
    }

    // Q15
    var password = prompt("Enter your password:");
    if (password.length < 6) {
      alert("Password must be at least 6 characters long");
    } else if (!isNaN(password.charAt(0))) {
      alert("Password cannot start with a number");
    } else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      alert("Password must contain both alphabets and numbers");
    } else {
      alert("Password is valid");
    }

    // Q16
    var university = "University of Karachi";
    var uniArray = university.split("");
    document.write("<h2>Q16</h2>");
    for (var i = 0; i < uniArray.length; i++) {
      document.write(uniArray[i] + "<br>");
    }

    // Q17
    var userInput3 = prompt("Enter any word:");
    var lastChar = userInput3.charAt(userInput3.length - 1);
    document.write("<h2>Q17</h2>User input: " + userInput3 +
                   "<br>Last character: " + lastChar);

    // Q18
    var text = "The quick brown fox jumps over the lazy dog";
    var count = (text.toLowerCase().match(/the/g) || []).length;
    document.write("<h2>Q18</h2>Text: " + text +
                   "<br>There are " + count + " occurrence(s) of word 'the'");
 
