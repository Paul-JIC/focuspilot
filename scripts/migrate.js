#!/usr/bin/env node

/**
 * FocusOS Database Migration Helper
 * Opens the Supabase SQL Editor with instructions
 */

const { readFileSync } = require('fs');
const { join } = require('path');
const { execSync } = require('child_process');

require('dotenv').config({ path: join(__dirname, '..', '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const projectRef = SUPABASE_URL?.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];

console.log('🚀 FocusOS Database Migration');
console.log('================================');
console.log('');

if (!projectRef) {
  console.error('❌ Could not find Supabase project reference');
  console.error('   Please check your .env.local file');
  process.exit(1);
}

const sqlEditorUrl = `https://supabase.com/dashboard/project/${projectRef}/sql/new`;
const migrationPath = join(__dirname, '..', 'supabase', 'migrations', '001_initial_schema.sql');

console.log('📄 Migration file ready at:');
console.log('   ' + migrationPath);
console.log('');
console.log('🌐 Opening Supabase SQL Editor...');
console.log('   ' + sqlEditorUrl);
console.log('');

try {
  // Try to open the browser
  const command =
    process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  execSync(`${command} "${sqlEditorUrl}"`, { stdio: 'ignore' });
  console.log('✅ SQL Editor opened in your browser');
} catch (error) {
  console.log('⚠️  Could not open browser automatically');
  console.log('   Please open this URL manually:');
  console.log('   ' + sqlEditorUrl);
}

console.log('');
console.log('📋 Instructions:');
console.log('');
console.log('1. Copy the entire content from:');
console.log('   supabase/migrations/001_initial_schema.sql');
console.log('');
console.log('2. Paste it into the SQL Editor (already opened)');
console.log('');
console.log('3. Click "Run" to execute the migration');
console.log('');
console.log('4. You should see: "FocusOS database schema created successfully!"');
console.log('');
console.log('═══════════════════════════════════════════════════════');
console.log('');

// Read and display the first few lines of the migration
const sql = readFileSync(migrationPath, 'utf8');
const lines = sql.split('\n');
console.log('📝 Migration Preview (first 10 lines):');
console.log('');
for (let i = 0; i < Math.min(10, lines.length); i++) {
  console.log('   ' + lines[i]);
}
console.log('   ...');
console.log('   (' + lines.length + ' lines total)');
console.log('');
console.log('═══════════════════════════════════════════════════════');
console.log('');
console.log('💡 Tip: You can also copy from the file directly:');
if (process.platform === 'win32') {
  console.log('   type "supabase\\migrations\\001_initial_schema.sql" | clip');
} else {
  console.log('   cat supabase/migrations/001_initial_schema.sql | pbcopy');
}
console.log('');
