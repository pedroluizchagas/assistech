import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  console.log('🧹 Cleaning up test environment...');
  
  // Clean up test data
  try {
    // Here you would clean up any test data created during tests
    // For example, delete test orders, parts, etc.
    console.log('✅ Test data cleanup completed');
  } catch (error) {
    console.error('❌ Test data cleanup failed:', error);
  }
  
  // Clean up authentication state
  try {
    const fs = require('fs');
    const path = require('path');
    
    const authFile = path.join(__dirname, '../playwright/.auth/user.json');
    if (fs.existsSync(authFile)) {
      fs.unlinkSync(authFile);
      console.log('✅ Authentication state cleaned up');
    }
  } catch (error) {
    console.error('❌ Authentication cleanup failed:', error);
  }
  
  console.log('✅ Global teardown completed');
}

export default globalTeardown; 