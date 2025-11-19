# Publishing MotionKit to npm

## Pre-Publishing Checklist

### 1. Update Package Metadata
Edit `package.json` and update:
- [ ] `name`: Ensure it's unique on npm (check with `npm search motionkit`)
- [ ] `version`: Set appropriate version (e.g., `1.0.0` for first release)
- [ ] `description`: Clear, concise description
- [ ] `repository`: Your GitHub repository URL
- [ ] `author`: Your name and email
- [ ] `homepage`: Repository homepage
- [ ] `bugs`: Issues URL

### 2. Build the Library
```bash
npm install
```
This runs the `prepare` script which builds the library with `bob build`.

### 3. Verify Build Output
Check that these folders exist:
- [ ] `lib/commonjs/` - CommonJS build
- [ ] `lib/module/` - ES Module build
- [ ] `lib/typescript/` - TypeScript definitions

### 4. Test the Package Locally (Optional)
```bash
npm pack
```
This creates a `.tgz` file you can test in another project.

### 5. Login to npm
```bash
npm login
```
Enter your npm credentials.

### 6. Publish to npm
```bash
npm publish
```

Or for a scoped package:
```bash
npm publish --access public
```

## What Gets Published

Based on the `files` field in `package.json`, only these are included:
- ✅ `src/` - Source code
- ✅ `lib/` - Built code
- ✅ `README.md` - Documentation
- ✅ `LICENSE` - License file
- ✅ `package.json` - Package metadata

**Excluded** (via `.npmignore`):
- ❌ `example/` - Example app
- ❌ `examples/` - Example code
- ❌ `PHASE2_SUMMARY.md`, `PHASE3_SUMMARY.md` - Internal docs
- ❌ Test files
- ❌ Config files

## Version Management

### Semantic Versioning
- **Major** (1.0.0): Breaking changes
- **Minor** (0.1.0): New features, backward compatible
- **Patch** (0.0.1): Bug fixes

### Update Version
```bash
npm version patch   # 0.1.0 -> 0.1.1
npm version minor   # 0.1.0 -> 0.2.0
npm version major   # 0.1.0 -> 1.0.0
```

## Quick Publish Commands

```bash
# 1. Build
npm install

# 2. Login (first time only)
npm login

# 3. Publish
npm publish

# Or all in one (after login)
npm install && npm publish
```

## Post-Publishing

1. **Verify on npm**: Visit https://www.npmjs.com/package/motionkit
2. **Test installation**: `npm install motionkit` in a test project
3. **Tag release on GitHub**: Create a git tag matching the version
4. **Update documentation**: Add installation instructions

## Troubleshooting

### "Package name already exists"
Change the `name` in `package.json` to something unique, or use a scoped package:
```json
"name": "@yourusername/motionkit"
```

### "Build failed"
Ensure TypeScript builds successfully:
```bash
npm run typescript
```

### "Missing dependencies"
Make sure peer dependencies are listed correctly in `package.json`.

## Updating the Package

When you want to publish updates:

```bash
# 1. Make your changes
# 2. Update version
npm version patch

# 3. Build and publish
npm install && npm publish

# 4. Push to git
git push && git push --tags
```
