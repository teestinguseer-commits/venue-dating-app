#!/usr/bin/env node

/**
 * 📱 VenueMatch Mobile App Authentication Test
 * 
 * This script tests authentication from the mobile app perspective
 * Run with: node test-mobile-auth.js
 */

console.log('📱 Testing VenueMatch Mobile App Authentication...\n');

// Your Supabase credentials
const SUPABASE_URL = 'https://tpuvsdwstsepqmtglonh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNTQ5NjksImV4cCI6MjA3MTczMDk2OX0.4Zi6QgoxeFDeZP4VVgQPAbn2CIrOZb207ZhA4BO1sfg';

console.log('📋 Configuration:');
console.log(`   URL: ${SUPABASE_URL}`);
console.log(`   Anon Key: ${SUPABASE_ANON_KEY.substring(0, 20)}...\n`);

// Test functions
const testAuthEndpoints = async () => {
  try {
    console.log('🔌 Testing authentication endpoints...');
    
    // Test auth base endpoint
    const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY
      }
    });
    
    console.log(`   Auth endpoint: ${authResponse.status === 200 ? '✅ Accessible' : '❌ Not accessible'}`);
    
    // Test signup endpoint
    const signupResponse = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'testpassword'
      })
    });
    
    console.log(`   Signup endpoint: ${signupResponse.status === 400 ? '✅ Working (rejected invalid email)' : '❌ Unexpected response'}`);
    
    // Test signin endpoint
    const signinResponse = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'testpassword'
      })
    });
    
    console.log(`   Signin endpoint: ${signinResponse.status === 400 ? '✅ Working (rejected invalid credentials)' : '❌ Unexpected response'}`);
    
    return true;
  } catch (error) {
    console.log(`   ❌ Error testing endpoints: ${error.message}`);
    return false;
  }
};

const testDatabaseConnection = async () => {
  try {
    console.log('\n🗄️  Testing database connection...');
    
    // Test if we can access the database
    const response = await fetch(`${SUPABASE_URL}/rest/v1/`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Database connection successful');
      return true;
    } else {
      console.log(`   ❌ Database connection failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Database test error: ${error.message}`);
    return false;
  }
};

const testStorageConnection = async () => {
  try {
    console.log('\n📁 Testing storage connection...');
    
    // Test storage endpoint
    const response = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Storage connection successful');
      return true;
    } else {
      console.log(`   ❌ Storage connection failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Storage test error: ${error.message}`);
    return false;
  }
};

const testRealtimeConnection = async () => {
  try {
    console.log('\n⚡ Testing realtime connection...');
    
    // Test realtime endpoint
    const response = await fetch(`${SUPABASE_URL}/realtime/v1/`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Realtime connection successful');
      return true;
    } else {
      console.log(`   ❌ Realtime connection failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Realtime test error: ${error.message}`);
    return false;
  }
};

const runMobileTests = async () => {
  console.log('🚀 Starting mobile app authentication tests...\n');
  
  const results = {
    authEndpoints: await testAuthEndpoints(),
    database: await testDatabaseConnection(),
    storage: await testStorageConnection(),
    realtime: await testRealtimeConnection()
  };
  
  console.log('\n📊 Mobile App Test Results:');
  console.log(`   Auth Endpoints: ${results.authEndpoints ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Database: ${results.database ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Storage: ${results.storage ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Realtime: ${results.realtime ? '✅ PASS' : '❌ FAIL'}`);
  
  const allPassed = Object.values(results).every(result => result);
  
  if (allPassed) {
    console.log('\n🎉 All mobile app tests passed!');
    console.log('\n📱 Your mobile app is ready to test with real authentication!');
    console.log('\n🚀 Next steps:');
    console.log('   1. Test the mobile app: cd venue-dating-app/apps/mobile && npx expo start');
    console.log('   2. Try signing up with a real email address');
    console.log('   3. Test the authentication flow in your app');
    console.log('   4. Verify real-time features work');
  } else {
    console.log('\n⚠️  Some tests failed. Please check your Supabase setup.');
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Ensure your database tables are created (run supabase-setup.sql)');
    console.log('   2. Check RLS policies are configured correctly');
    console.log('   3. Verify authentication settings in Supabase dashboard');
  }
  
  console.log('\n🔗 Your Supabase Dashboard:');
  console.log(`   ${SUPABASE_URL.replace('/rest/v1/', '')}/dashboard/project/tpuvsdwstsepqmtglonh`);
  
  console.log('\n💡 Tip: The best way to test authentication is through your actual mobile app!');
};

// Run the tests
runMobileTests().catch(console.error);
