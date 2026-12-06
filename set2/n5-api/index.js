
/*
 * N5: REST-style API
 * Name: Kimber Yanquiling
 * Section: IV-BSIT-B
 * Date: December 5, 2026
 */

const http = require("http");

// Sample students
let students = [
    { id: 1, name: "Alex Reyes", course: "BSIT" },
    { id: 2, name: "James Santos", course: "BSIT" },
    { id: 3, name: "Tayron Cruz", course: "BSIT" }
];

// Send JSON response
function sendResponse(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
}

// Read JSON body
function getBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

// Create server
const server = http.createServer(async (req, res) => {
    const parts = req.url.split("/");
    const id = parts[3] ? Number(parts[3]) : null;

    if (parts[1] !== "api" || parts[2] !== "students") {
        return sendResponse(res, 404, { message: "Endpoint not found" });
    }

    // GET all students
    if (req.method === "GET" && !id) {
        return sendResponse(res, 200, students);
    }

    // GET one student
    if (req.method === "GET" && id) {
        const student = students.find(s => s.id === id);

        return sendResponse(res, student ? 200 : 404,
            student || { message: "Student not found" });
    }

    // POST new student
    if (req.method === "POST" && !id) {
        try {
            const data = await getBody(req);

            if (!data.name || !data.course) {
                return sendResponse(res, 400, {
                    message: "name and course are required"
                });
            }

            const newStudent = {
                id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
                name: data.name,
                course: data.course
            };

            students.push(newStudent);
            return sendResponse(res, 201, newStudent);

        } catch (error) {
            return sendResponse(res, 400, {
                message: "Request body must contain valid JSON."
            });
        }
    }

    // PUT update student
    if (req.method === "PUT" && id) {
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendResponse(res, 404, { message: "Student not found" });
        }

        try {
            const data = await getBody(req);

            student.name = data.name || student.name;
            student.course = data.course || student.course;

            return sendResponse(res, 200, student);

        } catch (error) {
            return sendResponse(res, 400, {
                message: "Request body must contain valid JSON."
            });
        }
    }

    // DELETE student
    if (req.method === "DELETE" && id) {
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendResponse(res, 404, { message: "Student not found" });
        }

        const deleted = students.splice(index, 1);

        return sendResponse(res, 200, {
            message: "Student deleted",
            student: deleted[0]
        });
    }

    return sendResponse(res, 405, { message: "Method not allowed" });
});

// Start server
server.listen(8001, () => {
    console.log("N5 Students API running at http://localhost:8001/api/students");
});
