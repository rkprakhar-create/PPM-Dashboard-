# Test Scenarios - Oracle Fusion PPM Dashboard

Comprehensive test scenarios to verify dashboard functionality and error handling.

## 🧪 Test Categories

1. [Authentication Tests](#authentication-tests)
2. [Search Functionality Tests](#search-functionality-tests)
3. [Data Display Tests](#data-display-tests)
4. [Error Handling Tests](#error-handling-tests)
5. [UI/UX Tests](#uiux-tests)
6. [Export Functionality Tests](#export-functionality-tests)
7. [Browser Compatibility Tests](#browser-compatibility-tests)

---

## 🔐 Authentication Tests

### Test 1.1: Valid Credentials
**Objective**: Verify successful authentication with valid credentials

**Steps**:
1. Open dashboard
2. Enter valid Oracle Cloud instance URL
3. Enter valid username
4. Enter valid password
5. Search for a known project
6. Click "Get Budget Snapshot"

**Expected Result**: ✅ Dashboard displays project data successfully

**Status**: [ ] Pass [ ] Fail

---

### Test 1.2: Invalid Username
**Objective**: Verify error handling for invalid username

**Steps**:
1. Open dashboard
2. Enter valid Oracle Cloud instance URL
3. Enter invalid username (e.g., "invalid@test.com")
4. Enter any password
5. Search for any project
6. Click "Get Budget Snapshot"

**Expected Result**: ❌ Error message: "Authentication failed. Please check your Oracle Fusion credentials."

**Status**: [ ] Pass [ ] Fail

---

### Test 1.3: Invalid Password
**Objective**: Verify error handling for invalid password

**Steps**:
1. Open dashboard
2. Enter valid Oracle Cloud instance URL
3. Enter valid username
4. Enter incorrect password
5. Search for any project
6. Click "Get Budget Snapshot"

**Expected Result**: ❌ Error message: "Authentication failed. Please check your Oracle Fusion credentials."

**Status**: [ ] Pass [ ] Fail

---

### Test 1.4: Empty Credentials
**Objective**: Verify form validation for empty fields

**Steps**:
1. Open dashboard
2. Leave all fields empty
3. Click "Get Budget Snapshot"

**Expected Result**: ❌ Browser validation prevents form submission

**Status**: [ ] Pass [ ] Fail

---

## 🔍 Search Functionality Tests

### Test 2.1: Search by Valid Project Name
**Objective**: Verify search by exact project name

**Test Data**: Use a known project name from your Oracle instance

**Steps**:
1. Authenticate successfully
2. Select "Project Name" from dropdown
3. Enter exact project name (e.g., "Construction Project 2024")
4. Click "Get Budget Snapshot"

**Expected Result**: ✅ Dashboard displays project details and budget data

**Status**: [ ] Pass [ ] Fail

---

### Test 2.2: Search by Valid Project Number
**Objective**: Verify search by exact project number

**Test Data**: Use a known project number from your Oracle instance

**Steps**:
1. Authenticate successfully
2. Select "Project Number" from dropdown
3. Enter exact project number (e.g., "PRJ-2024-001")
4. Click "Get Budget Snapshot"

**Expected Result**: ✅ Dashboard displays project details and budget data

**Status**: [ ] Pass [ ] Fail

---

### Test 2.3: Search with Non-Existent Project Name
**Objective**: Verify error handling for non-existent project

**Steps**:
1. Authenticate successfully
2. Select "Project Name" from dropdown
3. Enter non-existent project name (e.g., "ZZZZZ-NonExistent-Project")
4. Click "Get Budget Snapshot"

**Expected Result**: ❌ Error message: "No project found with name: 'ZZZZZ-NonExistent-Project'. Please verify the project name and your access permissions."

**Status**: [ ] Pass [ ] Fail

---

### Test 2.4: Search with Non-Existent Project Number
**Objective**: Verify error handling for non-existent project number

**Steps**:
1. Authenticate successfully
2. Select "Project Number" from dropdown
3. Enter non-existent project number (e.g., "INVALID-999")
4. Click "Get Budget Snapshot"

**Expected Result**: ❌ Error message: "No project found with number: 'INVALID-999'. Please verify the project number and your access permissions."

**Status**: [ ] Pass [ ] Fail

---

### Test 2.5: Empty Search Value
**Objective**: Verify validation for empty search field

**Steps**:
1. Authenticate successfully
2. Leave search value field empty
3. Click "Get Budget Snapshot"

**Expected Result**: ❌ Browser validation prevents form submission

**Status**: [ ] Pass [ ] Fail

---

## 📊 Data Display Tests

### Test 3.1: Project Details Display
**Objective**: Verify all project details are displayed correctly

**Steps**:
1. Search for a known project
2. Verify dashboard displays

**Expected Data**:
- ✅ Project Name
- ✅ Project Number
- ✅ Business Unit (or Legal Entity Name)
- ✅ Project ID

**Status**: [ ] Pass [ ] Fail

---

### Test 3.2: Budget Versions Table
**Objective**: Verify budget versions table displays correctly

**Steps**:
1. Search for a project with multiple budget versions
2. Review budget versions table

**Expected Data**:
- ✅ Version Name
- ✅ Version Number
- ✅ Status with colored badge
- ✅ Financial Plan Type
- ✅ Locked status
- ✅ Locked By user (if locked)
- ✅ Versions sorted by number (descending)

**Status**: [ ] Pass [ ] Fail

---

### Test 3.3: Status Badge Colors
**Objective**: Verify status badges display correct colors

**Test Cases**:
- ✅ "Approved" status → Green badge with ✓
- ✅ "Working" status → Blue badge with ⚙️
- ✅ "Submitted" status → Amber badge with ⏳
- ✅ Other status → Gray badge

**Status**: [ ] Pass [ ] Fail

---

### Test 3.4: Team Members Display
**Objective**: Verify team members are displayed correctly

**Steps**:
1. Search for a project with team members
2. Review team members card

**Expected Data**:
- ✅ Project Manager marked as "Primary"
- ✅ Team member names
- ✅ Team member roles
- ✅ Member count badge

**Status**: [ ] Pass [ ] Fail

---

### Test 3.5: Cost Summary Display
**Objective**: Verify cost summary displays correctly

**Steps**:
1. Search for a project with budget data
2. Review cost summary card

**Expected Data**:
- ✅ Total Cost formatted as currency
- ✅ Currency code displayed
- ✅ Proper currency symbol (e.g., $, €, £)

**Status**: [ ] Pass [ ] Fail

---

### Test 3.6: Project with No Budget Versions
**Objective**: Verify handling of projects without budget versions

**Steps**:
1. Search for a project with no budget versions
2. Review dashboard

**Expected Result**: ❌ Error message: "No budget data found for the given project. Please verify the project has budget versions and your access permissions."

**Status**: [ ] Pass [ ] Fail

---

### Test 3.7: Project with No Team Members
**Objective**: Verify handling of projects without team members

**Steps**:
1. Search for a project with no assigned team members
2. Review team members card

**Expected Result**: ℹ️ "No team members found" message in team card, but dashboard still displays other data

**Status**: [ ] Pass [ ] Fail

---

## ❌ Error Handling Tests

### Test 4.1: HTTP 401 - Unauthorized
**Objective**: Verify proper error message for authentication failure

**Steps**:
1. Enter invalid credentials
2. Search for any project

**Expected Result**: ❌ Error message: "Authentication failed. Please check your Oracle Fusion credentials."

**Status**: [ ] Pass [ ] Fail

---

### Test 4.2: HTTP 403 - Forbidden
**Objective**: Verify proper error message for insufficient permissions

**Test Setup**: Use credentials without PPM access

**Steps**:
1. Authenticate with limited user
2. Search for any project

**Expected Result**: ❌ Error message: "Access denied. You may not have the required PPM roles (e.g. Project Manager, Budget Analyst)."

**Status**: [ ] Pass [ ] Fail

---

### Test 4.3: Invalid Base URL
**Objective**: Verify error handling for invalid instance URL

**Steps**:
1. Enter invalid URL (e.g., "https://invalid-instance.com")
2. Enter valid credentials
3. Search for any project

**Expected Result**: ❌ Network error or connection timeout message

**Status**: [ ] Pass [ ] Fail

---

### Test 4.4: Network Timeout
**Objective**: Verify handling of network timeouts

**Test Setup**: Disconnect network or use invalid URL

**Steps**:
1. Disconnect network
2. Try to search for a project

**Expected Result**: ❌ Network error message

**Status**: [ ] Pass [ ] Fail

---

### Test 4.5: CORS Error
**Objective**: Verify CORS error is handled gracefully

**Test Setup**: Access from domain without CORS permissions

**Steps**:
1. Open dashboard from file:// protocol
2. Try to search for a project

**Expected Result**: ❌ Error message indicating connection issue

**Status**: [ ] Pass [ ] Fail

---

## 🎨 UI/UX Tests

### Test 5.1: Loading Indicator
**Objective**: Verify loading indicator displays during API calls

**Steps**:
1. Search for a project
2. Observe loading indicator

**Expected Behavior**:
- ✅ Spinner appears immediately
- ✅ Loading message updates ("Searching for project...", "Fetching budget versions...", etc.)
- ✅ Loading indicator disappears when data loads or error occurs

**Status**: [ ] Pass [ ] Fail

---

### Test 5.2: Clear Button
**Objective**: Verify clear button resets form and dashboard

**Steps**:
1. Search for a project (dashboard displays)
2. Click "Clear" button

**Expected Result**:
- ✅ Form fields are cleared
- ✅ Dashboard is hidden
- ✅ Error messages are cleared

**Status**: [ ] Pass [ ] Fail

---

### Test 5.3: Error Dismissal
**Objective**: Verify error messages can be dismissed

**Steps**:
1. Trigger an error (e.g., invalid credentials)
2. Click "Dismiss" button on error message

**Expected Result**: ✅ Error message disappears

**Status**: [ ] Pass [ ] Fail

---

### Test 5.4: Responsive Design - Desktop
**Objective**: Verify layout on desktop screens

**Test Setup**: Desktop browser (1920x1080)

**Expected Behavior**:
- ✅ Multi-column layout
- ✅ All cards visible
- ✅ Table displays properly
- ✅ No horizontal scrolling

**Status**: [ ] Pass [ ] Fail

---

### Test 5.5: Responsive Design - Tablet
**Objective**: Verify layout on tablet screens

**Test Setup**: Tablet or browser at 768px width

**Expected Behavior**:
- ✅ Adaptive grid layout
- ✅ Cards stack appropriately
- ✅ Table scrolls horizontally if needed
- ✅ Buttons remain accessible

**Status**: [ ] Pass [ ] Fail

---

### Test 5.6: Responsive Design - Mobile
**Objective**: Verify layout on mobile screens

**Test Setup**: Mobile or browser at 375px width

**Expected Behavior**:
- ✅ Single-column layout
- ✅ All content accessible
- ✅ Buttons stack vertically
- ✅ Text remains readable

**Status**: [ ] Pass [ ] Fail

---

## 📥 Export Functionality Tests

### Test 6.1: Download JSON
**Objective**: Verify JSON export functionality

**Steps**:
1. Search for a project (dashboard displays)
2. Click "Download JSON" button

**Expected Result**:
- ✅ JSON file downloads
- ✅ Filename includes project number and date
- ✅ File contains complete data (project, budgets, team)
- ✅ JSON is valid and properly formatted

**Status**: [ ] Pass [ ] Fail

---

### Test 6.2: Print Dashboard
**Objective**: Verify print functionality

**Steps**:
1. Search for a project (dashboard displays)
2. Click "Print Dashboard" button

**Expected Result**:
- ✅ Print dialog opens
- ✅ Print preview shows dashboard
- ✅ Configuration panel is hidden in print view
- ✅ All data cards are visible
- ✅ Layout is print-friendly

**Status**: [ ] Pass [ ] Fail

---

### Test 6.3: Export Before Search
**Objective**: Verify export buttons are disabled before search

**Steps**:
1. Open dashboard (no search performed)
2. Try to click export buttons

**Expected Result**: ℹ️ Export buttons should be disabled or do nothing if no data is loaded

**Status**: [ ] Pass [ ] Fail

---

## 🌐 Browser Compatibility Tests

### Test 7.1: Chrome
**Browser**: Google Chrome (latest version)

**Test Cases**:
- [ ] Authentication works
- [ ] Search functionality works
- [ ] Dashboard displays correctly
- [ ] Export functions work
- [ ] No console errors

**Status**: [ ] Pass [ ] Fail

---

### Test 7.2: Firefox
**Browser**: Mozilla Firefox (latest version)

**Test Cases**:
- [ ] Authentication works
- [ ] Search functionality works
- [ ] Dashboard displays correctly
- [ ] Export functions work
- [ ] No console errors

**Status**: [ ] Pass [ ] Fail

---

### Test 7.3: Edge
**Browser**: Microsoft Edge (latest version)

**Test Cases**:
- [ ] Authentication works
- [ ] Search functionality works
- [ ] Dashboard displays correctly
- [ ] Export functions work
- [ ] No console errors

**Status**: [ ] Pass [ ] Fail

---

### Test 7.4: Safari
**Browser**: Safari (latest version)

**Test Cases**:
- [ ] Authentication works
- [ ] Search functionality works
- [ ] Dashboard displays correctly
- [ ] Export functions work
- [ ] No console errors

**Status**: [ ] Pass [ ] Fail

---

## 📋 Test Summary Template

### Test Execution Summary

**Date**: _______________  
**Tester**: _______________  
**Environment**: _______________

| Category | Total Tests | Passed | Failed | Blocked |
|----------|-------------|--------|--------|---------|
| Authentication | 4 | | | |
| Search Functionality | 5 | | | |
| Data Display | 7 | | | |
| Error Handling | 5 | | | |
| UI/UX | 6 | | | |
| Export Functionality | 3 | | | |
| Browser Compatibility | 4 | | | |
| **TOTAL** | **34** | | | |

### Critical Issues Found
1. 
2. 
3. 

### Minor Issues Found
1. 
2. 
3. 

### Recommendations
1. 
2. 
3. 

---

## 🔧 Test Data Requirements

### Required Test Data
- [ ] Valid Oracle Cloud instance URL
- [ ] Valid user credentials with PPM access
- [ ] At least 3 test projects:
  - [ ] Project with multiple budget versions
  - [ ] Project with team members
  - [ ] Project with approved budget
- [ ] Invalid credentials for negative testing
- [ ] User with limited permissions for 403 testing

### Test Environment Setup
- [ ] Modern web browser installed
- [ ] Internet connection available
- [ ] Access to Oracle Fusion Cloud instance
- [ ] Test user accounts configured
- [ ] Test projects created in Oracle Cloud

---

**Last Updated**: 2026-05-17  
**Version**: 1.0.0  
**Built for IBM BOB | Oracle Fusion Cloud PPM Integration**