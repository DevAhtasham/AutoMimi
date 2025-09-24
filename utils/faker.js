/**
 * Simple utility functions to generate fake data for form filling
 */
const faker = {
  // Array of first names
  firstNames: [
    'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
    'William', 'Elizabeth', 'David', 'Susan', 'Richard', 'Jessica', 'Joseph', 'Sarah',
    'Thomas', 'Karen', 'Charles', 'Nancy', 'Emma', 'Olivia', 'Noah', 'Liam', 'Sophia',
    'Ava', 'Isabella', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn', 'Abigail'
  ],

  // Array of last names
  lastNames: [
    'Smith', 'Johnson', 'Williams', 'Jones', 'Brown', 'Davis', 'Miller', 'Wilson',
    'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin',
    'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee',
    'Walker', 'Hall', 'Allen', 'Young', 'Hernandez', 'King', 'Wright', 'Lopez', 'Hill'
  ],

  // Array of street names
  streetNames: [
    'Main', 'High', 'Park', 'Oak', 'Pine', 'Maple', 'Cedar', 'Elm', 'Washington',
    'Lake', 'Hill', 'Sunset', 'Lincoln', 'Church', 'River', 'Valley', 'Meadow',
    'Bridge', 'Market', 'Broadway', 'Central', 'Highland', 'Spring', 'Forest'
  ],

  // Array of cities
  cities: [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
    'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville',
    'Fort Worth', 'Columbus', 'San Francisco', 'Charlotte', 'Indianapolis', 'Seattle',
    'Denver', 'Boston', 'Portland', 'Atlanta', 'Miami', 'Detroit', 'Toronto', 'London'
  ],

  // Array of states
  states: [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL',
    'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT',
    'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI',
    'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ],

  // Array of countries
  countries: [
    'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France',
    'Italy', 'Spain', 'Japan', 'China', 'Brazil', 'Mexico', 'India', 'Russia',
    'South Africa', 'Argentina', 'Sweden', 'Norway', 'Netherlands', 'Switzerland'
  ],

  // Get a random item from an array
  getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  },

  // Generate a random number between min and max (inclusive)
  getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // Generate a random first name
  getFirstName() {
    return this.getRandomItem(this.firstNames);
  },

  // Generate a random last name
  getLastName() {
    return this.getRandomItem(this.lastNames);
  },

  // Generate a random full name
  getFullName() {
    return `${this.getFirstName()} ${this.getLastName()}`;
  },

  // Generate a random email
  getEmail(domain = 'example.com') {
    const firstName = this.getFirstName().toLowerCase();
    const lastName = this.getLastName().toLowerCase();
    const randomNum = this.getRandomNumber(1, 999);
    
    const emailFormats = [
      `${firstName}.${lastName}@${domain}`,
      `${firstName}${randomNum}@${domain}`,
      `${firstName[0]}${lastName}@${domain}`,
      `${firstName}_${lastName}@${domain}`
    ];
    
    return this.getRandomItem(emailFormats);
  },

  // Generate a random phone number
  getPhoneNumber() {
    const formats = [
      `(${this.getRandomNumber(200, 999)}) ${this.getRandomNumber(100, 999)}-${this.getRandomNumber(1000, 9999)}`,
      `${this.getRandomNumber(200, 999)}-${this.getRandomNumber(100, 999)}-${this.getRandomNumber(1000, 9999)}`,
      `+1 ${this.getRandomNumber(200, 999)} ${this.getRandomNumber(100, 999)} ${this.getRandomNumber(1000, 9999)}`
    ];
    
    return this.getRandomItem(formats);
  },

  // Generate a random street address
  getStreetAddress() {
    return `${this.getRandomNumber(1, 9999)} ${this.getRandomItem(this.streetNames)} ${this.getRandomItem(['St', 'Ave', 'Blvd', 'Rd', 'Ln', 'Dr', 'Way'])}`;
  },

  // Generate a random city
  getCity() {
    return this.getRandomItem(this.cities);
  },

  // Generate a random state
  getState() {
    return this.getRandomItem(this.states);
  },

  // Generate a random zip code
  getZipCode() {
    return this.getRandomNumber(10000, 99999).toString();
  },

  // Generate a random country
  getCountry() {
    return this.getRandomItem(this.countries);
  },

  // Generate a random date in the past
  getPastDate(format = 'mm/dd/yyyy') {
    const today = new Date();
    const pastDate = new Date(today);
    
    // Random date within the last 30 years
    pastDate.setFullYear(today.getFullYear() - this.getRandomNumber(0, 30));
    pastDate.setMonth(this.getRandomNumber(0, 11));
    pastDate.setDate(this.getRandomNumber(1, 28)); // Using 28 to avoid invalid dates
    
    const day = pastDate.getDate().toString().padStart(2, '0');
    const month = (pastDate.getMonth() + 1).toString().padStart(2, '0');
    const year = pastDate.getFullYear();
    
    switch (format.toLowerCase()) {
      case 'mm/dd/yyyy':
        return `${month}/${day}/${year}`;
      case 'dd/mm/yyyy':
        return `${day}/${month}/${year}`;
      case 'yyyy-mm-dd':
        return `${year}-${month}-${day}`;
      default:
        return `${month}/${day}/${year}`;
    }
  },

  // Generate a random future date
  getFutureDate(format = 'mm/dd/yyyy') {
    const today = new Date();
    const futureDate = new Date(today);
    
    // Random date within the next 5 years
    futureDate.setFullYear(today.getFullYear() + this.getRandomNumber(0, 5));
    futureDate.setMonth(this.getRandomNumber(0, 11));
    futureDate.setDate(this.getRandomNumber(1, 28)); // Using 28 to avoid invalid dates
    
    const day = futureDate.getDate().toString().padStart(2, '0');
    const month = (futureDate.getMonth() + 1).toString().padStart(2, '0');
    const year = futureDate.getFullYear();
    
    switch (format.toLowerCase()) {
      case 'mm/dd/yyyy':
        return `${month}/${day}/${year}`;
      case 'dd/mm/yyyy':
        return `${day}/${month}/${year}`;
      case 'yyyy-mm-dd':
        return `${year}-${month}-${day}`;
      default:
        return `${month}/${day}/${year}`;
    }
  },

  // Generate a random paragraph of text
  getLoremIpsum(wordCount = 30) {
    const loremWords = [
      'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
      'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
      'magna', 'aliqua', 'ut', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
      'exercitation', 'ullamco', 'laboris', 'nisi', 'ut', 'aliquip', 'ex', 'ea', 'commodo',
      'consequat', 'duis', 'aute', 'irure', 'dolor', 'in', 'reprehenderit', 'in',
      'voluptate', 'velit', 'esse', 'cillum', 'dolore', 'eu', 'fugiat', 'nulla',
      'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident',
      'sunt', 'in', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
    ];
    
    let result = '';
    for (let i = 0; i < wordCount; i++) {
      result += this.getRandomItem(loremWords) + ' ';
    }
    
    return result.trim();
  },

  // Generate a random username
  getUsername() {
    const firstName = this.getFirstName().toLowerCase();
    const lastName = this.getLastName().toLowerCase();
    const randomNum = this.getRandomNumber(1, 999);
    
    const formats = [
      `${firstName}${lastName}${randomNum}`,
      `${firstName}_${lastName}`,
      `${firstName}${randomNum}`,
      `${firstName[0]}${lastName}${randomNum}`
    ];
    
    return this.getRandomItem(formats);
  },

  // Generate a random password
  getPassword(length = 10) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    let password = '';
    
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return password;
  },

  // Generate a random credit card number (fake, for testing only)
  getCreditCardNumber() {
    const prefixes = ['4', '5', '3', '6']; // Visa, Mastercard, Amex, Discover
    let prefix = this.getRandomItem(prefixes);
    let number = prefix;
    
    // Generate remaining digits
    for (let i = 0; i < 15; i++) {
      number += Math.floor(Math.random() * 10);
    }
    
    return number.substring(0, 16); // Ensure it's 16 digits
  },

  // Generate a random expiration date for credit cards
  getCreditCardExpiry() {
    const currentYear = new Date().getFullYear();
    const month = this.getRandomNumber(1, 12).toString().padStart(2, '0');
    const year = (currentYear + this.getRandomNumber(1, 5)).toString().slice(-2);
    
    return `${month}/${year}`;
  },

  // Generate a random CVV
  getCreditCardCVV() {
    return this.getRandomNumber(100, 999).toString();
  },

  // Generate a random company name
  getCompanyName() {
    const prefixes = ['Tech', 'Global', 'Advanced', 'Digital', 'Smart', 'Innovative', 'Next', 'Future', 'Meta', 'Cyber'];
    const suffixes = ['Solutions', 'Systems', 'Technologies', 'Group', 'Inc', 'LLC', 'Corp', 'Industries', 'Labs', 'Works'];
    
    return `${this.getRandomItem(prefixes)}${this.getRandomItem(suffixes)}`;
  },

  // Generate a random website URL
  getWebsite() {
    const domains = ['com', 'net', 'org', 'io', 'co', 'tech', 'app'];
    const name = this.getCompanyName().toLowerCase().replace(' ', '');
    
    return `https://www.${name}.${this.getRandomItem(domains)}`;
  },

  // --------- NEW GENERATORS FOR EXTENDED FORM FIELDS ---------

  // Generate a random middle name (reuse first names)
  getMiddleName() {
    return this.getFirstName();
  },

  // Generate a random nickname / alias
  getNickname() {
    return this.getFirstName().toLowerCase();
  },

  // Generate a random honorific / title
  getHonorific() {
    const honorifics = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.', 'Mx.'];
    return this.getRandomItem(honorifics);
  },

  // Generate a random job title
  getJobTitle() {
    const adjectives = ['Lead', 'Senior', 'Principal', 'Chief', 'Junior', 'Associate'];
    const roles = ['Engineer', 'Developer', 'Manager', 'Analyst', 'Designer', 'Consultant'];
    return `${this.getRandomItem(adjectives)} ${this.getRandomItem(roles)}`;
  },

  // Generate a random social handle (Twitter style)
  getSocialHandle(platform = '') {
    const base = this.getUsername();
    return platform ? `${platform}_${base}` : `@${base}`;
  },

  // Generate a random Tax ID / EIN (9 digits)
  getTaxId() {
    return this.getRandomNumber(100000000, 999999999).toString();
  },

  // Generate a random IBAN (very simplified, not valid)
  getIban() {
    let iban = 'DE';
    for (let i = 0; i < 20; i++) {
      iban += Math.floor(Math.random() * 10);
    }
    return iban;
  },

  // Generate a random SWIFT / BIC code (8 uppercase letters)
  getSwiftCode() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    return code;
  },

  // Generate a random promo / coupon code (8 alphanumerics)
  getPromoCode(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < length; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  },

  // Generate a random timezone string
  getTimezone() {
    const zones = ['UTC', 'GMT', 'EST', 'PST', 'CST', 'MST', 'IST', 'CET', 'EET', 'JST'];
    return this.getRandomItem(zones);
  },

  // Generate a random hex color
  getColorHex() {
    const hex = this.getRandomNumber(0, 0xffffff).toString(16).padStart(6, '0');
    return `#${hex}`;
  },

  // Generate a random OTP / PIN (digits)
  getOtpCode(length = 6) {
    let code = '';
    for (let i = 0; i < length; i++) {
      code += Math.floor(Math.random() * 10);
    }
    return code;
  },

  // Generate a random security answer
  getSecurityAnswer() {
    return this.getRandomItem(['Blue', 'Pizza', 'Fluffy', 'Toyota', 'Guitar', this.getFirstName(), this.getLastName()]);
  }
};

// Export the faker object
if (typeof module !== 'undefined' && module.exports) {
  module.exports = faker;
}
