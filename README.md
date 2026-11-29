# ELEC3-Nodejs-Activities-Yanquiling

Set 1 - Node.js Programming Activities

Name: Kimber Yanquiling
Section: IV-BSIT B

N1: Project Setup and Package Management

File: set1/n1-setup/index.js

A simple program that shows how a Node.js project is set up and how packages are managed with npm. It prints a colored message and a plain message to the terminal.

How it works:

The package.json has a start script, so npm start runs node index.js.
chalk is listed under dependencies because the program needs it to run. Version 4 is used because it works with require().
nodemon is listed under devDependencies because it is only used during development.
The program loads chalk with require("chalk") and uses chalk.green() to print the first message in green.
The second message is printed without color to show that the program was started with the npm start script.

Sample run: npm start prints "Hello! This is Kimber Yanquiling's N1 Node.js project." in green, then "The project was started using the npm start script."

N2: Modular Calculator

Files: set1/n2-calculator/index.js, operations.js, formatter.js

A command-line calculator split into three modules. It supports add, subtract, multiply, divide, and average.

How it works:

The user types the operation and numbers after the file name, for example node index.js add 12 8. The program reads them from process.argv.
operations.js does only the math. It has the functions add, subtract, multiply, divide, and average, which it exports with module.exports.
formatter.js has formatResult, which turns the result into a readable line such as 12 + 8 = 20.
index.js loads both modules with require() and uses the built-in path module to print the program folder name.
Add, subtract, multiply, and divide need exactly two numbers. Average accepts any number of numbers.
Input is validated. If the operation is missing, the numbers are missing, or an input is not a number, a usage message is shown.
Errors are caught with try/catch, so dividing by zero shows an error message instead of crashing the program.

Sample run: add 12 8 gives 12 + 8 = 20, and average 2 4 6 gives average of 2, 4, 6 = 4. divide 10 0 shows "Error: Division by zero is not allowed.", and add 5 abc shows the usage message.

N3: File Manager with fs and path

File: set1/n3-file-manager/index.js

A command-line file manager with five commands: create, read, update, delete, and list. All files are stored in a files folder beside index.js, which is created automatically if it does not exist.

How it works:

The command, file name, and content are read from process.argv, for example node index.js create notes.txt "Hello".
Create uses writeFileSync. If the file already exists, its whole content is replaced.
Read uses readFileSync and prints the content.
Update uses appendFileSync to add text to the end of the file. No space or new line is added automatically, so hello updated with  hi becomes hello hi.
Delete uses unlinkSync to remove the file.
List shows the path, name, extension, and content of every file in the folder, using the path module. If the folder is empty, it shows "The files folder is empty."
A safety check allows file names only. Folder paths such as ../ are rejected so the program cannot leave the files folder.
A missing file raises an ENOENT error, which is caught and shown as "File does not exist: " followed by the file name.

Sample run: create notes.txt "hello" prints "Created: notes.txt". update notes.txt " hi" then read notes.txt prints hello hi. delete notes.txt prints "Deleted: notes.txt", and reading it again shows "File does not exist: notes.txt".
