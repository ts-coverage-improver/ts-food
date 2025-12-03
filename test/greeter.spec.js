const assert = require("assert");
const path = require("path");

const modulePath = path.join(__dirname, "..", "bin", "greeter.js");

function freshGreeterModule() {
    const resolved = require.resolve(modulePath);
    delete require.cache[resolved];
    return require(resolved);
}

function runTest(name, fn) {
    try {
        fn();
        console.log(`✔ ${name}`);
    } catch (error) {
        console.error(`✘ ${name}`);
        console.error(error);
        process.exitCode = 1;
    }
}

const baseModule = freshGreeterModule();
const { Student, greeter } = baseModule;

runTest("greeter returns a proper greeting", () => {
    const greeting = greeter({ firstName: "Ada", lastName: "Lovelace" });
    assert.strictEqual(greeting, "Hello, Ada Lovelace");
});

runTest("Student.fullName composes all name parts", () => {
    const student = new Student("Grace", "B.", "Hopper");
    assert.strictEqual(student.fullName, "Grace B. Hopper");
});

runTest("greeter writes to document.body when DOM is available", () => {
    const previousDocument = global.document;
    const mockBody = { innerHTML: "" };
    global.document = { body: mockBody };

    try {
        freshGreeterModule();
        assert.strictEqual(mockBody.innerHTML, "Hello, Jane User");
    } finally {
        global.document = previousDocument;
    }
});
