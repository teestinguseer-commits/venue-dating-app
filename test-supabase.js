#!/usr/bin/env node

/**
 * 🧪 VenueMatch Supabase Connection Test
 * 
 * This script tests your Supabase connection with real credentials
 * Run with: node test-supabase.js
 */

console.log('🧪 Testing Supabase Connection...\n');

// Your actual Supabase credentials
const SUPABASE_URL = 'https://tpuvsdwstsepqmtglonh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNTQ5NjksImV4cCI6MjA3MTczMDk2OX0.4Zi6QgoxeFDeZP4VVgQPAbn2CIrOZb207ZhA4BO1sfg';

console.log('📋 Configuration:');
console.log(`   URL: ${SUPABASE_URL}`);
console.log(`   Anon Key: ${SUPABASE_ANON_KEY.substring(0, 20)}...`);
console.log(`   Project ID: tpuvsdwstsepqmtglonh\n`);

// Test functions
const testConnection = async () => {
  try {
    console.log('🔌 Testing basic connection...');
    
    // Test if we can reach the Supabase URL
    const response = await fetch(`${SUPABASE_URL}/rest/v1/`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Basic connection successful');
      return true;
    } else {
      console.log(`   ❌ Connection failed: ${response.status} ${response.statusText}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Connection error: ${error.message}`);
    return false;
  }
};

const testAuth = async () => {
  try {
    console.log('🔐 Testing authentication...');
    
    // Test auth endpoint
    const response = await fetch(`${SUPABASE_URL}/auth/v1/`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Authentication endpoint accessible');
      return true;
    } else {
      console.log(`   ❌ Auth endpoint failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Auth test error: ${error.message}`);
    return false;
  }
};

const testStorage = async () => {
  try {
    console.log('📁 Testing storage...');
    
    // Test storage endpoint
    const response = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Storage endpoint accessible');
      return true;
    } else {
      console.log(`   ❌ Storage endpoint failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Storage test error: ${error.message}`);
    return false;
  }
};

const testRealtime = async () => {
  try {
    console.log('⚡ Testing realtime...');
    
    // Test realtime endpoint
    const response = await fetch(`${SUPABASE_URL}/realtime/v1/`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Realtime endpoint accessible');
      return true;
    } else {
      console.log(`   ❌ Realtime endpoint failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Realtime test error: ${error.message}`);
    return false;
  }
};

const runTests = async () => {
  console.log('🚀 Starting Supabase connection tests...\n');
  
  const results = {
    connection: await testConnection(),
    auth: await testAuth(),
    storage: await testStorage(),
    realtime: await testRealtime()
  };
  
  console.log('\n📊 Test Results:');
  console.log(`   Connection: ${results.connection ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Authentication: ${results.auth ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Storage: ${results.storage ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Realtime: ${results.realtime ? '✅ PASS' : '❌ FAIL'}`);
  
  const allPassed = Object.values(results).every(result => result);
  
  if (allPassed) {
    console.log('\n🎉 All tests passed! Your Supabase connection is working perfectly.');
    console.log('\n📚 Next steps:');
    console.log('   1. Set up your database tables (run supabase-setup.sql)');
    console.log('   2. Test your mobile app with real backend');
    console.log('   3. Start building features!');
  } else {
    console.log('\n⚠️  Some tests failed. Please check your configuration.');
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Verify your project URL is correct');
    console.log('   2. Check if your API keys are valid');
    console.log('   3. Ensure your Supabase project is active');
  }
  
  console.log('\n🔗 Your Supabase Dashboard:');
  console.log(`   ${SUPABASE_URL.replace('/rest/v1/', '')}/dashboard/project/tpuvsdwstsepqmtglonh`);
};

// Run the tests
runTests().catch(console.error);
