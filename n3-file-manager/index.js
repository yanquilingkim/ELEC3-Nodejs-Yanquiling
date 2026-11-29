// Name: Kimber Yanquiling
// Section: IV-BSIT B
// Activity: N3 - File Manager with fs and path
// Date: November 27, 2026
const fs = require("fs");
const path = require("path");

// All files are kept in the "files" folder next to this index.js
const filesDirectory = path.join(__dirname, "files");

// Make the files folder if it does not exist yet
if (!fs.existsSync(filesDirectory)) {
  fs.mkdirSync(filesDirectory, { recursive: true });
}

// Safety check: only plain file names are allowed (no ../ or folders)
function getFilePath(filename) {
  if (path.basename(filename) !== filename) {
    throw new Error("Use a file name only; directory paths are not allowed.");
  }
  return path.join(filesDirectory, filename);
}

function createFile(filename, content) {
  // writeFileSync makes the file, or replaces it if it already exists
  fs.writeFileSync(getFilePath(filename), content);
  console.log("Created: " + filename);
}

function readFile(filename) {
  const text = fs.readFileSync(getFilePath(filename), "utf8");
  console.log(text);
}

function updateFile(filename, content) {
  const filePath = getFilePath(filename);
  fs.accessSync(filePath); // throws ENOENT if the file does not exist
  // appendFileSync adds the text to the end of the file
  fs.appendFileSync(filePath, content);
  console.log("Updated: " + filename);
}

function deleteFile(filename) {
  fs.unlinkSync(getFilePath(filename));
  console.log("Deleted: " + filename);
}

function listFiles() {
  const names = fs.readdirSync(filesDirectory);

  if (names.length === 0) {
    console.log("The files folder is empty.");
    return;
  }

  for (let i = 0; i < names.length; i++) {
    const fullPath = path.join(filesDirectory, names[i]);
    console.log("Path: " + fullPath);
    console.log("Name: " + path.basename(fullPath));
    console.log("Extension: " + path.extname(fullPath));
    console.log("Contents: " + fs.readFileSync(fullPath, "utf8"));
    console.log("");
  }
}

// Read the command typed in the terminal
// Example: node index.js create notes.txt "Hello"
const command = process.argv[2];
const filename = process.argv[3];
const content = process.argv.slice(4).join(" ");

console.log("File Manager by Kimber Yanquiling");

try {
  if (command === "create" && filename && content) {
    createFile(filename, content);
  } else if (command === "read" && filename) {
    readFile(filename);
  } else if (command === "update" && filename && content) {
    updateFile(filename, content);
  } else if (command === "delete" && filename) {
    deleteFile(filename);
  } else if (command === "list") {
    listFiles();
  } else {
    console.log("Usage:");
    console.log('  node index.js create <filename> "content"');
    console.log("  node index.js read <filename>");
    console.log('  node index.js update <filename> "text to add"');
    console.log("  node index.js delete <filename>");
    console.log("  node index.js list");
  }
} catch (error) {
  if (error.code === "ENOENT") {
    // ENOENT means the file was not found
    console.log("File does not exist: " + filename);
  } else {
    console.log("Error: " + error.message);
  }
}
