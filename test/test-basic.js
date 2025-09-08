const path = require('path');
const { 
  parseCookbookFromFile, 
  parseCookbookFromObject,
  CookbookValidationError 
} = require('../src/index');

console.log('Testing connector-cookbook module...\n');

// Test 1: Parse from file
console.log('Test 1: Parse valid cookbook from file');
try {
  const cookbook = parseCookbookFromFile(path.join(__dirname, 'fixtures/valid-cookbook.json'));
  console.log('✅ Successfully parsed cookbook from file');
  console.log('   Steps found:', cookbook.steps.length);
  console.log('   Step IDs:', cookbook.steps.map(s => s.id).join(', '));
} catch (error) {
  console.error('❌ Failed:', error.message);
}

// Test 2: Parse from object
console.log('\nTest 2: Parse valid cookbook from object');
try {
  const cookbook = parseCookbookFromObject({
    version: "1.0.0",
    steps: [
      {
        id: "test_step",
        type: "task",
        service: "test_service",
        input: { "param1": "value1" },
        output: { "result": "this.result" }
      }
    ]
  });
  console.log('✅ Successfully parsed cookbook from object');
} catch (error) {
  console.error('❌ Failed:', error.message);
}

// Test 3: Invalid cookbook (duplicate IDs)
console.log('\nTest 3: Detect duplicate IDs');
try {
  const cookbook = parseCookbookFromObject({
    steps: [
      {
        id: "duplicate",
        type: "wait",
        durationMs: 1000
      },
      {
        id: "duplicate",
        type: "wait",
        durationMs: 2000
      }
    ]
  });
  console.error('❌ Should have failed with duplicate IDs');
} catch (error) {
  if (error instanceof CookbookValidationError) {
    console.log('✅ Correctly detected duplicate IDs:', error.message);
  } else {
    console.error('❌ Wrong error type:', error);
  }
}

// Test 4: Invalid cookbook (missing required field)
console.log('\nTest 4: Detect missing required fields');
try {
  const cookbook = parseCookbookFromObject({
    steps: [
      {
        id: "invalid_task",
        type: "task",
        service: "test_service"
        // Missing required 'input' and 'output'
      }
    ]
  });
  console.error('❌ Should have failed with missing fields');
} catch (error) {
  if (error instanceof CookbookValidationError) {
    console.log('✅ Correctly detected missing required fields');
  } else {
    console.error('❌ Wrong error type:', error);
  }
}

// Test 5: Complex nested structure
console.log('\nTest 5: Parse complex nested structure');
try {
  const cookbook = parseCookbookFromObject({
    steps: [
      {
        id: "foreach_step",
        type: "foreach",
        iterator: "api_input.items",
        body: [
          {
            id: "nested_task",
            type: "task",
            service: "item_processor",
            input: { "item": "foreach.current" },
            output: { "processed": "this.result" }
          }
        ]
      }
    ]
  });
  console.log('✅ Successfully parsed complex nested structure');
} catch (error) {
  console.error('❌ Failed:', error.message);
}

console.log('\n✨ All basic tests completed!');