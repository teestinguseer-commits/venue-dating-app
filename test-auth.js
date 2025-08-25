#!/usr/bin/env node

/**
 * 🔐 VenueMatch Authentication Test
 * 
 * This script tests your Supabase authentication setup
 * Run with: node test-auth.js
 */

console.log('🔐 Testing VenueMatch Authentication...\n');

// Your Supabase credentials
const SUPABASE_URL = 'https://tpuvsdwstsepqmtglonh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNTQ5NjksImV4cCI6MjA3MTczMDk2OX0.4Zi6QgoxeFDeZP4VVgQPAbn2CIrOZb207ZhA4BO1sfg';

console.log('📋 Configuration:');
console.log(`   URL: ${SUPABASE_URL}`);
console.log(`   Anon Key: ${SUPABASE_ANON_KEY.substring(0, 20)}...\n`);

// Test functions
const testSignUp = async () => {
  try {
    console.log('📝 Testing user signup...');
    
    const testEmail = `test-${Date.now()}@example.com`;
    const testPassword = 'TestPassword123!';
    
    const response = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY
      },
      body: JSON.stringify({
        email: testEmail,
        password: testPassword,
        options: {
          data: {
            display_name: 'Test User',
            bio: 'This is a test user for authentication testing'
          }
        }
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('   ✅ Signup successful');
      console.log(`   📧 Email: ${testEmail}`);
      console.log(`   🆔 User ID: ${data.user?.id || 'N/A'}`);
      return { success: true, email: testEmail, password: testPassword, user: data.user };
    } else {
      console.log(`   ❌ Signup failed: ${response.status}`);
      console.log(`   📄 Response: ${JSON.stringify(data, null, 2)}`);
      return { success: false, error: data };
    }
  } catch (error) {
    console.log(`   ❌ Signup error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

const testSignIn = async (email, password) => {
  try {
    console.log('🔑 Testing user signin...');
    
    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('   ✅ Signin successful');
      console.log(`   🎫 Access Token: ${data.access_token ? 'Present' : 'Missing'}`);
      console.log(`   🔄 Refresh Token: ${data.refresh_token ? 'Present' : 'Missing'}`);
      return { success: true, tokens: data };
    } else {
      console.log(`   ❌ Signin failed: ${response.status}`);
      console.log(`   📄 Response: ${JSON.stringify(data, null, 2)}`);
      return { success: false, error: data };
    }
  } catch (error) {
    console.log(`   ❌ Signin error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

const testGetUser = async (accessToken) => {
  try {
    console.log('👤 Testing get current user...');
    
    const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('   ✅ Get user successful');
      console.log(`   🆔 User ID: ${data.id || 'N/A'}`);
      console.log(`   📧 Email: ${data.email || 'N/A'}`);
      console.log(`   📝 Display Name: ${data.user_metadata?.display_name || 'N/A'}`);
      return { success: true, user: data };
    } else {
      console.log(`   ❌ Get user failed: ${response.status}`);
      console.log(`   📄 Response: ${JSON.stringify(data, null, 2)}`);
      return { success: false, error: data };
    }
  } catch (error) {
    console.log(`   ❌ Get user error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

const testSignOut = async (accessToken) => {
  try {
    console.log('🚪 Testing user signout...');
    
    const response = await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    if (response.ok) {
      console.log('   ✅ Signout successful');
      return { success: true };
    } else {
      const data = await response.json();
      console.log(`   ❌ Signout failed: ${response.status}`);
      console.log(`   📄 Response: ${JSON.stringify(data, null, 2)}`);
      return { success: false, error: data };
    }
  } catch (error) {
    console.log(`   ❌ Signout error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

const testPhoneOTP = async () => {
  try {
    console.log('📱 Testing phone OTP...');
    
    const testPhone = '+1234567890'; // Test phone number
    
    const response = await fetch(`${SUPABASE_URL}/auth/v1/otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY
      },
      body: JSON.stringify({
        phone: testPhone
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('   ✅ Phone OTP request successful');
      console.log(`   📱 Phone: ${testPhone}`);
      console.log(`   📄 Response: ${JSON.stringify(data, null, 2)}`);
      return { success: true, data };
    } else {
      console.log(`   ❌ Phone OTP failed: ${response.status}`);
      console.log(`   📄 Response: ${JSON.stringify(data, null, 2)}`);
      return { success: false, error: data };
    }
  } catch (error) {
    console.log(`   ❌ Phone OTP error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

const runAuthTests = async () => {
  console.log('🚀 Starting authentication tests...\n');
  
  // Test 1: Sign up
  const signupResult = await testSignUp();
  
  if (!signupResult.success) {
    console.log('\n❌ Signup test failed. Cannot continue with other tests.');
    return;
  }
  
  console.log('');
  
  // Test 2: Sign in
  const signinResult = await testSignIn(signupResult.email, signupResult.password);
  
  if (!signinResult.success) {
    console.log('\n❌ Signin test failed. Cannot continue with other tests.');
    return;
  }
  
  console.log('');
  
  // Test 3: Get user
  const getUserResult = await testGetUser(signinResult.tokens.access_token);
  
  console.log('');
  
  // Test 4: Phone OTP (optional)
  const phoneOTPResult = await testPhoneOTP();
  
  console.log('');
  
  // Test 5: Sign out
  const signoutResult = await testSignOut(signinResult.tokens.access_token);
  
  // Summary
  console.log('\n📊 Authentication Test Results:');
  console.log(`   Signup: ${signupResult.success ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Signin: ${signinResult.success ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Get User: ${getUserResult.success ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Phone OTP: ${phoneOTPResult.success ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`   Signout: ${signoutResult.success ? '✅ PASS' : '❌ FAIL'}`);
  
  const allPassed = [signupResult, signinResult, getUserResult, signoutResult].every(result => result.success);
  
  if (allPassed) {
    console.log('\n🎉 All core authentication tests passed!');
    console.log('\n📱 Your mobile app is ready to test with real authentication!');
    console.log('\n🚀 Next steps:');
    console.log('   1. Test the mobile app: cd apps/mobile && npx expo start');
    console.log('   2. Try signing up with a real email');
    console.log('   3. Test the authentication flow in your app');
  } else {
    console.log('\n⚠️  Some authentication tests failed.');
    console.log('\n🔧 Check your Supabase authentication settings:');
    console.log('   1. Go to Authentication > Settings in your Supabase dashboard');
    console.log('   2. Ensure email confirmations are configured');
    console.log('   3. Check if phone auth is enabled (if testing phone OTP)');
  }
  
  console.log('\n🔗 Your Supabase Dashboard:');
  console.log(`   ${SUPABASE_URL.replace('/rest/v1/', '')}/dashboard/project/tpuvsdwstsepqmtglonh`);
};

// Run the tests
runAuthTests().catch(console.error);
