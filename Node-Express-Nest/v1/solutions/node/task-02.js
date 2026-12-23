const fs = require("fs");
const { Transform } = require("stream");
const { pipeline } = require("stream/promises");

class CSVParser extends Transform {
  constructor(options = {}) {
    super({ objectMode: true });
    this.headers = null;
    this.lineNumber = 0;
    this.buffer = '';
  }

  _transform(chunk, encoding, callback) {
    try {
      this.buffer += chunk.toString('utf-8');
      const lines = this.buffer.split(/\r?\n/);
      this.buffer = lines.pop(); // Сохраняем неполную последнюю строку

      for (const line of lines) {
        this._processLine(line);
      }
      callback();
    } catch (err) {
      callback(err);
    }
  }

  _flush(callback) {
    try {
      if (this.buffer.trim()) {
        this._processLine(this.buffer);
      }
      callback();
    } catch (err) {
      callback(err);
    }
  }

  _processLine(line) {
    if (!line.trim()) return;
    this.lineNumber++;

    const values = line.split(',').map((v) => v.trim());

    if (!this.headers) {
      this.headers = values; // Запоминаем шапку таблицы
    } else {
      if (values.length !== this.headers.length) {
        throw new Error(`Malformed CSV at line ${this.lineNumber}`);
      }
      const record = {};
      this.headers.forEach((header, idx) => {
        record[header] = values[idx];
      });
      this.push(record); // Передаём объект в следующий поток
    }
  }
}


/**
 * Data Transformer Stream
 * Applies transformations to each record
 */
class DataTransformer extends Transform {
  constructor(options = {}) {
    super({ objectMode: true });
  }

  _transform(record, encoding, callback) {
    // TODO: Apply transformations to record
    // 1. Capitalize name using capitalizeName()
    // 2. Normalize email using normalizeEmail()
    // 3. Format phone using formatPhone()
    // 4. Standardize date using standardizeDate()
    // 5. Capitalize city name
    // 6. Push transformed record
    try {
      const transformed = {
        ...record,
        name: capitalizeName(record.name),
        email: normalizeEmail(record.email),
        phone: formatPhone(record.phone),
        birthdate: standardizeDate(record.birthdate),
        city: capitalizeName(record.city),
      };

      this.push(transformed);
      callback();
    } catch (err) {
      callback(err);
    }
    
  }
}


/**
 * CSV Writer Transform Stream
 * Converts objects back to CSV format
 */
class CSVWriter extends Transform {
  constructor(options = {}) {
    super({ objectMode: true });
    // TODO: Initialize properties
    // - this.headerWritten = false;
    this.headerWritten = false;
  }

  _escape(value) {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      const escaped = str.replaceAll('"', '""');
      return `"${escaped}"`;
    }
    return str;
  }

  _transform(record, encoding, callback) {
    // TODO: Convert object to CSV format
    // 1. Write headers on first record
    // 2. Convert record values to CSV line
    // 3. Handle special characters and quotes
    // 4. Push CSV line as string
    try {
      if (!this.headerWritten) {
        const headers = Object.keys(record).map((k) => this._escape(k)).join(',');
        this.push(headers + '\n');
        this.headerWritten = true;
      }

      const row = Object.values(record).map((v) => this._escape(v)).join(',');
      this.push(row + '\n');
      callback();
    } catch (err) {
      callback(err);
    }
  }
}

/**
 * Helper Functions
 */

/**
 * Capitalize names properly
 * @param {string} name - Name to capitalize
 * @returns {string} Capitalized name
 */

function capitalizeName(name) { 
  // TODO: Implement name capitalization
  // 1. Handle empty/null names
  // 2. Split by spaces and hyphens
  // 3. Capitalize each part
  // 4. Join back together
  // Examples:
  // "john doe" → "John Doe"
  // "mary-jane smith" → "Mary-Jane Smith"
  
  if (typeof name !== 'string') {
    throw new TypeError(`Expected 'name' to be a string, but received ${typeof name}`);
  }

  const trimmed = name.trim();
  if (!trimmed) {
    return '';
  }

  return trimmed
    .split(/([\s-]+)/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
}

/**
 * Normalize email addresses
 * @param {string} email - Email to normalize
 * @returns {string} Normalized email or original if invalid
 */
function normalizeEmail(email) { 
  // TODO: Implement email normalization
  // 1. Convert to lowercase
  // 2. Validate basic email format (contains @ and .)
  // 3. Return normalized email or original if invalid
  if (typeof email !== 'string') {
    return email;
  }
  
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes("@") || !normalized.includes('.')) {
    return email;
  }

  return normalized;
}

/**
 * Format phone numbers
 * @param {string} phone - Phone number to format
 * @returns {string} Formatted phone or "INVALID"
 */
function formatPhone(phone) { 
  // TODO: Implement phone formatting
  // 1. Extract only digits
  // 2. Check if exactly 10 digits
  // 3. Format as (XXX) XXX-XXXX
  // 4. Return "INVALID" if not valid

  const digits = phone
    .split('')
    .filter(char => /\d/.test(char));
  
  if (typeof(phone) !== 'string' || digits.length !== 10) {
    return "INVALID";
  }
  
  return `(${digits.slice(0,3).join('')}) ${digits.slice(3,6).join('')}-${digits.slice(6).join('')}`;
}

/**
 * Standardize date formats
 * @param {string} date - Date to standardize
 * @returns {string} Date in YYYY-MM-DD format
 */
  function standardizeDate(input) { 
  // TODO: Implement date standardization
  // 1. Handle different input formats:
  //    - MM/DD/YYYY
  //    - YYYY-MM-DD
  //    - YYYY/MM/DD
  // 2. Convert to YYYY-MM-DD format
  // 3. Validate date is real
  // 4. Return original if invalid
  if (typeof input !== 'string') {
    return input;
  }

  const trimmed = input.trim();
  let separator = (trimmed.includes('/')) ? '/' : (trimmed.includes('-')) ? '-' : '';
  if (!separator) {
    return input;
  }

  const trimmedArr = trimmed.split(separator);
  if (trimmedArr.length !== 3) {
    return input;
  }

  let year, month, day;
  //    - MM/DD/YYYY
  //    - YYYY-MM-DD
  //    - YYYY/MM/DD  
  if (trimmedArr[0].length === 4 && trimmedArr[1].length === 2 && trimmedArr[2].length === 2) {
    [year, month, day] = trimmedArr; 
  } else if (
    separator === '/' &&
    trimmedArr[0].length === 2 &&
    trimmedArr[1].length === 2 &&
    trimmedArr[2].length === 4
  ) {
    [month, day, year] = trimmedArr;
  } else {
    return input
  }

  const [y, m, d] = [Number(year), Number(month), Number(day)];

  const dateObj = new Date(y, m - 1, d);

  const isValidDate = (
    !isNaN(dateObj) &&
    dateObj.getFullYear() === y &&
    dateObj.getMonth() === m - 1 &&
    dateObj.getDate() === d
  );

  if (!isValidDate) {
    return input;
  }

  return `${year}-${month}-${day}`;
}

/**
 * Main function to process CSV file
 * @param {string} inputPath - Path to input CSV file
 * @param {string} outputPath - Path to output CSV file
 * @returns {Promise} Promise that resolves when processing is complete
 */
async function processCSVFile(inputPath, outputPath) {
  // TODO: Implement the main processing pipeline
  // 1. Create read stream from input file
  // 2. Create transform streams (CSVParser, DataTransformer, CSVWriter)
  // 3. Create write stream to output file
  // 4. Use pipeline() to connect all streams
  // 5. Handle errors appropriately
  // 6. Return promise that resolves when complete

  try {
    // Implementation goes here
    const readStream = fs.createReadStream(inputPath, { encoding: 'utf-8' });
    const writeStream = fs.createWriteStream(outputPath, { encoding: 'utf-8' });

    await pipeline(
      readStream,
      new CSVParser(),
      new DataTransformer(),
      new CSVWriter(),
      writeStream
    );
  } catch (error) {
    throw new Error(`Failed to process CSV file: ${error.message}`);
  }
}

/**
 * Create sample input data for testing
 */
function createSampleData() {
  // TODO: Create data directory and sample CSV file
  // 1. Create 'data' directory if it doesn't exist
  // 2. Write sample CSV data as specified in task description
  if (!fs.existsSync('data')) {
    fs.mkdirSync('data', { recursive: true });
  }

  const csvContent = [
    'name,email,phone,birthdate,city',
    'john doe,JOHN.DOE@EXAMPLE.COM,1234567890,12/25/1990,new york',
    'jane smith,Jane.Smith@Gmail.Com,555-123-4567,1985-03-15,los angeles',
    'bob johnson,BOB@TEST.COM,invalid-phone,03/22/1992,chicago',
    'alice brown,alice.brown@company.org,9876543210,1988/07/04,houston'
  ].join('\n');

  fs.writeFileSync('data/users.csv', csvContent, 'utf-8');
}

// Export classes and functions
module.exports = {
  CSVParser,
  DataTransformer,
  CSVWriter,
  processCSVFile,
  capitalizeName,
  normalizeEmail,
  formatPhone,
  standardizeDate,
  createSampleData,
};

// Example usage (for testing):
const isReadyToTest = true;

if (isReadyToTest) {
  // Create sample data
  createSampleData();

  // Process the file
  processCSVFile("data/users.csv", "data/users_transformed.csv")
    .then(() => {
      console.log("✅ File transformation completed successfully!");

      // Read and display results
      const output = fs.readFileSync("data/users_transformed.csv", "utf-8");
      console.log("\n📄 Transformed CSV output:");
      console.log(output);
    })
    .catch((error) => {
      console.error("❌ Error processing file:", error.message);
    });
}
