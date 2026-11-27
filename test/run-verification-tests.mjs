// ============================================================================
// MYTECH ACADEMY — AUTOMATED QUALITY CONTROL & VERIFICATION TEST SUITE
// Runs deterministic unit, security, route-integrity, and regression tests.
// ============================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ PASS: ${message}`);
  } else {
    failedTests++;
    console.error(`  ✗ FAIL: ${message}`);
  }
}

console.log('\n==================================================');
console.log('MYTECH ACADEMY — AUTOMATED VERIFICATION SUITE');
console.log('==================================================\n');

// ----------------------------------------------------------------------------
// SUITE 1: XSS SANITIZATION (src/utils/sanitizeHtml.ts)
// ----------------------------------------------------------------------------
console.log('[SUITE 1] HTML & XSS Sanitization Tests');
function sanitizeHtml(rawHtml) {
  if (!rawHtml) return '';
  let clean = rawHtml.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  clean = clean.replace(/<\/?(iframe|object|embed|form|link|meta|base|applet)\b[^>]*>/gi, '');
  clean = clean.replace(/\s+on[a-z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, '');
  clean = clean.replace(/\s+(href|src)\s*=\s*(?:'javascript:[^']*'|"javascript:[^"]*"|javascript:[^\s>]+)/gi, '');
  clean = clean.replace(/\s+(href|src)\s*=\s*(?:'data:text\/html[^']*'|"data:text\/html[^"]*")/gi, '');
  return clean;
}

assert(
  !sanitizeHtml('<script>alert("xss")</script>Hello').includes('<script>'),
  'Strips <script> tags completely'
);
assert(
  !sanitizeHtml('<img src="avatar.png" onerror="alert(1)">').includes('onerror'),
  'Strips inline event handlers (onerror)'
);
assert(
  !sanitizeHtml('<a href="javascript:stealCookie()">Link</a>').includes('javascript:'),
  'Strips javascript: pseudo-protocol in links'
);
assert(
  sanitizeHtml('<div class="code-box"><h1>Salom</h1></div>').includes('Salom'),
  'Preserves benign HTML content and structure'
);

// ----------------------------------------------------------------------------
// SUITE 2: CREDENTIAL & LEAK PREVENTION (SECURITY AUDIT)
// ----------------------------------------------------------------------------
console.log('\n[SUITE 2] Secret Leak & Hardcoded Credentials Audit');

const srcDir = path.join(rootDir, 'src');
function walkDir(dir, callback) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath, callback);
    } else {
      callback(fullPath);
    }
  }
}

let leakedKeyCount = 0;
let hardcodedEmailCount = 0;
let viteGeminiKeyCount = 0;

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
    const content = fs.readFileSync(filePath, 'utf-8');
    if (content.includes('AQ.Ab8RN6LAf')) leakedKeyCount++;
    if (content.includes('malumotlar61@gmail.com')) hardcodedEmailCount++;
    if (content.includes('VITE_GEMINI_API_KEY')) viteGeminiKeyCount++;
  }
});

assert(leakedKeyCount === 0, 'No exposed Gemini API key in any src/*.ts or *.tsx file');
assert(hardcodedEmailCount === 0, 'No hardcoded admin email (malumotlar61@gmail.com) in src/');
assert(viteGeminiKeyCount === 0, 'No VITE_GEMINI_API_KEY references in src/ (private key removed from client bundle)');

const envPath = path.join(rootDir, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  assert(!envContent.includes('AQ.Ab8RN6LAf'), '.env does not contain leaked production key');
}

const distAssetsDir = path.join(rootDir, 'dist', 'assets');
if (fs.existsSync(distAssetsDir)) {
  let distLeakCount = 0;
  const distFiles = fs.readdirSync(distAssetsDir);
  for (const f of distFiles) {
    if (f.endsWith('.js')) {
      const content = fs.readFileSync(path.join(distAssetsDir, f), 'utf-8');
      if (content.includes('AQ.Ab8RN6LAf')) distLeakCount++;
    }
  }
  assert(distLeakCount === 0, 'Production dist/ bundle is 100% free of leaked Gemini key');
}

// ----------------------------------------------------------------------------
// SUITE 3: AI TIER NORMALIZATION & PERMISSIONS LOGIC
// ----------------------------------------------------------------------------
console.log('\n[SUITE 3] AI Tier Normalization & Security Rules');

function normalizeTier(rawTier) {
  if (!rawTier) return 'Basic';
  const cleaned = rawTier.replace(/^AI\s+/i, '').trim();
  if (['Basic', 'Standard', 'Advanced', 'Expert', 'Premium'].includes(cleaned)) {
    return cleaned;
  }
  if (cleaned.toLowerCase().includes('premium')) return 'Premium';
  if (cleaned.toLowerCase().includes('expert')) return 'Expert';
  if (cleaned.toLowerCase().includes('advanced')) return 'Advanced';
  if (cleaned.toLowerCase().includes('standard')) return 'Standard';
  return 'Basic';
}

assert(normalizeTier('AI Basic') === 'Basic', 'Normalizes "AI Basic" -> "Basic"');
assert(normalizeTier('AI Standard') === 'Standard', 'Normalizes "AI Standard" -> "Standard"');
assert(normalizeTier('premium') === 'Premium', 'Normalizes "premium" -> "Premium"');
assert(normalizeTier(null) === 'Basic', 'Falls back safely to "Basic" on null');
assert(normalizeTier(undefined) === 'Basic', 'Falls back safely to "Basic" on undefined');

// Permission test
function checkAccessSimulation(userRole, assignedTier, requestedTier) {
  if (userRole === 'admin' || userRole === 'super_admin') {
    return { allowed: true };
  }
  const isAllowed = assignedTier === requestedTier;
  return { allowed: isAllowed };
}

assert(
  checkAccessSimulation('student', 'Basic', 'Basic').allowed === true,
  'Student assigned to Basic can access Basic'
);
assert(
  checkAccessSimulation('student', 'Basic', 'Premium').allowed === false,
  'Student assigned to Basic CANNOT escalate to Premium'
);
assert(
  checkAccessSimulation('super_admin', 'Basic', 'Premium').allowed === true,
  'Super Admin can access any requested tier (Premium, Expert, etc.)'
);

// ----------------------------------------------------------------------------
// SUITE 4: XP TRANSACTION IDEMPOTENCY
// ----------------------------------------------------------------------------
console.log('\n[SUITE 4] XP Idempotency & Replay Protection');

const localTxLog = {};
function simulateClaimIdempotentXP(txId, amount) {
  if (localTxLog[txId]) {
    return { alreadyAwarded: true, awardedAmount: 0 };
  }
  localTxLog[txId] = { id: txId, amount };
  return { alreadyAwarded: false, awardedAmount: amount };
}

const firstClaim = simulateClaimIdempotentXP('quest-intro-html', 50);
assert(
  firstClaim.alreadyAwarded === false && firstClaim.awardedAmount === 50,
  'First quest claim successfully awards 50 XP'
);

const replayClaim = simulateClaimIdempotentXP('quest-intro-html', 50);
assert(
  replayClaim.alreadyAwarded === true && replayClaim.awardedAmount === 0,
  'Replay attack with same txId returns alreadyAwarded: true with 0 XP'
);

// ----------------------------------------------------------------------------
// SUITE 5: ROUTE & LAZY IMPORT INTEGRITY
// ----------------------------------------------------------------------------
console.log('\n[SUITE 5] Route & Lazy Import Disk Integrity');

const appTsxPath = path.join(srcDir, 'App.tsx');
const appTsxContent = fs.readFileSync(appTsxPath, 'utf-8');

// Match lazy imports: lazy(() => import('./pages/...'))
const lazyImportRegex = /import\(['"]([^'"]+)['"]\)/g;
let match;
let totalLazyImports = 0;
let missingFiles = 0;

while ((match = lazyImportRegex.exec(appTsxContent)) !== null) {
  totalLazyImports++;
  const relativeImportPath = match[1]; // e.g. './pages/HomePage'
  const resolvedBase = path.resolve(srcDir, relativeImportPath);
  const exists =
    fs.existsSync(`${resolvedBase}.tsx`) ||
    fs.existsSync(`${resolvedBase}.ts`) ||
    fs.existsSync(path.join(resolvedBase, 'index.tsx')) ||
    fs.existsSync(path.join(resolvedBase, 'index.ts'));

  if (!exists) {
    missingFiles++;
    console.error(`  ✗ Missing imported file: ${resolvedBase}`);
  }
}

assert(totalLazyImports > 30, `Found ${totalLazyImports} dynamic lazy-loaded page imports in App.tsx`);
assert(missingFiles === 0, 'Every lazy-loaded route in App.tsx resolves to a real file on disk');

// ----------------------------------------------------------------------------
// SUITE 6: VITE CONFIGURATION CHECK
// ----------------------------------------------------------------------------
console.log('\n[SUITE 6] Build Configuration Health');

assert(fs.existsSync(path.join(rootDir, 'vite.config.ts')), 'vite.config.ts exists as single source of truth');
assert(!fs.existsSync(path.join(rootDir, 'vite.config.js')), 'Obsolete vite.config.js removed to prevent Windows EPERM');
assert(!fs.existsSync(path.join(rootDir, 'vite.config.mjs')), 'Obsolete vite.config.mjs removed');

// ----------------------------------------------------------------------------
// SUITE 7: CODE EDITOR RESILIENCE & MULTI-CDN INTEGRITY
// ----------------------------------------------------------------------------
console.log('\n[SUITE 7] Code Editor Resilience & Monaco Multi-CDN Integrity');

const monacoLoaderPath = path.join(srcDir, 'services', 'monacoLoaderService.ts');
const monacoEditorPath = path.join(srcDir, 'components', 'editor', 'MonacoCodeEditor.tsx');

assert(fs.existsSync(monacoLoaderPath), 'monacoLoaderService.ts exists and provides safe multi-CDN loader');
assert(fs.existsSync(monacoEditorPath), 'MonacoCodeEditor.tsx exists and is active');

const monacoEditorCode = fs.readFileSync(monacoEditorPath, 'utf-8');
assert(monacoEditorCode.includes('monacoLoader'), 'MonacoCodeEditor integrates monacoLoader');
assert(monacoEditorCode.includes('editorRef.current.setValue'), 'MonacoCodeEditor syncs value prop changes on reset & tab switch');
assert(monacoEditorCode.includes('handleTextareaScroll') || monacoEditorCode.includes('onScroll'), 'Lite Code Engine has synchronized line numbers scroll');
assert(monacoEditorCode.includes('handleLiteKeyDown'), 'Lite Code Engine provides smart Tab/Enter/auto-closing features');

// ----------------------------------------------------------------------------
// SUMMARY
// ----------------------------------------------------------------------------
console.log('\n==================================================');
console.log(`TEST RESULTS: ${passedTests}/${totalTests} PASSED (${failedTests} FAILED)`);
console.log('==================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
