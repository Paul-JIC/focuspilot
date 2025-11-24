#!/usr/bin/env node

/**
 * Run Supabase migration for FocusOS using PostgreSQL client
 */

const { readFileSync } = require('fs');
const { join } = require('path');
const { Client } = require('pg');

// Load environment variables from .env.local
require('dotenv').config({ path: join(__dirname, '..', '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const projectRef = SUPABASE_URL.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];

console.log('🚀 FocusOS Database Migration');
console.log('================================');
console.log('Project:', projectRef);
console.log('');

async function runMigration() {
  // Construct PostgreSQL connection string
  // Supabase format: postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
  const connectionString = `postgresql://postgres.${projectRef}:${SERVICE_KEY}@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres`;

  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  try {
    console.log('🔌 Connecting to database...');
    await client.connect();
    console.log('✅ Connected successfully');
    console.log('');

    // Read migration file
    const migrationPath = join(__dirname, '..', 'supabase', 'migrations', '001_initial_schema.sql');
    console.log('📄 Reading migration file...');
    const sql = readFileSync(migrationPath, 'utf8');
    console.log('✅ Migration file loaded');
    console.log('');

    console.log('⚡ Executing migration...');
    console.log('   This may take 10-30 seconds...');
    console.log('');

    // Execute the migration
    const result = await client.query(sql);

    console.log('✅ Migration completed successfully!');
    console.log('');

    // Show the final status message
    console.log('🎉 FocusOS database is ready!');
    console.log('');
    console.log('📊 Tables created:');
    console.log('   - tasks');
    console.log('   - ideas');
    console.log('   - active_modules');
    console.log('   - user_contexts');
    console.log('   - progress_tracking');
    console.log('   - gpt_conversations');
    console.log('');
    console.log('✅ Row Level Security (RLS) enabled');
    console.log('✅ Indexes created');
    console.log('✅ Triggers configured');
    console.log('');
    console.log('Next steps:');
    console.log('1. Create Supabase client utilities');
    console.log('2. Add authentication (login/signup)');
    console.log('3. Update store to use Supabase');
    console.log('4. Test multi-user support');
    console.log('5. Deploy to Vercel');
    console.log('');
  } catch (error) {
    console.error('');
    console.error('❌ Migration failed:');
    console.error('');
    console.error('Error:', error.message);

    if (error.message.includes('password authentication failed')) {
      console.error('');
      console.error('⚠️  Authentication failed. This usually means:');
      console.error('   1. The service role key is incorrect');
      console.error('   2. The connection string format is wrong');
      console.error('');
      console.error('💡 Try running the migration manually:');
      console.error(
        '   1. Open: https://supabase.com/dashboard/project/' + projectRef + '/sql/new'
      );
      console.error('   2. Copy SQL from: supabase/migrations/001_initial_schema.sql');
      console.error('   3. Paste and run in the SQL editor');
    } else if (error.message.includes('already exists')) {
      console.error('');
      console.error('⚠️  Some objects already exist. This might mean:');
      console.error('   - The migration was partially run before');
      console.error('   - Tables already exist from a previous setup');
      console.error('');
      console.error('✅ Your database might already be configured!');
    } else {
      console.error('');
      console.error('Stack trace:');
      console.error(error.stack);
    }

    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();
