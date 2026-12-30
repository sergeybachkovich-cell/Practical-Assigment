const fs = require("fs");
const fsPromises = require("fs").promises;
const util = require("util");

/**
 * Event Loop Analysis and Async Debugging
 * Learn Node.js event loop phases and fix broken async code
 */

/**
 * Analyze execution order of event loop phases
 * @returns {object} Analysis of execution order
 */
function analyzeEventLoop() {
  // TODO: Implement event loop analysis
  // 1. Create examples showing each event loop phase
  // 2. Demonstrate microtask vs macrotask priority
  // 3. Show execution order with detailed logging
  // 4. Return analysis object with explanations

  const analysis = {
    phases: [
      "timers", 
      "pending callbacks", 
      "poll", 
      "check", 
      "close callbacks"
    ],
    executionOrder: [
      "timers", 
      "pending callbacks", 
      "poll", 
      "check", 
      "close callbacks"
    ],
    explanations: [
      `microtasks are small, high-priority asunchronous callbacks that execute immediately after
      the current operation completes and before the Node.js EventLoop moves on to its next phase`, 
      `macrotasks are asynchronous operations scheduled to run across the main phases of the event loop 
      such as timers, I/O callbacks, and setImmediate()`, 
      `event loop is the mechanism that allows Node.js to perform non-blocking, asynchronous I/O operations 
      despite JS being single-threaded`
    ],
  };

  console.log("Event loop analysis not implemented yet");
  return analysis;
}

/**
 * Predict execution order for code snippets
 * @param {string} snippet - Code snippet identifier
 * @returns {array} Predicted execution order
 */
function predictExecutionOrder(snippet) {
  // TODO: Implement execution order prediction
  // 1. Analyze the provided code snippets
  // 2. Apply event loop phase rules
  // 3. Consider microtask priority
  // 4. Return predicted order with explanations

  const predictions = {
    snippet1: [
      // Basic event loop snippet predictions
      "1. Synchronous console.log statements execute first on the call stack",
      "2. process.nextTick callbacks drain completely before any other microtasks",
      "3. Promise.then microtasks execute next before entering event loop phases",
      "4. setTimeout callbacks run in the timers macrotask phase",
      "5. setImmediate callbacks run in the check macrotask phase",
    ],
    snippet2: [
      // File system operations snippet predictions
      "1. Synchronous file setup and logs execute immediately",
      "2. Microtasks (nextTick and Promises) clear before polling for I/O",
      "3. fs.readFile callback executes in the poll phase once I/O completes",
      "4. Inside an I/O callback, setImmediate (check phase) always executes before setTimeout (timers phase)",
    ],
  };

  return predictions[snippet] || [];
}

/**
 * Fix race condition in file processing
 * @returns {Promise} Promise that resolves when files are processed
 */
async function fixRaceCondition() {
  // TODO: Fix the race condition in file processing
  // Issues to fix:
  // 1. Race condition in file processing
  // 2. Incorrect error handling
  // 3. Missing await keywords
  // 4. Array index might be wrong due to closure

  const fs = require("fs").promises;

  const results = [];
    const files = ["file1.txt", "file2.txt", "file3.txt"];

    for (const file of files) {
      try {
        const content = await fs.readFile(file, "utf-8");
        results.push(content.toUpperCase());
      } catch (err) {
        console.error(`Error reading ${file}:`, err.message);

        // Create the file for testing, then read it back
        await fs.writeFile(file, `Content of ${file}`, "utf-8");
        console.log(`Created ${file}`);

        const newContent = await fs.readFile(file, "utf-8");
        results.push(newContent.toUpperCase());
      }
    }

    console.log("All files processed:", results);
    return results;
}

/**
 * Convert callback hell to async/await
 * @param {number} userId - User ID to process
 * @returns {Promise} Promise that resolves with processed user data
 */
async function fixCallbackHell(userId) {
  // TODO: Convert callback hell to async/await
  // Issues to fix:
  // 1. Callback hell structure
  // 2. No error handling for JSON.parse
  // 3. Repetitive error handling code
  // 4. No file existence checking
  // 5. Blocking operations

  const readJsonFile = async (filepath) => {
      await fsPromises.access(filepath);
      const jsonContent = await fsPromises.readFile(filepath, "utf-8");
      return JSON.parse(jsonContent);
    };

  try {
    // Step 1: Read user file
    // Step 2: Read user preferences
    // Step 3: Read user activity
    // Step 4: Combine data and write result
    
    const [user, preferences, activity] = await Promise.all([
      readJsonFile(`user-${userId}.json`),
      readJsonFile(`preferences-${userId}.json`),
      readJsonFile(`activity-${userId}.json`),
    ]);

    const combinedData = {
      user,
      preferences,
      activity,
      processedAt: new Date(),
    };

    await fsPromises.writeFile(
      `processed-${user.Id}.json`, 
      JSON.stringify(combinedData, null, 2),
      "utf-8"
    );

  return combinedData;  
  } catch (error) {
    throw new Error(`Failed to process user data: ${error.message}`);
  }
}

/**
 * Fix mixed promises and callbacks
 * @returns {Promise} Promise that resolves when processing is complete
 */
async function fixMixedAsync() {
  // TODO: Fix mixed promises and callbacks
  // Issues to fix:
  // 1. Mixing promises and callbacks inconsistently
  // 2. Nested async operations without proper chaining
  // 3. Error handling inconsistencies
  // 4. No proper async/await usage

  try {
    console.log("Starting data processing...");

    // Step 1: Read input.txt (create if first if it doesn't exist)
    let data;
    try {
      data = await fsPromises.readFile("input.txt", "utf8");
    } catch (readErr) {
      console.error("Read error:", readErr.message);
      await fsPromises.writeFile("input.txt", "Hello World", "utf8");
      console.log("Created input file");
      data = await fsPromises.readFile("input.txt", "utf8");
    }

    console.log("File read successfully");

    // Step 2: Process data
    const processedData = data.toUpperCase();

    // Step 3: Write with fsPromises instead of callback
    await fsPromises.writeFile("output.txt", processedData, "utf8");
    console.log("File written successfully");

    // Step 4: Verify output.txt
    const verifyData = await fsPromises.readFile("output.txt", "utf8");
    console.log("Verification successful");
    console.log("Data length:", verifyData.length);
    console.log("Data processing completed with result:", verifyData);

    return verifyData;
  } catch (error) {
    throw new Error(`Failed to process data: ${error.message}`);
  }
}

/**
 * Demonstrate all event loop phases
 * @returns {Promise} Promise that resolves when demonstration is complete
 */
async function demonstrateEventLoop() {
  // TODO: Create comprehensive event loop demonstration
  // 1. Show timers phase (setTimeout, setInterval)
  // 2. Show pending callbacks phase
  // 3. Show poll phase (I/O operations)
  // 4. Show check phase (setImmediate)
  // 5. Show close callbacks phase
  // 6. Demonstrate microtask priority (nextTick, Promises)

  return new Promise((resolve) => {
    logWithPhase("Synchronous execution start", "sync");

    process.nextTick(() => {
      logWithPhase("nextTick microtask executed", "nextTick");
    });

    Promise.resolve().then(() => {
      logWithPhase("promise microtask executed", "promise");
    });

    setTimeout(() => {
      logWithPhase("timer callback executed", "timers");
    }, 0);

    setImmediate(() => {
      logWithPhase("immediate callback executed", "check");
    });

    fs.readFile(__filename, () => {
      logWithPhase("I/O callback executed", "poll");

      setImmediate(() => {
        logWithPhase("immediate inside poll phase", "check");
        resolve();
      });
    });
  });
}

/**
 * Create test files for debugging exercises
 */
async function createTestFiles() {
  // TODO: Create test files for the exercises
  // 1. Create sample user data files
  // 2. Create input files for processing
  // 3. Handle file creation errors gracefully

  const testData = {
    "user-123.json": {
      id: 123,
      name: "John Doe",
      email: "john@example.com",
    },
    "preferences-123.json": {
      theme: "dark",
      language: "en",
      notifications: true,
    },
    "activity-123.json": {
      lastLogin: "2025-01-01",
      sessionsCount: 42,
      totalTime: 3600,
    },
    "input.txt": "Hello World! This is test data for processing.",
    "file1.txt": "Content of file 1",
    "file2.txt": "Content of file 2",
    "file3.txt": "Content of file 3",
  };

  try {
    // Implementation goes here
    const writePromises = Object.entries(testData).map(([filename, data]) => {
      const content =
        typeof data === "string" ? data : JSON.stringify(data, null, 2);
      return fsPromises.writeFile(filename, content, "utf8");
    });

    await Promise.all(writePromises);
    console.log("Test files created successfully");
  } catch (error) {
    console.error("Failed to create test files:", error.message);
  }
}

/**
 * Helper function to log with timestamps
 * @param {string} message - Message to log
 * @param {string} phase - Event loop phase
 */
function logWithPhase(message, phase = "unknown") {
  // TODO: Implement detailed logging
  // 1. Add timestamp
  // 2. Add event loop phase information
  // 3. Add color coding for different phases
  // 4. Format output for better readability

  const colors = {
    timers: "\x1b[33m",
    poll: "\x1b[36m",
    check: "\x1b[32m",
    nextTick: "\x1b[35m",
    promise: "\x1b[34m",
    sync: "\x1b[37m",
    reset: "\x1b[0m",
  };

  const color = colors[phase] || colors.reset;
  const timestamp = new Date().toISOString();

  console.log(`${color}[${timestamp}] [${phase}] >>> ${message}${colors.reset}`);
}


// Export functions and data
module.exports = {
  analyzeEventLoop,
  predictExecutionOrder,
  fixRaceCondition,
  fixCallbackHell,
  fixMixedAsync,
  demonstrateEventLoop,
  createTestFiles,
  logWithPhase,
};

// Example usage (for testing):
const isReadyToTest = true;

if (isReadyToTest) {
  async function runExamples() {
    console.log("🔄 Starting Event Loop Analysis Examples...\n");

    // Create test files
    await createTestFiles();

    // Demonstrate event loop
    console.log("=== Event Loop Demonstration ===");
    await demonstrateEventLoop();

    // Analyze execution order
    console.log("\n=== Execution Order Analysis ===");
    const analysis = analyzeEventLoop();
    console.log("Analysis:", analysis);

    // Fix broken code
    console.log("\n=== Fixing Broken Code ===");
    try {
      await fixRaceCondition();
      console.log("✅ Race condition fixed");

      await fixCallbackHell(123);
      console.log("✅ Callback hell converted");

      await fixMixedAsync();
      console.log("✅ Mixed async resolved");
    } catch (error) {
      console.error("❌ Error fixing code:", error.message);
    }
  }

  runExamples();
}
