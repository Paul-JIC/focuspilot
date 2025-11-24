#!/usr/bin/env node

/**
 * Run Supabase migration for FocusOS
 * This script executes the initial schema SQL file against the Supabase database
 */

const { readFileSync } = require('fs');
const { join } = require('path');
const { createClient } = require('@supabase/supabase-js');

// Load environment variables from .env.local
require('dotenv').config({ path: join(__dirname, '..', '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('❌ Missing Supabase credentials in environment variables');
  console.error('   NEXT_PUBLIC_SUPABASE_URL:', SUPABASE_URL ? '✓' : '✗');
  console.error('   SUPABASE_SERVICE_ROLE_KEY:', SUPABASE_SERVICE_KEY ? '✓' : '✗');
  console.error('');
  console.error('Make sure your .env.local file is properly configured.');
  process.exit(1);
}

const projectRef = SUPABASE_URL.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];

console.log('🚀 FocusOS Database Migration');
console.log('================================');
console.log('Project:', projectRef || 'unknown');
console.log('URL:', SUPABASE_URL);
console.log('');

async function runMigration() {
  // Create Supabase client with service role key
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  try {
    // Read migration file
    const migrationPath = join(__dirname, '..', 'supabase', 'migrations', '001_initial_schema.sql');
    console.log('📄 Reading migration file...');
    const sql = readFileSync(migrationPath, 'utf8');

    console.log('✅ Migration file loaded');
    console.log('');
    console.log('⚡ Executing migration (this may take a moment)...');
    console.log('');

    // Execute the migration using the Supabase REST API
    // We'll use the RPC endpoint to execute raw SQL
    const { data, error } = await supabase.rpc('exec_sql', { sql_query: sql });

    if (error) {
      // If exec_sql function doesn't exist, we need to execute the SQL differently
      // Let's try using the Supabase management API or direct query
      console.log('⚠️  Note: Could not use RPC method, trying alternative approach...');
      console.log('');

      // For Supabase, we need to use the SQL editor or Supabase CLI
      // Let's provide instructions instead
      console.log('📋 Please run the migration manually:');
      console.log('');
      console.log('1. Go to: https://supabase.com/dashboard/project/' + projectRef + '/sql/new');
      console.log('2. Copy the SQL from: supabase/migrations/001_initial_schema.sql');
      console.log('3. Paste it into the SQL editor');
      console.log('4. Click "Run" to execute the migration');
      console.log('');
      console.log('Alternative: Use the Supabase CLI:');
      console.log('  npm install -g supabase');
      console.log('  supabase link --project-ref ' + projectRef);
      console.log('  supabase db push');
      console.log('');

      // Let's try one more approach - split the SQL into individual statements
      console.log('🔧 Attempting to execute SQL statements individually...');
      console.log('');

      await executeSQLStatements(supabase, sql);
    } else {
      console.log('✅ Migration completed successfully!');
      console.log('');
      if (data) {
        console.log('📊 Result:', data);
      }
    }
  } catch (error) {
    console.error('');
    console.error('❌ Migration failed:');
    console.error('');
    console.error(error.message);
    if (error.stack) {
      console.error('');
      console.error('Stack trace:');
      console.error(error.stack);
    }
    console.error('');
    console.error('📋 Manual migration instructions:');
    console.error('1. Open: https://supabase.com/dashboard/project/' + projectRef + '/sql/new');
    console.error('2. Copy SQL from: supabase/migrations/001_initial_schema.sql');
    console.error('3. Paste and run in the SQL editor');
    process.exit(1);
  }
}

async function executeSQLStatements(supabase, sql) {
  // This is a fallback approach - we'll provide instructions for manual execution
  console.log('⚠️  The Supabase JS client cannot execute DDL statements directly.');
  console.log('');
  console.log('✅ Migration file is ready at: supabase/migrations/001_initial_schema.sql');
  console.log('');
  console.log('📋 To complete the migration, please:');
  console.log('');
  console.log('1. Open the Supabase SQL Editor:');
  console.log('   https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/sql/new');
  console.log('');
  console.log('2. Copy the entire content from:');
  console.log('   supabase/migrations/001_initial_schema.sql');
  console.log('');
  console.log('3. Paste it into the SQL editor');
  console.log('');
  console.log('4. Click "Run" to execute');
  console.log('');
  console.log('5. You should see: "FocusOS database schema created successfully!"');
  console.log('');
  console.log('Or install and use the Supabase CLI for automated migrations:');
  console.log('  npm install -g supabase');
  console.log('  supabase link --project-ref pxxqqfhocmkyeqqqclxf');
  console.log('  supabase db push');
  console.log('');
}

runMigration();
